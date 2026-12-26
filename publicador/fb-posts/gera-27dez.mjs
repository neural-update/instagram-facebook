// Posts de foto e texto de 27/12/2026, espelhados em carrossel no Insta.
// Rodar: node publicador/fb-posts/gera-27dez.mjs [arquivo de saída]  (sem arquivo: acrescenta à fila.json)
// Fotos: images-api.nasa.gov (GSFC e001880, e001996, e001542, e001553, e001953, iss036e035663, PIA22508, 0203049, PIA13316,
// PIA11828, PIA19964, PIA20362, PIA21590, PIA19952), nenhuma com pessoas.
// Fontes: legendas da NASA dessas fotos; svs.gsfc.nasa.gov/11095 (31/08/2012); nasa.gov (New Horizons Finds Blue Skies).
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const H = { '07': 'T10:00:00Z', '11': 'T14:00:00Z', '1530': 'T18:30:00Z', '1930': 'T22:30:00Z' };
const add = (dia, hora, slug, texto, imagem) =>
  P.push({ slug: `${dia}dez-${slug}`, quando: `2026-12-${dia}${H[hora]}`, tipo: 'foto', texto: texto.trim(), imagem: IMG + imagem });

add(27, '07', 'a-ilha-que-faz-redemoinho-nas-nuvens', `
Uma ilha sozinha no mar fez essa fila de redemoinhos. E eles são feitos de nuvem.

É a ilha Alejandro Selkirk, do Chile, no Oceano Pacífico. O vento vem empurrando um tapete de nuvens e bate na montanha dela, de uns 1.600 metros. Aí o ar desvia pelos dois lados e começa a rodar.

De um lado, ele gira pra direita. Do outro, gira pra esquerda. Por isso, os redemoinhos saem trocados, um pra cada lado, e a fila segue por centenas de quilômetros. A água de um rio faz igual quando passa por uma pedra.

O nome da ilha também tem história. Alexander Selkirk foi um marinheiro que viveu mais de quatro anos sozinho numa ilha vizinha. A aventura dele ajudou a inspirar o livro Robinson Crusoé. 🏝️

📷 NASA (satélite Landsat 7, 15 de setembro de 1999)
`, 'ilha-redemoinhos.jpg');

add(27, '11', 'plutao-tem-ceu-azul', `
Plutão tem uma faixa azul em volta dele. E o que pinta esse azul é um tipo de fuligem.

A luz do Sol quebra os gases do ar de Plutão, o nitrogênio e o metano. Os pedaços se juntam e viram grãozinhos minúsculos, parecidos com fuligem. É uma névoa que passa de 200 km de altura.

O curioso é que esses grãos devem ser cinza ou vermelhos. Eles só parecem azuis porque espalham a parte azul da luz do Sol. Aqui na Terra, o ar também espalha mais o azul, e por isso o nosso céu tem essa cor.

Depois, os grãos vão caindo bem devagar até o chão. A sonda New Horizons, da NASA, viu essa névoa em 14 de julho de 2015, quando já tinha passado por Plutão e olhou pra trás. O Sol estava do outro lado e acendeu tudo. 💙

📷 NASA/JHUAPL/SwRI (sonda New Horizons, julho de 2015)
`, 'plutao-anel-azul.jpg');

add(27, '1530', 'o-sol-jogou-um-pedaco-dele-no-espaco', `
O Sol esticou esse braço de fogo. E, no mesmo dia, jogou ele no espaço.

Foi em 31 de agosto de 2012. Esse arco é gás do próprio Sol, preso pelo magnetismo dele. Ele fica pendurado lá em cima até que uma hora arrebenta. Quando soltou, saiu a mais de 1.400 km por segundo.

Perto disso, a Terra é uma bolinha. Dá pra enfileirar vários planetas iguais ao nosso ao longo do arco, e ainda sobra espaço.

A nuvem de gás passou de raspão pela Terra. Três dias depois, na noite de 3 de setembro, o céu do extremo norte se encheu de auroras. Uma explosão no Sol virou luz colorida aqui. ☀️

📷 NASA/SDO/AIA/Goddard Space Flight Center (cores artificiais: essa luz o olho não vê)
`, 'sol-arco-2012.jpg');

add(27, '1930', 'as-galaxias-que-parecem-dois-ratinhos', `
Essas duas galáxias ganharam o apelido de Ratinhos. O motivo é o rabo comprido de cada uma.

Elas ficam a 300 milhões de anos-luz daqui e já passaram uma pela outra. A gravidade puxou estrelas e gás pra fora e esticou essas caudas.

Só que as estrelas quase nunca batem. O espaço entre uma e outra é grande demais, então uma galáxia atravessa a outra. Quem se aperta é o gás, e dele nasce um monte de estrelas novas.

No fim, as duas vão virar uma galáxia só. A nossa, a Via Láctea, pode passar por isso com a vizinha Andrômeda daqui a bilhões de anos. Que apelido você daria pra essa mistura? 🐭

📷 NASA, H. Ford (JHU), G. Illingworth (UCSC/LO), M. Clampin e G. Hartig (STScI), ACS Science Team e ESA (telescópio Hubble, 7 de abril de 2002)
`, 'galaxias-ratinhos.jpg');

const saida = process.argv[2];
const F = 'publicador/fb-posts/fila.json';
const fila = saida ? [] : JSON.parse(fs.readFileSync(F, 'utf8'));
const ja = new Set(fila.map(p => p.slug));
const novos = P.filter(p => !ja.has(p.slug));
fs.writeFileSync(saida || F, JSON.stringify([...fila, ...novos], null, 2) + '\n');
console.log('novos:', novos.length, '· total:', fila.length + novos.length);
