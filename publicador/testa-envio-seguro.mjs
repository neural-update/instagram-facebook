// node publicador/testa-envio-seguro.mjs — a Meta é simulada: nada é publicado.
import assert from 'node:assert/strict';
import { achaStory, criaEnvio, tentaNaProxima } from './envio-seguro.mjs';

// Meta de mentira: conta quantos posts foram ao ar de verdade.
function meta({ media = [], publish = [], estados = [], perfil = m => (m.noAr ? 'achado' : null) }) {
  const m = { noAr: 0, criados: 0, pedidos: [] };
  const envio = criaEnvio({
    dorme: async () => {}, log: () => {},
    post: async (caminho, params) => {
      m.pedidos.push(caminho);
      const passo = (caminho === 'media' ? media : publish).shift() ?? 'ok';
      if (passo === 'ok') {
        if (caminho === 'media') return { id: `c${++m.criados}` };
        m.noAr++; return { id: 'p1' };
      }
      if (passo === 'saiu-mas-recusou') { m.noAr++; return { error: { message: 'erro' } }; }
      if (passo === 'saiu-mas-quebrou') { m.noAr++; throw new Error('resposta da Meta não é JSON'); }
      return { error: { message: passo } };
    },
    estado: async () => { const s = estados.shift() ?? 'FINISHED'; if (s === 'rede') throw new Error('rede'); return { status_code: s }; },
  });
  m.roda = async () => { const c = await envio.criaContainer({}); await envio.esperaPronto(c, { voltas: 5 }); return envio.publicaContainer(c, async () => perfil(m)); };
  return m;
}
const falha = async m => { try { await m.roda(); } catch (e) { return e; } throw new Error('era para falhar'); };
let m, e;

m = meta({}); assert.equal(await m.roda(), 'p1'); assert.equal(m.noAr, 1);

m = meta({ media: ['Only photo or video can be accepted as media type.'] });
assert.equal(await m.roda(), 'p1', 'o caso de 31/12: recusou uma vez e sai na segunda'); assert.equal(m.noAr, 1);

m = meta({ media: ['x', 'x', 'x'] }); e = await falha(m);
assert.ok(e.antesDePublicar); assert.equal(m.noAr, 0); assert.ok(!m.pedidos.includes('media_publish'));

m = meta({ estados: ['IN_PROGRESS', 'rede', 'FINISHED'] });
assert.equal(await m.roda(), 'p1', 'Mídia não encontrada: agora espera ficar pronta'); assert.equal(m.noAr, 1);

m = meta({ estados: ['ERROR'] }); e = await falha(m); assert.ok(e.antesDePublicar); assert.equal(m.noAr, 0);
m = meta({ estados: Array(5).fill('IN_PROGRESS') }); e = await falha(m); assert.ok(e.antesDePublicar); assert.equal(m.noAr, 0);

m = meta({ publish: ['Mídia não encontrada'] });
assert.equal(await m.roda(), 'p1'); assert.equal(m.noAr, 1); assert.equal(m.criados, 1, 'repete o mesmo container');

m = meta({ publish: ['saiu-mas-quebrou'], estados: ['FINISHED', 'IN_PROGRESS', 'PUBLISHED'] });
assert.equal(await m.roda(), null, 'caso de 22/12: saiu, resposta quebrada'); assert.equal(m.noAr, 1, 'não pode sair em dobro');

m = meta({ publish: ['saiu-mas-quebrou'], estados: ['FINISHED', ...Array(6).fill('rede')] }); e = await falha(m);
assert.ok(!e.antesDePublicar, 'na dúvida não repete'); assert.equal(m.noAr, 1);

m = meta({ publish: ['x', 'x', 'x'] }); e = await falha(m); assert.ok(!e.antesDePublicar); assert.equal(m.noAr, 0);

m = meta({ publish: ['saiu-mas-quebrou'] }); e = await falha(m);
assert.equal(m.noAr, 1, 'estado atrasado (FINISHED) com resposta quebrada: não repete');
m = meta({ publish: ['saiu-mas-recusou'] });
assert.equal(await m.roda(), 'achado', 'saiu, disse que não e o estado atrasou: acha no perfil'); assert.equal(m.noAr, 1);
m = meta({ publish: ['x'], perfil: () => { throw new Error('rede'); } }); await falha(m);
assert.equal(m.pedidos.filter(p => p === 'media_publish').length, 1, 'sem conseguir olhar o perfil, não repete');
m = meta({ estados: Array(5).fill('rede') });
assert.equal(await m.roda(), 'p1', 'consulta de estado quebrada não pode parar os posts'); assert.equal(m.noAr, 1);

const q = '2026-12-31T13:00:00.000Z', t = Date.parse(q);
assert.ok(tentaNaProxima({ antesDePublicar: true }, q, t + 30 * 60e3));
assert.ok(!tentaNaProxima({ antesDePublicar: true }, q, t + 46 * 60e3), 'não tenta para sempre');
assert.ok(!tentaNaProxima(new Error('publish'), q, t + 60e3), 'dúvida nunca volta para a fila');
assert.equal(achaStory([{ id: 'velho', timestamp: '2026-12-31T12:59:00+0000' }, { id: 'novo', timestamp: '2026-12-31T13:01:00+0000' }], t), 'novo');
assert.equal(achaStory([{ id: 'velho', timestamp: '2026-12-31T12:59:00+0000' }], t), null);
console.log('envio-seguro: tudo certo');
