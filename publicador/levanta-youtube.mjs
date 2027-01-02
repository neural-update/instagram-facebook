// levanta-youtube.mjs — levanta os comentários do canal no YouTube (SÓ LEITURA). 28/12/2026.
// O vidIQ, que fazia isso, fica sem crédito; aqui usa a API oficial (cerca de 1 unidade de cota por página).
// Repositório PÚBLICO: nome e texto saem CIFRADOS com a mesma chave pública do levanta-comentarios.mjs. Log só com contagens.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const API = 'https://www.googleapis.com/youtube/v3';
const CANAL = 'UC-A9lvzxX_0tjPkf39qYGCg';
const SAIDA = process.env.LEVANTA_SAIDA || '/tmp/levantamento-youtube.enc.json';
const PAGINAS = 10;
const CHAVE = fs.readFileSync(path.join(AQUI, 'levanta-comentarios.mjs'), 'utf8')
  .match(/-----BEGIN PUBLIC KEY-----[\s\S]+?-----END PUBLIC KEY-----/)[0];

function cifra(objeto) {
  const aes = crypto.randomBytes(32), iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', aes, iv);
  const ct = Buffer.concat([c.update(JSON.stringify(objeto), 'utf8'), c.final()]);
  const k = crypto.publicEncrypt({ key: CHAVE, oaepHash: 'sha256', padding: crypto.constants.RSA_PKCS1_OAEP_PADDING }, aes);
  return { alg: 'RSA-OAEP-SHA256+AES-256-GCM', k: k.toString('base64'), iv: iv.toString('base64'), tag: c.getAuthTag().toString('base64'), ct: ct.toString('base64') };
}

async function chama(url, opts) {
  const r = await fetch(url, { ...opts, signal: AbortSignal.timeout(20_000) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(j.error?.message || j.error_description || `HTTP ${r.status}`);
  return j;
}

async function main() {
  const { YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN } = process.env;
  const { access_token } = await chama('https://oauth2.googleapis.com/token', { method: 'POST',
    body: new URLSearchParams({ client_id: YT_CLIENT_ID, client_secret: YT_CLIENT_SECRET, refresh_token: YT_REFRESH_TOKEN, grant_type: 'refresh_token' }) });
  const le = (rota, q) => chama(`${API}/${rota}?${new URLSearchParams(q)}`, { headers: { authorization: `Bearer ${access_token}` } });
  const erros = [];
  const threads = [];
  for (const moderationStatus of ['published', 'heldForReview', 'likelySpam']) {
    try {
      let pageToken;
      for (let i = 0; i < PAGINAS; i++) {
        const j = await le('commentThreads', { part: 'snippet,replies', allThreadsRelatedToChannelId: CANAL, order: 'time',
          maxResults: 100, textFormat: 'plainText', moderationStatus, ...(pageToken ? { pageToken } : {}) });
        threads.push(...(j.items || []).map((t) => ({ ...t, moderationStatus })));
        pageToken = j.nextPageToken;
        if (!pageToken) break;
      }
    } catch (e) { erros.push(`${moderationStatus}: ${e.message}`.slice(0, 160)); }
  }
  const limpa = (c) => ({ id: c.id, quem: c.snippet.authorDisplayName, texto: c.snippet.textOriginal || c.snippet.textDisplay,
    em: c.snippet.publishedAt, nosso: c.snippet.authorChannelId?.value === CANAL });
  const comentarios = [];
  for (const t of threads) {
    let fio = t.replies?.comments || [];
    // A lista traz só algumas respostas de cada conversa: buscar todas quando faltar.
    if ((t.snippet.totalReplyCount || 0) > fio.length) {
      try {
        const todas = [];
        let pageToken;
        do {
          const j = await le('comments', { part: 'snippet', parentId: t.id, maxResults: 100, textFormat: 'plainText', ...(pageToken ? { pageToken } : {}) });
          todas.push(...(j.items || []));
          pageToken = j.nextPageToken;
        } while (pageToken);
        fio = todas;
      } catch (e) { erros.push(`respostas: ${e.message}`.slice(0, 160)); }
    }
    comentarios.push({ rede: 'yt', ...limpa(t.snippet.topLevelComment), video: t.snippet.videoId, estado: t.moderationStatus,
      fio: fio.map(limpa).sort((a, b) => (a.em < b.em ? -1 : 1)) });
  }
  const videos = {};
  const ids = [...new Set(comentarios.map((c) => c.video).filter(Boolean))];
  for (let i = 0; i < ids.length; i += 50) {
    const j = await le('videos', { part: 'snippet', id: ids.slice(i, i + 50).join(',') });
    for (const v of j.items || []) videos[v.id] = { titulo: v.snippet.title, descricao: v.snippet.description, em: v.snippet.publishedAt };
  }
  // total que o YouTube diz ter nos 50 envios mais recentes, para conferir com o que lemos
  const envios = await le('playlistItems', { part: 'contentDetails', playlistId: 'UU' + CANAL.slice(2), maxResults: 50 });
  const est = await le('videos', { part: 'snippet,statistics', id: envios.items.map((v) => v.contentDetails.videoId).join(',') });
  const contagem = est.items.map((v) => ({ id: v.id, titulo: v.snippet.title, em: v.snippet.publishedAt, total: Number(v.statistics.commentCount ?? 0),
    lidos: comentarios.filter((c) => c.video === v.id).reduce((n, c) => n + 1 + c.fio.length, 0) }));
  const resumo = { gerado_em: new Date().toISOString(), conversas: comentarios.length,
    por_estado: Object.fromEntries(['published', 'heldForReview', 'likelySpam'].map((s) => [s, comentarios.filter((c) => c.estado === s).length])),
    videos: ids.length, erros: [...new Set(erros)].slice(0, 6) };
  console.log(JSON.stringify(resumo));
  fs.writeFileSync(SAIDA, JSON.stringify({ resumo_publico: resumo, envelope: cifra({ resumo, comentarios, videos, contagem }) }, null, 1) + '\n');
}

main().catch((e) => { console.error('ERRO: ' + e.message); process.exit(1); });
