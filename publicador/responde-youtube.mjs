// responde-youtube.mjs — publica no YouTube SÓ as respostas aprovadas pelo Marcelo (respostas-youtube.json). 28/12/2026.
// Não repete: confere antes se o canal já respondeu depois do comentário (depois_de). Repositório PÚBLICO: log só com ids.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const API = 'https://www.googleapis.com/youtube/v3';
const CANAL = 'UC-A9lvzxX_0tjPkf39qYGCg';
const lista = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'respostas-youtube.json'), 'utf8'));
const chama = async (url, opts) => {
  const r = await fetch(url, { ...opts, signal: AbortSignal.timeout(20_000) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(j.error?.message || j.error_description || `HTTP ${r.status}`);
  return j;
};
const { YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN } = process.env;
const { access_token } = await chama('https://oauth2.googleapis.com/token', { method: 'POST',
  body: new URLSearchParams({ client_id: YT_CLIENT_ID, client_secret: YT_CLIENT_SECRET, refresh_token: YT_REFRESH_TOKEN, grant_type: 'refresh_token' }) });
const headers = { authorization: `Bearer ${access_token}`, 'content-type': 'application/json' };
const respostas = async (parentId) => {
  const todas = [];
  let pageToken;
  do {
    const j = await chama(`${API}/comments?${new URLSearchParams({ part: 'snippet', parentId, maxResults: 100, textFormat: 'plainText', ...(pageToken ? { pageToken } : {}) })}`, { headers });
    todas.push(...(j.items || []));
    pageToken = j.nextPageToken;
  } while (pageToken);
  return todas;
};
const ehNossa = (c) => c.snippet.authorChannelId?.value === CANAL;
const dorme = (ms) => new Promise((r) => setTimeout(r, ms));
let publicadas = 0;
let falhas = 0;
for (const x of lista.filter((y) => y.aprovado_em)) {
  const alvoId = x.depois_de || x.parent;
  try {
    const topo = (await chama(`${API}/comments?${new URLSearchParams({ part: 'snippet', id: x.parent })}`, { headers })).items?.[0];
    if (!topo) throw new Error('comentário de cima não encontrado');
    const fio = await respostas(x.parent);
    // sem depois_de, a resposta é ao próprio comentário de cima
    const alvo = x.depois_de ? fio.find((c) => c.id === x.depois_de) : topo;
    if (!alvo) throw new Error('comentário não encontrado');
    const nossa = fio.find((c) => ehNossa(c) && c.snippet.publishedAt > alvo.snippet.publishedAt);
    if (nossa) { console.log(`já respondido ${alvoId} -> ${nossa.id}`); continue; }
    if (publicadas) await dorme(Number(process.env.PAUSA_MS || 240_000)); // espaçado, pra não parecer robô
    const r = await chama(`${API}/comments?part=snippet`, { method: 'POST', headers,
      body: JSON.stringify({ snippet: { parentId: x.parent, textOriginal: x.texto } }) });
    publicadas++;
    console.log(`respondido ${alvoId} -> ${r.id}`);
  } catch (e) { falhas++; console.log(`falhou ${alvoId}: ${e.message}`); }
}
// Conferência: relê cada conversa e conta as nossas respostas com este texto (a leitura do YouTube atrasa um pouco).
await dorme(20_000);
for (const x of lista.filter((y) => y.aprovado_em)) {
  const n = (await respostas(x.parent)).filter((c) => ehNossa(c) && (c.snippet.textOriginal || c.snippet.textDisplay) === x.texto).length;
  console.log(`conferência ${x.depois_de || x.parent}: aparece ${n} vez(es)`);
}
if (falhas) process.exitCode = 1;
