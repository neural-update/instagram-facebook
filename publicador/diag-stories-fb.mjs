// So leitura (GET): os Stories da Pagina estao publicados, publicos e com visualizacoes?
const PAGE = '962589380261249';
const get = async (p, q, tk, v = 'v21.0') => {
  const u = new URL(`https://graph.facebook.com/${v}/${p}`);
  for (const [k, x] of Object.entries(q)) u.searchParams.set(k, x);
  u.searchParams.set('access_token', tk);
  const d = await (await fetch(u)).json();
  if (d.error) return { erro: `(${d.error.code}/${d.error.error_subcode || ''}) ${d.error.message}` };
  delete d.paging; return d;
};
const log = (...a) => console.log(...a.map(x => typeof x === 'string' ? x : JSON.stringify(x)));
const pag = await get(PAGE, { fields: 'access_token,name,fan_count,followers_count,is_published' }, process.env.IG_TOKEN);
const tk = pag.access_token; if (!tk) { log('sem token da pagina', pag.erro || ''); process.exit(1); }
log('PAGINA', pag.name, 'curtidas', pag.fan_count, 'seguidores', pag.followers_count, 'publicada', pag.is_published);

const st = await get(PAGE + '/stories', { limit: '100' }, tk, 'v26.0');
log('== stories (padrao)', st.erro || st.data.length);
for (const s of st.data || []) log(s, new Date(Number(s.creation_time) * 1000).toISOString());
for (const status of ['PUBLISHED', 'ARCHIVED']) {
  const d = await get(PAGE + '/stories', { limit: '100', status: JSON.stringify([status]) }, tk, 'v26.0');
  log('== stories', status, d.erro || d.data.length, (d.data || []).slice(0, 60).map(s => `${s.post_id}@${new Date(Number(s.creation_time) * 1000).toISOString().slice(0, 16)}`));
}

for (const s of st.data || []) {
  const d = await get(s.post_id + '/insights', { metric: 'story_media_view,story_total_media_view_unique,story_interaction' }, tk, 'v26.0');
  log('== story', s.post_id, new Date(Number(s.creation_time) * 1000).toISOString(), d.erro || d.data.map(x => [x.name, x.values[0].value]));
}
const ate = Math.floor(Date.now() / 1000), de = ate - 30 * 86400;
const d = await get(PAGE + '/insights', { metric: 'page_media_view', period: 'day', since: de, until: ate, breakdown: 'is_from_followers' }, tk, 'v26.0');
const soma = {}; for (const v of d.data?.[0]?.values || []) soma[v.is_from_followers] = (soma[v.is_from_followers] || 0) + v.value;
log('== visualizacoes da Pagina em 30 dias, por seguidor (1) ou nao (0)', d.erro || soma);
