import assert from 'node:assert/strict';
import fs from 'node:fs';
import { produtoPedido, saudacao, produtoDoVideo, escolhe } from './responde-produto-youtube.mjs';

const cfg = JSON.parse(fs.readFileSync(new URL('./produtos-youtube.json', import.meta.url), 'utf8'));
const P = cfg.produtos;
const pede = (t, v) => produtoPedido(t, P, v);

// pedidos de verdade
for (const t of ['PROJETOR', 'quero o projetor', 'Projetor de galáxia', 'onde compro esse projetor?', 'quanto custa o projetor', 'Oi, boa noite, manda o link do projetor por favor']) assert.equal(pede(t), 'projetor', t);
for (const t of ['LUA3D', 'lua 3d', 'Lua 3D por favor', 'quero a luminária']) assert.equal(pede(t), 'lua3d', t);
for (const t of ['Galáxia', 'galaxia 🌌', 'GALÁXIA!!', 'quero galáxia']) assert.equal(pede(t, 'projetor'), 'projetor', t);
for (const t of ['TELESCOPIO', 'telescópio 🔭', 'eu quero o telescópio', 'onde compro um telescópio?']) assert.equal(pede(t, 'telescopio'), 'telescopio', t);
// palavra no meio de outro assunto: não dispara nem no vídeo do produto
for (const v of [null, 'projetor', 'lua3d', 'telescopio']) for (const t of [
  'quero ver provar', 'Quero', 'eu quero', 'Que galáxia linda', 'qual galáxia é essa?', 'essa é a galáxia', 'tem galáxia aí?', 'como é a galáxia',
  'a galáxia de Andrômeda', 'nossa galáxia é enorme', 'quero ver a galáxia', 'galáxia ou nebulosa?', 'galáxias', 'Galaxy',
  'o telescópio Hubble é antigo', 'o telescópio Webb', 'qual telescópio é esse?', 'com telescópio dá pra ver?', 'tenho um telescópio', 'telescópio James Webb',
  'não quero projetor', 'meu projetor quebrou', 'esse projetor é bom?', 'comprei o projetor e não chegou', 'isso é projetor kkk',
  'Lua', 'a lua', 'linda lua', 'a lua é 3D', 'essa lua 3D é fake', 'lua em 3d', '', '👏', 'rotina', 'boa noite', 'qual o preço?',
  'quanto custa esse telescópio?', 'qual o valor da galáxia', 'projetor 🤡', 'telescópio 👎', 'galáxia kkkk', 'projetor não', 'quero não', 'nem projetor', 'cadê o projetor',
  'comentei projetor e nada', 'isso é um projetor', 'telescópio espacial', 'telescópio Roman', 'um telescópio desses', 'galáxia 3d', 'lua 3 dias', 'moro na galáxia', 'galáxia?? parece fake',
]) assert.equal(pede(t, v), null, `${v}: ${t}`);
// palavra comum sozinha em vídeo SEM chamada desse produto (resposta de quiz)
for (const t of ['Galáxia', 'telescópio']) for (const v of [null, 'lua3d']) assert.equal(pede(t, v), null, t);

assert.equal(saudacao('@Jackson-xy1z'), 'Opa, Jackson!');
assert.equal(saudacao('@CastielSantos-ru6ij'), 'Opa!');
assert.equal(saudacao('@MariaSilva123'), 'Opa, Maria!');
assert.equal(saudacao('@joao_pedro'), 'Opa, João!');
assert.equal(saudacao('@gamerbr77'), 'Opa!');

assert.equal(produtoDoVideo({ a: { texto: 'x https://neural-update.com.br/links?o=yt-lua3d #publi' } }, 'a', P), 'lua3d');
assert.equal(produtoDoVideo({}, 'a', P), null);
assert.equal(produtoDoVideo({}, 'HvskTTzp4yw', P), 'projetor');

for (const p of Object.values(P)) assert.ok(!/https?:|\.com|afiliad/i.test(p.texto), 'texto sem link e sem "afiliado"');

const CANAL = 'UC-A9lvzxX_0tjPkf39qYGCg';
const agora = Date.parse('2026-12-26T12:00:00Z');
const th = (id, texto, { autor = 'u' + id, h = 1, resp = [] } = {}) => ({
  snippet: { videoId: 'HvskTTzp4yw', totalReplyCount: resp.length, topLevelComment: { id, snippet: { textOriginal: texto, authorDisplayName: '@Ana', authorChannelId: { value: autor }, publishedAt: new Date(agora - h * 36e5).toISOString() } } },
  replies: { comments: resp.map((v) => ({ snippet: { authorChannelId: { value: v } } })) },
});
const ligado = structuredClone(cfg);
ligado.ligado_desde = '2026-12-20T00:00:00Z';
ligado.produtos.projetor.aprovado_em = '2026-12-25T00:00:00Z';
ligado.produtos.lua3d.aprovado_em = null;
const ids = (threads, extra = {}) => escolhe({ threads, cfg: ligado, agora, ...extra }).map((x) => x.id);
assert.deepEqual(ids([th('1', 'galáxia')]), ['1']);
assert.deepEqual(ids([th('1', 'galáxia', { resp: [CANAL] })]), [], 'já respondido');
assert.deepEqual(ids([th('1', 'galáxia', { resp: ['outro'] })]), ['1'], 'resposta de terceiro não conta');
assert.deepEqual(ids([th('1', 'galáxia')], { respondidos: [{ id_comentario: '1' }] }), [], 'registro local evita repetir');
assert.deepEqual(ids([th('1', 'galáxia', { h: 60 })]), [], 'fora da janela');
assert.deepEqual(ids([th('1', 'lua3d')]), [], 'texto sem ok não sai');
assert.deepEqual(ids([th('1', 'galáxia', { autor: CANAL })]), [], 'nosso próprio comentário');
assert.deepEqual(ids([th('2', 'galáxia', { autor: 'a' }), th('1', 'projetor', { autor: 'a', h: 2 })]), ['1'], 'uma vez por pessoa por vídeo');
assert.deepEqual(ids([th('2', 'galáxia', { autor: 'a' }), th('1', 'galáxia', { autor: 'a', h: 60 })]), ['2'], 'pedido velho sem resposta não bloqueia o novo');
assert.deepEqual(ids([th('2', 'galáxia', { autor: 'a' }), th('1', 'projetor', { autor: 'a', h: 60, resp: [CANAL] })]), [], 'quem já foi atendido não recebe de novo');
assert.deepEqual(ids([th('2', 'projetor', { autor: 'b' }), th('1', 'projetor', { autor: 'a' })]), ['1', '2'], 'duas pessoas, duas respostas');
assert.deepEqual(ids([th('1', 'galáxia')], { falhas: { 1: 3 } }), [], 'desiste depois de 3 falhas');
assert.deepEqual(escolhe({ threads: [th('1', 'galáxia')], cfg: { ...ligado, ligado_desde: null }, agora }), [], 'desligado não responde');
console.log('responde-produto-youtube: PASS');
