// So leitura (GET): o que a Pagina publicou de 20/12/2026 em diante e de que tipo ficou cada post.
const API = 'https://graph.facebook.com/v21.0', PAGE = '962589380261249';
const get = async (p, q, tk) => { const u = new URL(API + '/' + p); for (const [k, v] of Object.entries(q)) u.searchParams.set(k, v); u.searchParams.set('access_token', tk); const d = await (await fetch(u)).json(); if (d.error) return { erro: d.error.message }; delete d.paging; return d; };
const pag = await get(PAGE, { fields: 'access_token,name,link,is_published' }, process.env.IG_TOKEN);
const tk = pag.access_token; if (!tk) { console.log('sem token da pagina'); process.exit(1); }
console.log('PAGINA', pag.name, pag.link, pag.is_published);
const since = '1797735600'; // 20/12/2026 00h BRT
const ok = ['id', 'created_time', 'message', 'permalink_url'];
for (const f of ['status_type', 'is_published', 'is_hidden', 'privacy', 'application', 'is_eligible_for_promotion', 'attachments{media_type,type,target}']) {
  const t = await get(PAGE + '/posts', { fields: 'id,' + f, limit: '1' }, tk); if (t.erro) console.log('campo recusado', f, t.erro); else ok.push(f);
}
for (const borda of ['posts', 'published_posts', 'scheduled_posts']) {
  const d = await get(PAGE + '/' + borda, { fields: ok.join(','), limit: '100', ...(borda === 'scheduled_posts' ? {} : { since }) }, tk);
  console.log('==', borda, d.erro || d.data.length);
  for (const x of d.data || []) console.log(JSON.stringify({ ...x, message: (x.message || '').slice(0, 40), privacy: x.privacy?.value, attachments: x.attachments?.data?.map(a => a.media_type + '/' + a.type + '/' + (a.target?.id || '')) }));
}
for (const tipo of ['uploaded', 'profile']) {
  const d = await get(PAGE + '/photos', { type: tipo, fields: 'id,created_time,album{id,name,type,privacy},page_story_id', limit: '60' }, tk);
  console.log('== photos', tipo, d.erro || d.data.length); for (const x of d.data || []) console.log(JSON.stringify(x));
}
const a = await get(PAGE + '/albums', { fields: 'id,name,type,count,privacy,created_time', limit: '50' }, tk); console.log('== albuns', JSON.stringify(a));
