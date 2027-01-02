// cliques-bio.mjs — quantas vezes tocaram no link da bio do Insta e visitaram o perfil, por dia.
// Só leitura. Testa quais métricas a Meta aceita e imprime o resultado.
const { IG_USER_ID, IG_TOKEN } = process.env;
const API = 'https://graph.facebook.com/v21.0';
const get = async (c, p) => {
  const u = new URL(API + c);
  for (const [k, v] of Object.entries({ ...p, access_token: IG_TOKEN })) u.searchParams.set(k, v);
  return (await fetch(u)).json();
};
const HOJE = Date.parse(new Date().toISOString().slice(0, 10) + 'T00:00:00Z');
const DIAS = Number(process.env.DIAS || 30);
const jan = { period: 'day', metric_type: 'total_value' };
for (const metric of ['website_clicks', 'profile_views', 'profile_links_taps']) {
  const out = []; let erro = null;
  await Promise.all(Array.from({ length: DIAS }, async (_, k) => {
    const a = HOJE - (DIAS - k) * 864e5;
    const r = await get(`/${IG_USER_ID}/insights`, { metric, ...jan, since: a / 1000, until: a / 1000 + 86400 });
    const v = r.data?.[0]?.total_value?.value;
    if (v == null) erro = (r.error?.message || JSON.stringify(r)).slice(0, 200);
    else out.push([new Date(a).toISOString().slice(0, 10), v]);
  }));
  out.sort();
  console.log(metric, 'total', out.reduce((s, x) => s + x[1], 0), 'dias', out.length, erro || '');
  console.log('  ', out.filter(x => x[1]).map(x => x.join('=')).join(' '));
}
