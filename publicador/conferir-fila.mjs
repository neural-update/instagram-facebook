// conferir-fila.mjs — o segundo olho. Falha (e dispara email do GitHub) se
// algum post venceu e não saiu, ou se a fila está acabando.
//
// Existe porque em 10/ago/2026 dois posts ficaram pra trás e ninguém soube por
// dez horas. Fila cheia não é a mesma coisa que post publicado.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// ⚠️ 01/01/2027 (Marcelo): um e-mail por falha, não o mesmo por 48h. Cada rodada só grita a falha que
// apareceu DEPOIS da conferência anterior (ULTIMA_CONFERENCIA, lida do próprio histórico do GitHub em
// ultima-conferencia.mjs). Sem essa data vale a janela de 48h: na dúvida, avisa.
// Fila acabando grita uma vez por dia. Post vencido que não saiu continua gritando sempre: ainda dá pra salvar.

const H = 3600e3;
const JANELA_H = 48;
const MARGEM_MS = 10 * 60e3;   // falha gravada enquanto a conferência anterior rodava
const ms = d => new Date(d).getTime();
const diaBRT = t => new Date(t - 3 * H).toISOString().slice(0, 10);

// ⚠️ 30/09/2026 — O BURACO DOS STORIES: a conta da fila inteira escondia que os Stories tinham acabado.
// Cada tipo precisa da SUA própria cobertura.
const TIPOS = { fila: 'Fila', reels: 'Reels', story: 'Stories' };
function cobertura(fila, tipo, t) {
  const f = fila.filter(i => ['agendado', 'publicado'].includes(i.status) && ms(i.quando) >= t
    && (tipo === 'fila' || i.tipo === tipo));
  const ultimo = f.reduce((m, i) => Math.max(m, ms(i.quando)), 0);
  return { n: f.length, ate: ultimo ? new Date(ultimo).toISOString().slice(0, 10) : '(nenhum)', dias: ultimo ? Math.ceil((ultimo - t) / (24 * H)) : 0 };
}

export function avaliaFila(fila, { agora = Date.now(), ultima = null } = {}) {
  const alarmes = [], info = [];
  const desde = Number.isFinite(ultima) && ultima !== null && ultima < agora
    ? Math.max(ultima - MARGEM_MS, agora - JANELA_H * H) : agora - JANELA_H * H;

  for (const i of fila.filter(i => i.status === 'agendado' && ms(i.quando) < agora - H)) {
    alarmes.push(`venceu há mais de 1h e NÃO saiu: ${i.quando} — ${i.slug || '?'}${i.erro_tentativa ? ` — ${i.erro_tentativa}` : ''}`);
  }
  for (const i of fila.filter(i => i.status === 'falhou' || i.status === 'perdido')) {
    const quando = ms(i.falhou_em || i.quando);
    const linha = `${i.quando} — ${i.slug || '?'} — ${i.erro || i.status}`;
    if (quando >= desde) alarmes.push(`falhou: ${linha}`);
    else if (quando >= agora - JANELA_H * H) info.push(`já avisado: ${linha}`);
  }
  for (const [tipo, nome] of Object.entries(TIPOS)) {
    const c = cobertura(fila, tipo, agora);
    info.push(`${nome}: ${c.n} pela frente, até ${c.ate} (${c.dias} dia(s))`);
    if (c.dias > 1) continue;
    const jaHoje = ultima !== null && ultima < agora && diaBRT(ultima) === diaBRT(agora) && cobertura(fila, tipo, ultima).dias <= 1;
    (jaHoje ? info : alarmes).push(`${nome.toUpperCase()} ACABANDO: produzir e agendar o próximo lote hoje${jaHoje ? ' (já avisado hoje)' : ''}.`);
  }
  return { alarmes, info };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const fila = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'fila.json'), 'utf8'));
  const t = Date.parse(process.env.ULTIMA_CONFERENCIA || '');
  console.log(Number.isFinite(t) ? `conferência anterior: ${new Date(t).toISOString()}` : 'sem conferência anterior: vale a janela de 48h');
  const { alarmes, info } = avaliaFila(fila, { ultima: Number.isFinite(t) ? t : null });
  for (const l of info) console.log(l);
  for (const l of alarmes) console.error(`⚠️ ${l}`);
  if (!alarmes.length) console.log('nada novo para avisar');
  process.exit(alarmes.length ? 1 : 0);
}
