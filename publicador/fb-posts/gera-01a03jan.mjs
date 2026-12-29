// Posts de foto e texto de sex 01/01 a dom 03/01/2027, espelhados em carrossel no Insta.
// Rodar: node publicador/fb-posts/gera-01a03jan.mjs [arquivo de saída]  (sem arquivo: acrescenta à fila.json)
// Vencedores do canal que serviram de modelo: mundos anões (Éris 8.005 views, Makemake 5.512), lua esponja (7.244), Bennu (5.177), céu com data (Leônidas 10.217).
// Fotos: images-api.nasa.gov, nenhuma com pessoas. Produto: foto da loja (stories-produtos/src).
// Céu calculado com astronomy-engine (São Paulo): Lua nasce 1h45 e Vênus 2h22 de dom 03/01, a 9° um do outro às 4h; Saturno se põe 23h51 de sáb;
// Júpiter nasce 21h34 e Marte 22h25. Inclinação dos anéis de Saturno: 6,4°. Periélio 03/01 02h33 UTC = 02/01 23h33 em Brasília, 147,1 milhões de km.
// Verão 2026/27 no hemisfério sul: 88,98 dias; inverno de 2027: 93,66 dias.
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const H = { '07': 'T10:00:00Z', '11': 'T14:00:00Z', '1530': 'T18:30:00Z', '1930': 'T22:30:00Z' };
const add = (dia, hora, slug, texto, imagem, extra = {}) =>
  P.push({ slug: `${dia}jan-${slug}`, quando: `2027-01-${dia}${H[hora]}`, tipo: 'foto', texto: texto.trim(), imagem: IMG + imagem, ...extra });
const AFIL = 'Link de afiliado: posso receber comissão, sem custo extra pra você. Preço e frete aparecem na loja.';
const link = p => `👉 https://neural-update.com.br/links?o=fb-${p}`;

add('01', '07', 'o-mundo-achado-no-ano-novo', `
Num 1º de janeiro, um padre achou um mundo novo no céu. E quase perdeu ele de vista.

Foi em 1801, na Itália. Giuseppe Piazzi viu um pontinho que mudava de lugar entre as estrelas. Semanas depois, o ponto sumiu perto do Sol. Só foi achado de novo em 31 de dezembro, graças às contas do matemático Gauss.

O mundo ganhou o nome de Ceres, a deusa romana da colheita. Já foi chamado de planeta e de asteroide. Desde 2006, é planeta-anão, da mesma turma de Plutão. Tem uns 940 km de largura e fica entre Marte e Júpiter.

E lá tem uma montanha sozinha, de 4 km de altura. Os cientistas acham que é um vulcão de gelo: em vez de lava, subiu uma lama salgada e gelada. O padre só viu um pontinho. Em 2015, uma nave chegou lá e viu tudo isso. ✨

📷 NASA/JPL-Caltech/UCLA/MPS/DLR/IDA (Ceres, sonda Dawn, maio de 2015)
`, 'ceres-dawn-2015.jpg');

add('01', '11', 'o-degrau-no-fundo-do-mar', `
Esse mar tem um degrau de 2 km de fundura. Ele fica nas Bahamas e dá pra ver do espaço.

A parte clara é um banco de areia debaixo d'água. Em alguns pontos, ele é raso como uma piscina, com uns 2 metros. A parte azul-escura é a Língua do Oceano, um vale que desce até uns 2 mil metros.

De perto, o fundo do mar parece um deserto. A areia branca forma dunas debaixo d'água, desenhadas pela correnteza. A areia vem principalmente de pedacinhos de coral.

E tudo isso já foi terra firme. Na era do gelo, o mar era mais baixo e esse banco ficava no seco. Depois o gelo derreteu, e a água cobriu quase tudo. O que sobrou de fora são as ilhas. Você mergulharia na beira desse degrau? 🌊

📷 NASA (foto da Estação Espacial Internacional, agosto de 2013)
`, 'bahamas-degrau.jpg');

add('01', '1530', 'a-nuvem-colorida-de-marte', `
O Sol já se pôs em Marte, e essa nuvem continua acesa. Ela parece uma pena colorida.

Quem viu foi o robô Curiosity, da NASA, em 27 de janeiro de 2023. A nuvem está tão alta que o Sol ainda bate nela depois de sumir pra quem está no chão. Por isso ela brilha no céu escuro.

E ela não deve ser de água, como a maioria das nuvens de lá. Acima de 60 km de altura, o frio é tanto que o próprio ar de Marte congela. Ele é quase todo gás carbônico, e congelado vira gelo seco.

As cores aparecem quando os grãos de gelo têm quase o mesmo tamanho. O robô já tinha visto nuvens assim em 2021. Aqui na Terra também tem nuvem colorida. Você já viu uma? 🌈

📷 NASA/JPL-Caltech/MSSS (robô Curiosity, 27 de janeiro de 2023, brilho realçado)
`, 'marte-nuvem-pena.jpg');

add('01', '1930', 'a-explosao-que-ninguem-viu', `
Essa estrela explodiu, e parece que ninguém na Terra notou. A luz passou por aqui há uns 340 anos.

É a Cassiopeia A, a 11 mil anos-luz daqui. O clarão chegou por volta de 1680, quando já existia telescópio. Mesmo assim, não há nenhum relato confirmado. A poeira do espaço deve ter escondido o brilho.

De perto, dá pra ver os pedaços da estrela voando. Cada nó desses é uma nuvem de gás bem maior que o Sistema Solar. Eles viajam a milhares de quilômetros por segundo.

E essa explosão espalhou o que a gente respira. Só de oxigênio, saiu o equivalente a 1 milhão de Terras. O oxigênio do seu pulmão nasceu em estrelas assim, antes de o Sol existir. Respira fundo: tem estrela aí dentro. 💨

📷 NASA/JPL-Caltech/STScI/CXC/SAO (telescópios Spitzer, Hubble e Chandra, cores artificiais)
`, 'cassiopeia-a.jpg');

add('02', '07', 'a-nave-que-trouxe-um-cometa', `
Num 2 de janeiro, uma nave passou bem perto desse cometa. E trouxe um pedacinho dele pra casa.

Foi em 2004. A sonda Stardust, da NASA, chegou a 237 km do cometa Wild 2, que tem uns 5 km de largura. Ele soltava jatos de gás e poeira, e ela atravessou essa poeira de propósito.

Pra pegar os grãos, ela levou uma espuma quase feita de ar. O nome é aerogel, e 99,8% dele é vazio. Os grãos entravam a 6 km por segundo e iam freando lá dentro, como pedrinha jogada em gelatina.

A cápsula voltou pra Terra em janeiro de 2006. No material do cometa tinha glicina, um dos tijolinhos das proteínas do nosso corpo. Foi a primeira vez que acharam isso num cometa. Parte da receita da vida pode ter chegado aqui assim. ☄️

📷 NASA/JPL-Caltech (cometa Wild 2, sonda Stardust, 2 de janeiro de 2004)
`, 'cometa-wild2.jpg');

add('02', '11', 'guia-do-ceu-2-e-3-jan', `
Neste domingo, 3 de janeiro, a Lua amanhece perto de Vênus. Dá pra ver sem telescópio.

Acorda entre 3h30 e 4h30 e olha pro lado onde o Sol nasce. Vênus é o ponto mais forte do céu. A Lua, fininha, fica logo acima. Estica o braço e fecha a mão: a distância entre os dois é quase um punho.

No sábado, 2 de janeiro, o primeiro a aparecer é Saturno. Quando escurece, olha pro lado onde o Sol se pôs, um pouco pra direita e bem no alto. É uma estrela amarelada que quase não pisca. Ele some perto da meia-noite.

Mais tarde, é a vez de Júpiter e Marte. Em São Paulo, Júpiter sobe por volta das 21h30, do lado onde o Sol nasce. Marte vem uma hora depois, alaranjado. No resto do Brasil, muda um pouco. Qual deles você já conseguiu ver? 🔭

📷 NASA (Lua minguante vista da Estação Espacial Internacional, 30 de junho de 2024)
`, 'lua-minguante-iss.jpg');

add('02', '1530', 'o-que-ver-com-um-telescopio-pequeno', `
A Lua, Saturno e Júpiter estão no céu neste fim de semana. E cabem num telescópio pequeno.

Com um de 70 mm, dá pra ver crateras e montanhas na Lua. Neste domingo, 3 de janeiro, ela aparece fininha antes de o dia clarear. A luz bate de lado, e os buracos ganham sombra.

Saturno mostra os anéis, bem pequenos. Neste começo de 2027, eles estão quase de lado pra gente, como um risco atravessando o planeta. Olha logo que escurece, porque ele some perto da meia-noite.

Júpiter mostra as faixas e até quatro luas em fila. Não espera as cores das fotos da NASA, mas ver com o próprio olho é outra coisa. Só nunca aponta pro Sol. 🔭

O telescópio refrator de 70 mm que a gente indica está aqui:
${link('telescopio')}

${AFIL}
#publi
`, 'produto-telescopio-70mm.jpg', { publi: 'telescopio' });

add('02', '1930', 'hoje-a-terra-mais-perto-do-sol', `
Hoje, 2 de janeiro, a Terra chega no ponto mais perto do Sol. É às 23h33, no horário de Brasília.

Nessa hora, a gente vai estar a 147 milhões de km dele. Em julho, são 152 milhões. É que a volta da Terra é um pouquinho oval. No céu, quase ninguém nota: o Sol parece só 3% maior que em julho.

E não é por isso que é verão no Brasil. Se fosse, seria verão no mundo todo, e na Europa agora é inverno. O que manda é a inclinação da Terra: em janeiro, o nosso lado está virado pro Sol.

Mas a distância muda o tamanho do verão. Mais perto do Sol, a Terra corre mais. Por isso o nosso verão dura 89 dias, e o inverno, quase 94. O verão passa voando mesmo. Você já tinha sentido isso? ☀️

📷 NASA/SDO (Sol em ultravioleta, cores artificiais, 16 de abril de 2012)
`, 'sol-sdo-2012.jpg');

add('03', '07', 'as-bolinhas-no-meio-do-saara', `
Essas bolinhas no meio do Saara são plantações. Cada uma tem cerca de 1 km de largura.

É o oásis de Kufra, na Líbia, onde chove só 1 milímetro por ano. Um cano comprido gira em volta de um ponto, como ponteiro de relógio, e vai molhando a terra. Por isso a plantação sai redonda.

E a água é chuva de milhares de anos atrás. Ela entrou na rocha quando essa região era mais úmida e ficou guardada embaixo da areia. No Egito, também usam essa água antiga pra plantar trigo e batata no deserto.

O problema é que essa água quase não volta. O que sai do fundo demora demais pra ser reposto. Na Arábia Saudita, também tem um monte de círculos assim. O deserto fica verde enquanto durar a água de baixo. Você imaginava isso no deserto? 🌱

📷 NASA (foto da Estação Espacial Internacional, 28 de outubro de 2004)
`, 'circulos-saara-kufra.jpg');

add('03', '11', 'a-lua-ravioli', `
Essa lua de Saturno parece um ravióli. E ela mora no meio dos anéis.

O nome dela é Pã, e ela tem uns 28 km de largura. Quem chegou perto foi a sonda Cassini, da NASA, em 7 de março de 2017. Ela passou a 24.600 km e fez as melhores fotos que a gente tem.

Pã abre caminho no meio do gelo dos anéis. Dando voltas ali, ela mantém limpa uma faixa de 325 km de largura. Cada volta em Saturno leva menos de 14 horas.

A borda do ravióli deve ser feita de pedacinhos de anel. Eles foram caindo na cintura da lua e formaram essa aba. A gravidade ali é tão fraca que a aba não desmorona. Atlas, outra lua de lá, também tem uma. Que comida ela lembra pra você? 🥟

📷 NASA/JPL-Caltech/Space Science Institute (sonda Cassini, 7 de março de 2017, cores realçadas)
`, 'pa-lua-ravioli.jpg');

add('03', '1530', 'o-buraco-na-lua-com-17-graus', `
Tem um buraco na Lua onde faz 17 graus dia e noite. É clima de outono, só que sem ar pra respirar.

Ele fica no Mar da Tranquilidade, a mesma região onde a Apollo 11 pousou em 1969. Tem uns 100 metros de fundura e a largura de um campo de futebol. Na parte que fica na sombra, a temperatura quase não muda.

Do lado de fora, é oito ou oitenta. De dia, o chão da Lua chega a 127 graus. De noite, cai pra 173 abaixo de zero. E cada noite de lá dura umas duas semanas das nossas.

E pode ter uma caverna lá embaixo. Em 2024, um estudo com radar achou sinal de um túnel saindo do fundo. Já são mais de 200 buracos assim conhecidos na Lua. Um dia, astronautas podem se abrigar num deles. Você moraria lá? 🌑

📷 NASA/GSFC/Arizona State University (sonda LRO)
`, 'buraco-na-lua-lro.jpg');

add('03', '1930', 'a-galaxia-que-esta-te-enganando', `
Uma dessas cinco galáxias está te enganando. Ela parece vizinha das outras, mas não é.

A intrusa é a maior, embaixo, à esquerda. Ela está a 40 milhões de anos-luz. As outras quatro estão a 290 milhões, sete vezes mais longe. Ela só entrou na frente da foto, na hora do clique.

As outras quatro estão mesmo juntas, e se trombando. Uma delas entrou no grupo tão rápido que levantou uma onda de choque. É esse arco verde da imagem, maior que a nossa galáxia inteira.

E a luz delas é mais velha que os dinossauros. Ela saiu de lá há 290 milhões de anos, e só agora chegou na câmera. O nome do grupo é Quinteto de Stephan. Você tinha desconfiado de qual? 🌌

📷 NASA/JPL-Caltech/Max Planck Institute (telescópio Spitzer e telescópio na Espanha, cores artificiais)
`, 'quinteto-stephan.jpg');

const saida = process.argv[2];
const F = 'publicador/fb-posts/fila.json';
const fila = saida ? [] : JSON.parse(fs.readFileSync(F, 'utf8'));
const ja = new Set(fila.map(p => p.slug));
const novos = P.filter(p => !ja.has(p.slug));
fs.writeFileSync(saida || F, JSON.stringify([...fila, ...novos], null, 2) + '\n');
console.log('novos:', novos.length, '· total:', fila.length + novos.length);
