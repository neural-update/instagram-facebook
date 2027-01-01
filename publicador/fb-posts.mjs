// Posts de FOTO e TEXTO na Página do Facebook (monetização paga também por foto e texto, não só Reels). Padrão de 20/11/2026.
// Fila: publicador/fb-posts/fila.json  [{ slug, quando (ISO Z), tipo: 'foto'|'texto', texto, imagem? (caminho no repo) }]
// Cada post é AGENDADO no próprio Facebook (published=false + scheduled_publish_time), então o robô não fica esperando.
// Se o horário já está perto (<12 min) ou passou há até 2 h, publica na hora. Passou de 2 h: PERDIDO (não publica atrasado).
// Recibos em publicador/fb-posts/recibos.json; rodar de novo nunca duplica.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const API = 'https://graph.facebook.com/v21.0', PAGE = '962589380261249';
const DIR = 'publicador/fb-posts', FILA = DIR + '/fila.json', REC = DIR + '/recibos.json';
const RAW = 'https://raw.githubusercontent.com/' + (process.env.GITHUB_REPOSITORY || 'neural-update/instagram-facebook') + '/main/';
const fila = JSON.parse(fs.readFileSync(FILA, 'utf8'));
const rec = fs.existsSync(REC) ? JSON.parse(fs.readFileSync(REC, 'utf8')) : {};
const SECO = process.argv.includes('--seco');

function persist(msg) {
  if (SECO) return;
  fs.writeFileSync(REC, JSON.stringify(rec, null, 2) + '\n');
  execFileSync('git', ['add', REC]);
  try { execFileSync('git', ['commit', '-q', '-m', 'fb-posts: ' + msg]); } catch { return; }
  for (let i = 0; i < 5; i++) { try { execFileSync('git', ['pull', '-q', '--rebase', 'origin', 'main']); execFileSync('git', ['push', '-q', 'origin', 'HEAD:main']); return; } catch { execFileSync('sleep', ['3']); } }
  console.log('AVISO: recibo não subiu');
}
async function get(path, fields, tk) { const u = new URL(API + '/' + path); u.searchParams.set('fields', fields); u.searchParams.set('access_token', tk); const d = await (await fetch(u)).json(); if (d.error) throw Error(d.error.message); return d; }
async function post(path, data, tk) { const d = await (await fetch(API + '/' + path, { method: 'POST', body: new URLSearchParams({ ...data, access_token: tk }) })).json(); if (d.error) throw Error(d.error.message); return d; }

// validação antes de qualquer chamada: erro de digitação na fila não pode virar post quebrado
const erros = [];
const slugs = new Set();
for (const p of fila) {
  if (!p.slug || slugs.has(p.slug)) erros.push('slug vazio/duplicado: ' + p.slug); slugs.add(p.slug);
  if (isNaN(Date.parse(p.quando)) || !p.quando.endsWith('Z')) erros.push(p.slug + ': quando inválido (ISO com Z)');
  if (!['foto', 'texto', 'story'].includes(p.tipo)) erros.push(p.slug + ': tipo deve ser foto, texto ou story');
  if (p.tipo !== 'story' && (!p.texto || p.texto.length < 40)) erros.push(p.slug + ': texto curto demais');
  // 29/12/2026 (Marcelo): lançamento de vídeo longo pode levar o link do YouTube; o id vai no campo `video`.
  // 16/12/2026 (Marcelo): no Face o link de produto vai clicável no texto. Só post `publi` e só a página /links do site.
  const links = (p.texto || '').match(/https?:\/\/\S+/g) || [];
  const linkOk = l => (p.publi && l.startsWith('https://neural-update.com.br/links?o=fb-')) || (p.video && l === 'https://youtu.be/' + p.video);
  if (links.length && !links.every(linkOk)) erros.push(p.slug + ': link no texto só neural-update.com.br/links?o=fb-<produto> em post publi, ou o youtu.be do campo video');
  if (p.publi && !/#publi\b/.test(p.texto)) erros.push(p.slug + ': post publi sem #publi');
  if (p.tipo !== 'texto' && (!p.imagem || !fs.existsSync(p.imagem))) erros.push(p.slug + ': imagem não existe no repo: ' + p.imagem);
}
const horas = fila.filter(p => p.tipo !== 'story').map(p => p.quando).sort();
for (let i = 1; i < horas.length; i++) if (Date.parse(horas[i]) - Date.parse(horas[i - 1]) < 30 * 60e3) erros.push('dois posts a menos de 30 min: ' + horas[i - 1] + ' e ' + horas[i]);
if (erros.length) { console.log('FILA COM ERRO:\n' + erros.join('\n')); process.exit(1); }
console.log('fila ok:', fila.length, 'posts');
if (SECO) { for (const p of fila) console.log(p.quando, p.tipo, p.slug, rec[p.slug]?.state || 'novo'); process.exit(0); }

const tk = (await get(PAGE, 'access_token', process.env.IG_TOKEN)).access_token;
if (!tk) throw Error('PAGE_TOKEN_MISSING');
const resumo = {};
let mudou = false;
for (const p of fila.sort((a, b) => a.quando.localeCompare(b.quando))) {
  const r0 = rec[p.slug];
  // 01/01/2027: troca o TEXTO de um post já agendado no Facebook (ex.: link do vídeo mudou). Só com `reeditar` (um carimbo novo) no item;
  // mexe no mesmo post, não cria outro, e relê texto e horário. Falhou ou não bateu: fica registrado e tenta 1 vez mais na rodada seguinte.
  if (p.reeditar && r0?.state === 'AGENDADO' && r0.reeditado !== p.reeditar && Date.parse(p.quando) > Date.now() && !(r0.reedicao?.carimbo === p.reeditar && r0.reedicao.tentativas >= 2)) {
    mudou = true;
    const e = r0.reedicao = { carimbo: p.reeditar, tentativas: (r0.reedicao?.carimbo === p.reeditar ? r0.reedicao.tentativas : 0) + 1 };
    try {
      const postId = String(r0.id).includes('_') ? r0.id : PAGE + '_' + r0.id;
      await post(postId, { message: p.texto }, tk);
      const l = await get(postId, 'message,is_published,scheduled_publish_time', tk);
      e.lido = { texto: l.message, publicado: l.is_published, quando: l.scheduled_publish_time ? new Date(l.scheduled_publish_time * 1000).toISOString() : null };
      if (l.message !== p.texto || l.is_published !== false || Date.parse(e.lido.quando) !== Date.parse(p.quando)) throw Error('releitura não bateu');
      r0.reeditado = p.reeditar;
    } catch (x) { e.erro = x.message; }
    persist(p.slug + (r0.reeditado === p.reeditar ? ' texto trocado' : ' troca FALHOU')); console.log('REEDICAO', p.slug, e.erro || 'ok');
  }
  if (r0 && ['AGENDADO', 'PUBLICADO', 'PERDIDO'].includes(r0.state)) { resumo[p.slug] = r0.state; continue; }
  if (r0 && r0.state === 'FALHOU' && r0.tentativas >= 2) { resumo[p.slug] = 'FALHOU'; continue; }
  const slot = Date.parse(p.quando), agora = Date.now();
  // Story (21/11/2026): o Facebook não agenda Story pela API; o robô roda de hora em hora e publica quando o horário chega.
  if (p.tipo === 'story' && slot - agora > 5 * 60e3) { resumo[p.slug] = 'AGUARDANDO'; continue; }
  const r = rec[p.slug] = r0 || { quando: p.quando, tipo: p.tipo };
  mudou = true;
  if (agora - slot > (p.tipo === 'story' ? 3 : 2) * 3600e3) { r.state = 'PERDIDO'; persist(p.slug + ' perdido'); resumo[p.slug] = 'PERDIDO'; continue; }
  const agendar = slot - agora > 12 * 60e3;
  const quando = agendar ? { published: 'false', scheduled_publish_time: String(Math.floor(slot / 1000)) } : {};
  try {
    r.tentativas = (r.tentativas || 0) + 1;
    let d;
    if (p.tipo === 'story') {
      const foto = await post(PAGE + '/photos', { url: RAW + p.imagem, published: 'false' }, tk);
      d = await post(PAGE + '/photo_stories', { photo_id: foto.id }, tk);
      r.id = d.post_id || d.id; r.state = 'PUBLICADO'; delete r.error;
      persist(p.slug + ' story'); resumo[p.slug] = r.state; console.log('STORY', p.slug, r.id); continue;
    }
    if (p.tipo === 'foto') d = await post(PAGE + '/photos', { url: RAW + p.imagem, message: p.texto, ...quando }, tk);
    else d = await post(PAGE + '/feed', { message: p.texto, ...quando }, tk);
    r.id = d.post_id || d.id; r.foto_id = p.tipo === 'foto' ? d.id : undefined;
    try { r.readback = p.tipo === 'foto' ? await get(d.id, 'created_time,link', tk) : await get(r.id, 'is_published,scheduled_publish_time,permalink_url,created_time', tk); } catch (e) { r.readback = { erro: e.message }; }
    r.state = agendar ? 'AGENDADO' : 'PUBLICADO'; delete r.error;
  } catch (e) { r.state = 'FALHOU'; r.error = e.message; }
  persist(p.slug + ' ' + r.state); resumo[p.slug] = r.state;
  console.log(r.state, p.quando, p.tipo, p.slug, r.error || r.id);
}
// Conferência: o que a Página tem agendado e o que saiu nas últimas horas (prova de que foto agendada não saiu antes da hora).
if (mudou) try {   // só quando algo mudou nesta rodada (o cron é de hora em hora)
  const ag = await get(PAGE + '/scheduled_posts', 'id,message,scheduled_publish_time', tk);
  const pub = await get(PAGE + '/posts', 'id,created_time,message', tk);
  const corta = x => ({ id: x.id, quando: x.scheduled_publish_time ? new Date(x.scheduled_publish_time * 1000).toISOString() : x.created_time, inicio: (x.message || '').slice(0, 50) });
  fs.writeFileSync(DIR + '/conferencia.json', JSON.stringify({ em: new Date().toISOString(), agendados: (ag.data || []).map(corta), ultimos_publicados: (pub.data || []).slice(0, 12).map(corta) }, null, 2) + '\n');
  execFileSync('git', ['add', DIR + '/conferencia.json']); persist('conferencia');
} catch (e) { console.log('conferencia falhou:', e.message); }
console.log('FIM', JSON.stringify(resumo));
