// Posts de foto e texto de 28/12/2026, espelhados em carrossel no Insta.
// Rodar: node publicador/fb-posts/gera-28dez.mjs [arquivo de saída]  (sem arquivo: acrescenta à fila.json)
// Fotos: images-api.nasa.gov (iss043e184521, iss012e06456, iss074e0319935, PIA14894, PIA15674, PIA14714, PIA14323, GSFC e000383, e000382, e000409), sem pessoas.
// Fontes: legendas da NASA; earthobservatory 84853 e 144976 (salar); science.nasa.gov/mission/dawn/science/vesta (6% dos meteoritos, montanha de 12 a 16 milhas).
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const H = { '07': 'T10:00:00Z', '11': 'T14:00:00Z', '1530': 'T18:30:00Z', '1930': 'T22:30:00Z' };
const add = (dia, hora, slug, texto, imagem) =>
  P.push({ slug: `${dia}dez-${slug}`, quando: `2026-12-${dia}${H[hora]}`, tipo: 'foto', texto: texto.trim(), imagem: IMG + imagem });

add(28, '07', 'o-maior-deserto-de-sal-do-mundo', `
Essa mancha branca não é neve nem nuvem. É sal, no maior deserto de sal do mundo.

É o Salar de Uyuni, na Bolívia, a uns 3.600 metros de altura. Ele tem mais de 10 mil km², quase metade do estado de Sergipe. Num passado distante, ali havia um lago. A água secou e o sal ficou.

Do lado do sal tem até um vulcão, o Tunupa. Em muitos pontos, a crosta de sal passa de 10 metros de espessura. Quando chove, uma camada fina de água cobre tudo e o chão vira um espelho do céu.

O chão é tão plano que ajuda até satélite. Os cientistas usam o salar pra conferir se os sensores lá de cima estão medindo a altura direito. E ainda tem lítio ali embaixo, o metal das baterias de celular. Você andaria nesse chão? 🧂

📷 NASA (foto da Estação Espacial Internacional, 10 de maio de 2015)
`, 'salar-uyuni.jpg');

add(28, '11', 'o-redemoinho-de-marte', `
Isso em Marte não é uma cobra. É um redemoinho de poeira quase da altura do maior prédio do mundo.

Ele tinha uns 800 metros de altura e só 30 de largura. O vento entortou a coluna no meio do caminho, e ela ficou com esse corpo de serpente. A mancha escura no chão é a sombra dela.

O redemoinho nasce quando o Sol esquenta o chão. O ar quente sobe rápido, começa a girar e carrega a poeira junto. É igual ao que aparece em terreno seco aqui no Brasil, só que gigante.

E esse vento já ajudou dois robôs da NASA. Os redemoinhos limparam a poeira dos painéis solares do Spirit e do Opportunity, e eles voltaram a ter mais energia pra trabalhar. 🌪️

📷 NASA/JPL-Caltech/University of Arizona (sonda MRO, 16 de fevereiro de 2012)
`, 'marte-serpente.jpg');

add(28, '1530', 'pedacos-desse-asteroide-caem-na-terra', `
Pedaços desse asteroide já caíram na Terra. E tem gente que guarda um deles em casa.

Ele se chama Vesta e tem uns 500 km de largura. Fica no cinturão de asteroides, entre Marte e Júpiter. A sonda Dawn, da NASA, passou mais de um ano em volta dele, entre 2011 e 2012, e fotografou tudo de perto.

Uma pancada gigante abriu um buraco no sul de Vesta. Isso foi há cerca de 1 bilhão de anos. A cratera tem 500 km, quase a largura do asteroide inteiro, e no meio dela sobrou uma montanha com mais que o dobro da altura do Everest.

A batida jogou muita pedra no espaço, e parte dela veio parar aqui. De cada 100 meteoritos que a gente vê cair, uns 6 são de Vesta. Você teria coragem de segurar um pedaço de asteroide na mão? ☄️

📷 NASA/JPL-Caltech/UCLA/MPS/DLR/IDA (sonda Dawn, 24 de julho de 2011)
`, 'vesta-dawn.jpg');

add(28, '1930', 'a-estrela-que-soprou-uma-bolha', `
Essa bolha é de verdade e está no espaço. Quem soprou foi uma estrela.

É a Nebulosa da Bolha, a 7.100 anos-luz daqui. A estrela é aquele ponto brilhante, um pouco fora do centro. Ela tem umas 45 vezes a massa do Sol e solta um vento de gás a mais de 6 milhões de km por hora.

Esse vento empurra o gás frio que está em volta. É como um trator limpando neve: o gás vai se juntando na frente e forma a casca da bolha. De ponta a ponta, ela tem 7 anos-luz. É mais que a distância daqui até a estrela mais perto do Sol.

Uma estrela assim vive pouco. Daqui a 10 ou 20 milhões de anos, essa deve explodir. Até lá, a bolha continua crescendo. Você já tinha visto uma bolha desse tamanho? 🫧

📷 NASA, ESA e Hubble Heritage Team (STScI/AURA) (telescópio Hubble, fevereiro de 2016)
`, 'nebulosa-bolha.jpg');

const saida = process.argv[2];
const F = 'publicador/fb-posts/fila.json';
const fila = saida ? [] : JSON.parse(fs.readFileSync(F, 'utf8'));
const ja = new Set(fila.map(p => p.slug));
const novos = P.filter(p => !ja.has(p.slug));
fs.writeFileSync(saida || F, JSON.stringify([...fila, ...novos], null, 2) + '\n');
console.log('novos:', novos.length, '· total:', fila.length + novos.length);
