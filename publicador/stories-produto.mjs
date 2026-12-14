// stories-produto.mjs — mantém SEMPRE 10 dias de Story de produto (21h BRT) na fila.
//
// POR QUE EXISTE (14/12/2026, pedido do Marcelo): o Story de produto não pode depender de
// alguém lembrar de gerar lote ("Stories NÃO são automáticos" já deixou a fila vazia em 28–30/09).
// Roda dentro do instagram.yml, antes de publicar; o passo "Guardar o estado da fila" já
// funde e salva. Não gasta minuto novo do plano grátis.
//
// Regras:
//  - Um Story por dia às 21h BRT (00:00 UTC do dia seguinte), produto revezando.
//  - A ÉPOCA (stories-produto/calendario.json) decide o tipo de arte; a época mais curta que
//    casa com a data ganha (Dia dos Pais vence Férias de julho). Sem arte pronta pra época
//    → usa o padrão. Evento com data força o produto do dia.
//  - Nunca põe dois Stories no mesmo horário, nunca repete slug, nunca mexe em item existente.
//
//   node publicador/stories-produto.mjs          # acrescenta o que faltar
//   node publicador/stories-produto.mjs --seco   # só mostra

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const FILA = path.join(AQUI, 'fila.json');
const PASTA = path.join(AQUI, 'stories-produto');
const CAL = JSON.parse(fs.readFileSync(path.join(PASTA, 'calendario.json'), 'utf8'));
const SECO = process.argv.includes('--seco');
const DIAS = 10;
const AGORA = process.env.AGORA ? Date.parse(process.env.AGORA) : Date.now();   // AGORA= só pra teste
const URL_BASE = 'https://raw.githubusercontent.com/neural-update/instagram-facebook/main/publicador/stories-produto';

const mmdd = d => d.toISOString().slice(5, 10);
const dentro = (x, de, ate) => (de <= ate ? x >= de && x <= ate : x >= de || x <= ate);   // vira o ano
const duracao = e => { const a = Date.UTC(2001, +e.de.slice(0, 2) - 1, +e.de.slice(3)); let b = Date.UTC(2001, +e.ate.slice(0, 2) - 1, +e.ate.slice(3)); if (b < a) b += 365 * 864e5; return b - a; };
const temArte = (tipo, produto) => fs.existsSync(path.join(PASTA, `${tipo}-${produto}.jpg`));

function plano(diaBrt) {   // diaBrt = Date à 00:00Z representando a data BRT do Story
  const n = Math.floor(diaBrt.getTime() / 864e5);
  const epocas = CAL.epocas.filter(e => dentro(mmdd(diaBrt), e.de, e.ate)).sort((a, b) => duracao(a) - duracao(b));
  const produtosPadrao = CAL.padrao.produtos;
  for (const e of [...epocas, { nome: 'padrao', ...CAL.padrao }]) {
    const produtos = e.produtos || produtosPadrao;
    const evento = (CAL.eventos || []).find(ev => ev.data === diaBrt.toISOString().slice(0, 10));
    const produto = evento?.produto || produtos[((n % produtos.length) + produtos.length) % produtos.length];
    const tipos = (e.tipos || []).filter(t => temArte(t, produto));
    if (!tipos.length) continue;   // época sem arte pronta → tenta a próxima / o padrão
    const tipo = tipos[Math.floor(n / produtos.length) % tipos.length];
    return { epoca: e.nome, tipo, produto };
  }
  return null;
}

const fila = JSON.parse(fs.readFileSync(FILA, 'utf8'));
const hojeBrt = new Date(AGORA - 3 * 3600e3);
const novos = [];
for (let k = 1; k <= DIAS; k++) {   // de amanhã em diante: o de hoje já foi decidido ontem
  const dia = new Date(Date.UTC(hojeBrt.getUTCFullYear(), hojeBrt.getUTCMonth(), hojeBrt.getUTCDate() + k));
  const quando = new Date(dia.getTime() + 864e5).toISOString();   // 21h BRT = 00:00Z do dia seguinte
  if (Date.parse(quando) <= AGORA) continue;
  if (fila.some(i => i.tipo === 'story' && i.quando === quando && i.status !== 'cancelado')) continue;   // horário já tem Story
  const p = plano(dia);
  if (!p) { console.log(`sem arte pra ${dia.toISOString().slice(0, 10)}`); continue; }
  const slug = `story-produto-${p.tipo}-${p.produto}-${dia.toISOString().slice(0, 10)}`;
  if (fila.some(i => i.slug === slug && i.status !== 'cancelado')) continue;
  const item = { quando, tipo: 'story', midia: `${URL_BASE}/${p.tipo}-${p.produto}.jpg`, legenda: '', slug, status: 'agendado', origem: `stories-produto (${p.epoca})` };
  novos.push(item);
}

for (const i of novos) console.log(`${SECO ? '[seco] ' : ''}+ ${i.quando} ${i.slug}`);
if (!novos.length) console.log('Story de produto: fila já cobre os próximos dias');
if (!SECO && novos.length) {
  fila.push(...novos);
  fila.sort((a, b) => new Date(a.quando) - new Date(b.quando));
  fs.writeFileSync(FILA, JSON.stringify(fila, null, 2) + '\n', 'utf8');
}
