import assert from 'node:assert/strict';
import fs from 'node:fs';
import { produtoPedido, saudacao, produtoDoVideo, escolhe } from './responde-produto-youtube.mjs';

const cfg = JSON.parse(fs.readFileSync(new URL('./produtos-youtube.json', import.meta.url), 'utf8'));
const P = cfg.produtos;
const pede = (t, v) => produtoPedido(t, P, v);

for (const t of ['Galáxia', 'galaxia 🌌', 'GALÁXIA!!', 'quero o projetor', 'Projetor de galáxia', 'onde compro esse projetor?', 'quanto custa o projetor']) assert.equal(pede(t), 'projetor', t);
for (const t of ['LUA3D', 'lua 3d', 'Lua 3D por favor', 'quero a luminária']) assert.equal(pede(t), 'lua3d', t);
for (const t of ['TELESCOPIO', 'telescópio', 'Qual o preço do telescópio?']) assert.equal(pede(t), 'telescopio', t);
for (const t of ['Que galáxia linda', 'a galáxia de Andrômeda', 'o telescópio Hubble é antigo', 'Lua', 'a lua', 'linda lua', '', '👏', 'não quero projetor', 'meu projetor quebrou', 'rotina', 'boa noite']) assert.equal(pede(t), null, t);
assert.equal(pede('eu quero'), null);
assert.equal(pede('Eu quero!', 'telescopio'), 'telescopio');
assert.equal(pede('boa noite', 'telescopio'), null);

assert.equal(saudacao('@Jackson-xy1z'), 'Opa, Jackson!');
assert.equal(saudacao('@CastielSantos-ru6ij'), 'Opa!');
assert.equal(saudacao('@MariaSilva123'), 'Opa, Maria!');
assert.equal(saudacao('@joao_pedro'), 'Opa, João!');
assert.equal(saudacao('@gamerbr77'), 'Opa!');

assert.equal(produtoDoVideo({ a: { texto: 'x https://neural-update.com.br/links?o=yt-lua3d #publi' } }, 'a', P), 'lua3d');
assert.equal(produtoDoVideo({}, 'a', P), null);

for (const p of Object.values(P)) assert.ok(!/https?:|\.com|afiliad/i.test(p.texto), 'texto sem link e sem "afiliado"');

const CANAL = 'UC-A9lvzxX_0tjPkf39qYGCg';
const agora = Date.parse('2026-12-26T12:00:00Z');
const th = (id, texto, { autor = 'u' + id, h = 1, resp = [] } = {}) => ({
  snippet: { videoId: 'v', totalReplyCount: resp.length, topLevelComment: { id, snippet: { textOriginal: texto, authorDisplayName: '@Ana', authorChannelId: { value: autor }, publishedAt: new Date(agora - h * 36e5).toISOString() } } },
  replies: { comments: resp.map((v) => ({ snippet: { authorChannelId: { value: v } } })) },
});
const ligado = structuredClone(cfg);
ligado.ligado_desde = '2026-12-20T00:00:00Z';
ligado.produtos.projetor.aprovado_em = '2026-12-25T00:00:00Z';
ligado.produtos.telescopio.aprovado_em = null;
const ids = (threads, extra = {}) => escolhe({ threads, cfg: ligado, agora, ...extra }).map((x) => x.id);
assert.deepEqual(ids([th('1', 'galáxia')]), ['1']);
assert.deepEqual(ids([th('1', 'galáxia', { resp: [CANAL] })]), [], 'já respondido');
assert.deepEqual(ids([th('1', 'galáxia', { resp: ['outro'] })]), ['1'], 'resposta de terceiro não conta');
assert.deepEqual(ids([th('1', 'galáxia')], { respondidos: [{ id_comentario: '1' }] }), [], 'registro local evita repetir');
assert.deepEqual(ids([th('1', 'galáxia', { h: 60 })]), [], 'fora da janela');
assert.deepEqual(ids([th('1', 'telescópio')]), [], 'texto sem ok não sai');
assert.deepEqual(ids([th('1', 'galáxia', { autor: CANAL })]), [], 'nosso próprio comentário');
assert.deepEqual(ids([th('2', 'galáxia', { autor: 'a' }), th('1', 'projetor', { autor: 'a', h: 2 })]), ['1'], 'uma vez por pessoa por vídeo');
assert.deepEqual(escolhe({ threads: [th('1', 'galáxia')], cfg, agora }), [], 'desligado não responde');
console.log('responde-produto-youtube: PASS');
