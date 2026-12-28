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
    const j = await chama(`${API}/comments?${new URLSearchParams({ part: 'snippet', parentId, maxResults: 100, ...(pageToken ? { pageToken } : {}) })}`, { headers });
    todas.push(...(j.items || []));
    pageToken = j.nextPageToken;
  } while (pageToken);
  return todas;
};
for (const x of lista.filter((y) => y.aprovado_em)) {
  const fio = await respostas(x.parent);
  const alvo = fio.find((c) => c.id === x.depois_de);
  if (!alvo) throw new Error(`comentário não encontrado: ${x.depois_de}`);
  const nossa = fio.find((c) => c.snippet.authorChannelId?.value === CANAL && c.snippet.publishedAt > alvo.snippet.publishedAt);
  if (nossa) { console.log(`já respondido ${x.depois_de} -> ${nossa.id}`); continue; }
  const r = await chama(`${API}/comments?part=snippet`, { method: 'POST', headers,
    body: JSON.stringify({ snippet: { parentId: x.parent, textOriginal: x.texto } }) });
  console.log(`respondido ${x.depois_de} -> ${r.id}`);
}
