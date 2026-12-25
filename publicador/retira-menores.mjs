// 25/12/2026: retira do Instagram (7) e do Facebook (5) as cópias dos 7 vídeos com menor de idade
// ou idade duvidosa. Lista FECHADA, aprovada pelo Marcelo em 25/12. MODO=conferir só lê e baixa os
// vídeos; MODO=apagar apaga cada um depois de conferir de novo legenda e link. Não toca em mais nada.
import fs from 'node:fs';
const API = 'https://graph.facebook.com/v21.0', PAGINA = '962589380261249';
const { IG_TOKEN, IG_USER_ID, MODO = 'conferir' } = process.env;
const SO = (process.env.SO || '').split(',').map(s => s.trim()).filter(Boolean);
const L = [
  ['carro-lua', 'De carro até a Lua', '18106651196608394', 'DdcXpI_DqQP', null],
  ['cheiro-espaco', 'O espaço tem cheiro', '18640566301036796', 'Dde8e7zEb0G', null],
  ['lado-escuro', 'O "lado escuro" da Lua', '18107316385964436', 'DecviqQmMn8', '1456555659685904'],
  ['lua-metade', 'Amanhã, domingo 18/10', '18469188031188012', 'DenCu6KAHCA', '4365892540326671'],
  ['meteorito-pe', 'Em 2020, choveu pedra', '17990980221113835', 'DfS0Qw1TXHo', '2539549616528348'],
  ['marte-jupiter', 'Toda madrugada, Marte e Júpiter', '18079769900752744', 'DfdHaRtSJQN', '2336826687063705'],
  ['lua-horizonte', 'A Lua nascendo parece enorme', '18043296521671559', 'Df23VOUyNKo', '4192705441028093'],
];
const limpa = s => String(s).replaceAll(IG_TOKEN, '***').replace(/EAA\w+/g, '***');
async function api(id, params, tk, method = 'GET') {
  const u = new URL(`${API}/${id}`);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  u.searchParams.set('access_token', tk);
  return (await fetch(u, { method })).json();
}
const pag = await api(PAGINA, { fields: 'access_token' }, IG_TOKEN);
const TK = pag.access_token;
const deb = await api('debug_token', { input_token: IG_TOKEN }, IG_TOKEN);
console.log('permissoes:', (deb.data?.scopes || []).join(', '));
fs.mkdirSync('saida', { recursive: true });
async function baixa(url, f) { if (url) fs.writeFileSync(`saida/${f}`, Buffer.from(await (await fetch(url)).arrayBuffer())); }
const itens = L.flatMap(([n, t, ig, sc, fb]) => [{ rede: 'ig', n, t, id: ig, sc }, ...(fb ? [{ rede: 'fb', n, t, id: fb }] : [])]);
let falhas = 0; const res = [];
for (const x of itens) {
  const nome = `${x.rede}-${x.n}`;
  if (SO.length && !SO.includes(nome)) continue;
  const ig = x.rede === 'ig', tk = ig ? IG_TOKEN : TK;
  const m = await api(x.id, { fields: ig ? 'caption,permalink,timestamp,media_url,media_type,like_count,comments_count' : 'description,permalink_url,created_time,source,from,length' }, tk);
  const r = { nome, id: x.id };
  if (m.error) { r.erro = limpa(m.error.message); falhas++; res.push(r); console.log(JSON.stringify(r)); continue; }
  const leg = m.caption || m.description || '', link = m.permalink || m.permalink_url || '';
  Object.assign(r, { legenda: leg.slice(0, 60), link, quando: m.timestamp || m.created_time, curtidas: m.like_count, comentarios: m.comments_count });
  r.bate = leg.trim().startsWith(x.t) && link.includes(ig ? x.sc : x.id);
  if (MODO === 'conferir') { try { await baixa(m.media_url || m.source, `${nome}.mp4`); r.baixado = !!(m.media_url || m.source); } catch (e) { r.baixado = limpa(e.message); } }
  if (MODO === 'apagar') {
    if (!r.bate) { r.apagado = false; falhas++; }
    else {
      const d = await api(x.id, {}, tk, 'DELETE');
      r.resposta = limpa(JSON.stringify(d));
      const dep = await api(x.id, { fields: 'id' }, tk);
      r.apagado = !!dep.error; r.depois = limpa(dep.error?.message || 'AINDA EXISTE');
      if (!r.apagado) falhas++;
    }
  }
  res.push(r); console.log(JSON.stringify(r));
}
if (MODO === 'conferir') {   // outras cópias com a mesma legenda (só lista, nunca apaga)
  const achou = (l, leg) => L.find(i => (leg || '').trim().startsWith(i[1]));
  const varre = async (id, fields, tk, pega) => {
    let r = await api(id, { fields, limit: '50' }, tk), n = 0;
    for (let i = 0; i < 40 && !r.error; i++) {
      for (const v of r.data || []) { n++; const leg = pega(v), h = achou(L, leg); if (h) console.log('COPIA', id.split('/')[1], h[0], v.id, v.permalink || v.permalink_url || '', v.timestamp || v.created_time); }
      if (!r.paging?.next) break; r = await (await fetch(r.paging.next)).json();
    }
    console.log('varridos', id.split('/')[1], n, r.error ? limpa(r.error.message) : 'ok');
  };
  await varre(`${IG_USER_ID}/media`, 'id,caption,permalink,timestamp', IG_TOKEN, v => v.caption);
  await varre(`${PAGINA}/video_reels`, 'id,description,permalink_url,created_time', TK, v => v.description);
  await varre(`${PAGINA}/videos`, 'id,description,permalink_url,created_time', TK, v => v.description);
  await varre(`${PAGINA}/published_posts`, 'id,message,permalink_url,created_time', TK, v => v.message);
}
fs.writeFileSync('saida/resultado.json', JSON.stringify(res, null, 1));
if (MODO === 'apagar' && falhas) process.exit(1);
