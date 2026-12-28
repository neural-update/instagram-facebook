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

const ids = [...new Set([...(st.data || []).filter(s => s.status === 'PUBLISHED').map(s => s.post_id), '1534345488888674', '1397282729077706'])].slice(0, 6);
const metricas = ['story_media_view', 'story_total_media_view_unique', 'page_story_impressions_by_story_id', 'page_story_impressions_by_story_id_unique', 'story_interaction', 'pages_fb_story_replies', 'pages_fb_story_thread_lightweight_reactions', 'pages_fb_story_shares', 'pages_fb_story_sticker_interactions', 'post_media_view', 'post_total_media_view_unique', 'metrica_que_nao_existe'];
for (const id of ids) {
  log('== story', id);
  for (const alvo of [id, `${PAGE}_${id}`]) {
    log(' campos', alvo, await get(alvo, { fields: 'id,created_time,is_published,is_hidden,is_expired,privacy,permalink_url,status_type' }, tk));
    log(' insights sem nome', await get(alvo + '/insights', {}, tk, 'v26.0'));
    for (const m of metricas) {
      const d = await get(alvo + '/insights', { metric: m }, tk, 'v26.0');
      log('  ', m, d.erro || d.data.map(x => [x.name, x.period, x.values]));
    }
  }
}
const ate = Math.floor(Date.now() / 1000), de = ate - 30 * 86400;
for (const m of ['page_media_view', 'page_total_media_view_unique', 'page_story_media_view', 'page_views_total', 'page_follows']) {
  const d = await get(PAGE + '/insights', { metric: m, period: 'day', since: de, until: ate }, tk, 'v26.0');
  log('== pagina', m, d.erro || d.data.map(x => [x.name, x.values.map(v => v.value)]));
}
for (const b of ['is_from_ads', 'media_type', 'content_type', 'is_from_followers']) {
  const d = await get(PAGE + '/insights', { metric: 'page_media_view', period: 'day', since: de, until: ate, breakdown: b }, tk, 'v26.0');
  log('== page_media_view por', b, d.erro || JSON.stringify(d.data).slice(0, 2500));
}
