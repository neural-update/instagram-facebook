// node publicador/testa-conferir-fila.mjs
import assert from 'node:assert/strict';
import { avaliaFila } from './conferir-fila.mjs';
import { inicioDoPasso, PASSO } from './ultima-conferencia.mjs';

const T = s => Date.parse(s);
const cheia = [{ quando: '2027-01-10T00:00:00Z', tipo: 'reels', status: 'agendado' }, { quando: '2027-01-10T00:00:00Z', tipo: 'story', status: 'agendado' }];
const roda = (itens, agora, ultima = null) => avaliaFila(itens, { agora: T(agora), ultima: ultima && T(ultima) }).alarmes;
const velha = { quando: '2026-12-31T13:00:00Z', tipo: 'story', slug: 's', status: 'falhou', erro: 'x' };

assert.equal(roda([...cheia, velha], '2026-12-31T19:20:00Z', '2026-12-31T12:30:00Z').length, 1, 'falha nova avisa');
assert.equal(roda([...cheia, velha], '2027-01-01T19:20:00Z', '2027-01-01T09:10:00Z').length, 0, 'a mesma falha não repete');
assert.equal(roda([...cheia, velha], '2027-01-01T19:20:00Z').length, 1, 'sem saber a anterior, avisa');
assert.equal(roda([...cheia, { ...velha, falhou_em: '2027-01-01T15:00:00Z' }], '2027-01-01T19:20:00Z', '2027-01-01T09:10:00Z').length, 1, 'vale a hora em que falhou, não a hora do post');
assert.equal(roda([...cheia, velha, { ...velha, slug: 'b', falhou_em: '2027-01-01T15:00:00Z' }], '2027-01-01T19:20:00Z', '2027-01-01T09:10:00Z').length, 1, 'falha nova não some atrás da velha');
const preso = { ...velha, status: 'agendado' };
assert.equal(roda([...cheia, preso], '2027-01-01T19:20:00Z', '2027-01-01T09:10:00Z').length, 1, 'post preso continua avisando');

const curta = [{ quando: '2027-01-03T21:00:00Z', tipo: 'reels', status: 'agendado' }, cheia[1]];
assert.equal(roda(curta, '2027-01-02T19:00:00Z', '2027-01-02T12:00:00Z').length, 0);
assert.equal(roda(curta, '2027-01-03T02:00:00Z', '2027-01-02T19:00:00Z').length, 1, 'Reels acabando avisa');
assert.equal(roda(curta, '2027-01-03T12:00:00Z', '2027-01-03T02:00:00Z').length, 1, 'dia novo, avisa de novo');
assert.equal(roda(curta, '2027-01-03T19:00:00Z', '2027-01-03T12:00:00Z').length, 0, 'no mesmo dia, uma vez só');

const jobs = c => [{ steps: [{ name: PASSO, conclusion: c, started_at: 'X' }] }];
assert.equal(inicioDoPasso(jobs('failure')), 'X'); assert.equal(inicioDoPasso(jobs('skipped')), null);
console.log('conferir-fila: tudo certo');
