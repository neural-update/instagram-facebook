// node publicador/testa-resposta-meta.mjs
import assert from 'node:assert/strict';
import { achaPublicado, leJson } from './resposta-meta.mjs';

const resp = (texto, status = 200) => new Response(texto, { status });
assert.deepEqual(await leJson(resp('{"id":"1"}')), { id: '1' });
await assert.rejects(leJson(resp('{"id":"1"}{"error":"x"}', 500)), /não é JSON \(HTTP 500\).*"id":"1"/u);

const desde = Date.parse('2026-12-22T17:00:32Z');
const post = { id: '18131539942671550', caption: 'Marte  \n\n🚙 aula', timestamp: '2026-12-22T17:01:27+0000' };
assert.equal(achaPublicado([post], 'Marte\n🚙 aula', desde), post.id, 'o caso real de 22/12');
assert.equal(achaPublicado([post], 'outra legenda', desde), null, 'legenda diferente não conta');
assert.equal(achaPublicado([{ ...post, timestamp: '2026-12-20T17:01:27+0000' }], post.caption, desde), null, 'post antigo com a mesma legenda não conta');
assert.equal(achaPublicado([{ ...post, caption: '' }], '', desde), null, 'sem legenda não afirma nada');
assert.equal(achaPublicado(undefined, 'x', desde), null);
console.log('resposta-meta: tudo certo');
