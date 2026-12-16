// legenda-facebook.mjs — a legenda do Insta adaptada pra Página do Facebook (13/09/2026).
//
// A legenda do Insta fala de coisas que só existem lá: comentar QUERO e receber o link na
// DM (a automação é do Business Suite do Instagram), "link na bio" e @neuralupdate. No
// Facebook essas linhas viram promessa vazia — saem.
//
// 16/12/2026 (Marcelo): o Facebook é a única rede onde o link na legenda é clicável. Todo
// vídeo com chamada de produto (#publi) ganha aqui o link clicável da página de links, com
// ?o=fb-<produto> pro sensor do site (/api/clique) contar o que veio do Facebook.
const PRODUTOS = [
  ['projetor', /projetor/i, 'do projetor de galáxia'],
  ['lua3d', /lua\s*3d/i, 'da Lua 3D'],
  ['telescopio', /telesc[oó]pio/i, 'do telescópio'],
];

export function linhaProdutoFacebook(legenda = '') {
  if (!/#publi\b/i.test(legenda)) return '';
  const achado = PRODUTOS.find(([, re]) => re.test(legenda));
  const [slug, , nome] = achado || ['produtos', null, 'dos produtos'];
  return `👉 Link ${nome}: https://neural-update.com.br/links?o=fb-${slug}\n` +
    'Link de afiliado: posso receber comissão, sem custo extra pra você.';
}

export function legendaFacebook(legenda = '') {
  const linhas = legenda.split('\n')
    .filter(l => !/\bQUERO\b|\bDM\b|link na bio|link .{0,30}est[aá] na bio|projetor/i.test(l));
  const extra = linhaProdutoFacebook(legenda);
  if (extra) {
    const i = linhas.findIndex(l => /^\s*#/.test(l));
    linhas.splice(i < 0 ? linhas.length : i, 0, extra, '');
  }
  return linhas.join('\n').replace(/@neuralupdate/g, 'Neural Update').replace(/\n{3,}/g, '\n\n').trim();
}
