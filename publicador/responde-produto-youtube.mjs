// responde-produto-youtube.mjs — responde na hora quem comenta a palavra do produto no YouTube. 25/12/2026.
//
// POR QUE EXISTE: o robô antigo (responde-rotina-youtube.mjs) só conhecia a palavra ROTINA e foi desligado em
// 04/12/2026 junto com o Rotina que Paga. Ninguém pôs outro no lugar, e os vídeos seguiram pedindo
// "comenta galáxia". Em 23/12 um pedido ficou 2 dias sem resposta.
//
// CUSTO: 1 leitura por rodada cobre o canal inteiro (1 unidade da cota diária de 10.000); cada resposta gasta 50.
// LOG PÚBLICO: o repositório é público. Nunca imprimir nome nem texto do comentário, só ids.
//
//   node publicador/responde-produto-youtube.mjs [--seco]
// --seco: não publica; mostra o que responderia nos últimos 30 dias, com texto aprovado ou não.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const API = 'https://www.googleapis.com/youtube/v3';
const CANAL = 'UC-A9lvzxX_0tjPkf39qYGCg';
const ESTADO = path.join(AQUI, 'produto-respondidos.json');
const JANELA_HORAS = 48;  // pedido mais velho que isso não é mais "na hora": fica pra resposta à mão
const MAX_POR_RODADA = 5; // trava contra enxurrada

const leJson = (f) => JSON.parse(fs.readFileSync(path.join(AQUI, f), 'utf8').replace(/^\uFEFF/, ''));

export const normaliza = (v) => String(v || '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase()
  .replace(/[^A-Z0-9]+/g, ' ').trim();

// Palavras que cercam um pedido sem mudar o sentido. O que sobra tem de ser EXATAMENTE o produto:
// "quero o projetor" passa; "que galáxia linda" e "o telescópio Hubble é antigo" não.
const ENFEITE = new Set(('EU QUERO QUER QUERIA GOSTARIA COMPRAR COMPRO COMPRA ONDE COMO CONSIGO ACHO ENCONTRO TEM MANDA MANDE ME '
  + 'ENVIA PASSA O A OS AS UM UMA ESSE ESSA ESTE ESTA DESSE DESSA DE DO DA LINK PRECO VALOR QUANTO CUSTA E QUAL POR PRA PARA MIM FAVOR '
  + 'PF PFV PLEASE AI AQUI OI OLA OPA BOA BOM DIA TARDE NOITE TAMBEM TB TBM SIM COMENTEI AMIGO').split(' '));

const limpa = (n) => n.split(' ').filter((p) => p && !ENFEITE.has(p)).join(' ');

/** Devolve a chave do produto pedido, ou null. produtoDoVideo só serve pra quem comenta "QUERO" e mais nada. */
export function produtoPedido(texto, produtos, produtoDoVideo = null) {
  const n = normaliza(texto);
  if (!n || n.split(' ').length > 12) return null;
  const resto = limpa(n);
  if (!resto) return /\bQUERO\b/.test(n) ? produtoDoVideo : null;
  for (const [chave, p] of Object.entries(produtos)) {
    if (p.palavras.some((w) => limpa(w) === resto)) return chave;
  }
  return null;
}

// Nome só quando é claramente nome de gente. "Opa, Gamerbr!" denuncia robô.
const NOMES = new Map(('Adriana Adriano Alan Alberto Alessandra Alessandro Alex Alexandre Alice Aline Amanda Ana Anderson André Andréa '
  + 'Andreia Antônio Ariane Arthur Artur Augusto Beatriz Benedito Bernardo Bianca Breno Bruna Bruno Caio Camila Carla Carlos Carolina '
  + 'Cássio Cecília Célia César Cíntia Clara Cláudia Cláudio Cleber Clóvis Cristiane Cristiano Cristina Daiane Daniel Daniela Daniele '
  + 'Danilo Davi David Débora Denise Diego Diogo Douglas Edson Eduarda Eduardo Elaine Eliane Elias Emerson Érica Erick Evandro Fábio '
  + 'Fabiana Fabiano Fabrício Felipe Fernanda Fernando Flávia Flávio Francisca Francisco Gabriel Gabriela Geraldo Gilberto Giovana '
  + 'Giovanni Guilherme Gustavo Heitor Helena Hélio Henrique Hugo Igor Isabel Isabela Ivan Jackson Jair Janaína Jaqueline Jefferson '
  + 'Jéssica João Joana Joaquim Jonas Jonatas Jorge José Josué Júlia Juliana Juliano Júlio Karina Kátia Kelly Laís Lara Larissa Laura '
  + 'Leandro Leonardo Letícia Lívia Lívio Lorena Lucas Lúcia Luciana Luciano Luís Luísa Luiz Luiza Luzia Marcela Marcelo Márcia Márcio '
  + 'Marcos Marcus Maria Mariana Marina Mário Marta Mateus Matheus Maurício Mauro Mayara Michele Miguel Milena Mônica Murilo Natália '
  + 'Nathalia Nelson Nicolas Olívia Osvaldo Otávio Pablo Patrícia Paula Paulo Pedro Priscila Rafael Rafaela Raimundo Raquel Raul Rebeca '
  + 'Regina Reginaldo Renan Renata Renato Ricardo Rita Roberta Roberto Robson Rodrigo Rogério Ronaldo Rosana Rosângela Rubens Samuel '
  + 'Sandra Sandro Sara Sebastião Sérgio Silvana Sílvia Simone Sônia Tatiana Tatiane Tereza Thaís Thiago Tiago Valéria Vanessa Vera '
  + 'Verônica Vicente Victor Vinícius Vitor Vitória Viviane Wagner Walter Wanderson Wellington Wesley William Willian Yasmin Yuri')
  .split(' ').map((x) => [normaliza(x), x]));

export function saudacao(autor) {
  const cru = String(autor || '').replace(/^@/, '').replace(/([a-zà-ÿ])([A-ZÀ-Þ])/g, '$1 $2');
  const nome = NOMES.get(normaliza(cru.split(/[^A-Za-zÀ-ÿ]+/)[0]));
  return nome ? `Opa, ${nome}!` : 'Opa!';
}

/** Produto anunciado no vídeo, lido do nosso comentário automático (links?o=yt-<produto>). */
export function produtoDoVideo(mapa, id, produtos) {
  const v = mapa[id];
  const m = String(typeof v === 'string' ? v : v?.texto || '').match(/links\?o=yt-([a-z0-9]+)/);
  return m && produtos[m[1]] ? m[1] : null;
}

/** Decide quem responder. Não fala com a rede, pra dar pra testar. */
export function escolhe({ threads, cfg, mapa = {}, respondidos = [], agora = Date.now(), seco = false }) {
  const feitos = new Set(respondidos.map((x) => x.id_comentario));
  const desde = seco ? agora - 30 * 864e5
    : cfg.ligado_desde ? Math.max(Date.parse(cfg.ligado_desde), agora - JANELA_HORAS * 36e5) : Infinity;
  const vistos = new Set();
  const out = [];
  // do mais antigo pro mais novo: quem pediu primeiro recebe primeiro
  for (const t of [...threads].reverse()) {
    const top = t.snippet?.topLevelComment;
    const s = top?.snippet;
    if (!s || s.authorChannelId?.value === CANAL) continue;
    const produto = produtoPedido(s.textOriginal || s.textDisplay, cfg.produtos, produtoDoVideo(mapa, t.snippet.videoId, cfg.produtos));
    if (!produto) continue;
    const p = cfg.produtos[produto];
    const pessoa = `${t.snippet.videoId}|${s.authorChannelId?.value || top.id}|${produto}`;
    const jaRespondido = feitos.has(top.id) || (t.replies?.comments || []).some((c) => c.snippet?.authorChannelId?.value === CANAL);
    const repetido = vistos.has(pessoa);
    vistos.add(pessoa);
    if (repetido) continue; // a mesma pessoa pedindo de novo no mesmo vídeo
    if (!(Date.parse(s.publishedAt) >= desde)) continue;
    if (!seco && (jaRespondido || !p.aprovado_em)) continue;
    out.push({ id: top.id, video: t.snippet.videoId, produto, quando: s.publishedAt, jaRespondido,
      respostas: t.snippet.totalReplyCount || 0, texto: p.texto.replace('{oi}', saudacao(s.authorDisplayName)) });
  }
  return out;
}

async function chama(url, opts) {
  const r = await fetch(url, { ...opts, signal: AbortSignal.timeout(20_000) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(j.error?.message || j.error_description || `HTTP ${r.status}`);
  return j;
}

async function principal() {
  const seco = process.argv.includes('--seco');
  const cfg = leJson('produtos-youtube.json');
  if (!seco && !cfg.ligado_desde) { console.log('robô ainda desligado (ligado_desde vazio)'); return; }
  const respondidos = fs.existsSync(ESTADO) ? JSON.parse(fs.readFileSync(ESTADO, 'utf8')) : [];

  const { YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN } = process.env;
  if (!YT_CLIENT_ID || !YT_CLIENT_SECRET || !YT_REFRESH_TOKEN) throw new Error('faltam os segredos YT_*');
  const { access_token } = await chama('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({ client_id: YT_CLIENT_ID, client_secret: YT_CLIENT_SECRET, refresh_token: YT_REFRESH_TOKEN, grant_type: 'refresh_token' }),
  });
  const headers = { authorization: `Bearer ${access_token}`, 'content-type': 'application/json' };
  const le = (rota, q) => chama(`${API}/${rota}?${new URLSearchParams(q)}`, { headers });

  // Os 100 comentários mais novos do canal todo; a rodada seca olha mais fundo.
  const threads = [];
  let pageToken;
  for (let i = 0; i < (seco ? 5 : 1); i++) {
    const j = await le('commentThreads', { part: 'snippet,replies', allThreadsRelatedToChannelId: CANAL, order: 'time',
      maxResults: 100, textFormat: 'plainText', ...(pageToken ? { pageToken } : {}) });
    threads.push(...(j.items || []));
    pageToken = j.nextPageToken;
    if (!pageToken) break;
  }

  const lista = escolhe({ threads, cfg, mapa: leJson('comentarios-yt.json'), respondidos, seco });
  console.log(`comentários lidos: ${threads.length}; pedidos de produto: ${lista.length}`);
  if (seco) {
    for (const x of lista) console.log(`[seco] ${x.quando} ${x.video} ${x.id} ${x.produto} ${x.jaRespondido ? 'já respondido' : 'SEM RESPOSTA'}`);
    return;
  }

  let falhas = 0;
  for (const x of lista.slice(0, MAX_POR_RODADA)) {
    try {
      // A lista traz só algumas respostas de cada conversa: conferir todas antes de escrever.
      if (x.respostas) {
        const r = await le('comments', { part: 'snippet', parentId: x.id, maxResults: 100 });
        if ((r.items || []).some((c) => c.snippet?.authorChannelId?.value === CANAL)) continue;
      }
      const r = await chama(`${API}/comments?part=snippet`, { method: 'POST', headers,
        body: JSON.stringify({ snippet: { parentId: x.id, textOriginal: x.texto } }) });
      // A leitura do YouTube demora a mostrar a resposta nova; sem este registro a próxima rodada repetiria.
      respondidos.push({ id_comentario: x.id, video: x.video, produto: x.produto, pedido_em: x.quando,
        respondido_em: new Date().toISOString(), id_resposta: r.id });
      fs.writeFileSync(ESTADO, JSON.stringify(respondidos, null, 2) + '\n');
      console.log(`respondido ${x.id} (${x.produto}) -> ${r.id}`);
    } catch (e) {
      falhas++;
      console.log(`falhou ${x.id}: ${e.message}`);
    }
  }
  if (falhas) process.exitCode = 1; // vermelho no GitHub: o Marcelo recebe o e-mail de erro
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  principal().catch((e) => { console.error('ERRO responde-produto-youtube: ' + e.message); process.exitCode = 1; });
}
