// Posts de foto e texto de 29/12/2026, espelhados em carrossel no Insta.
// Rodar: node publicador/fb-posts/gera-29dez.mjs [arquivo de saída]  (sem arquivo: acrescenta à fila.json)
// Fotos: images-api.nasa.gov, sem pessoas (ids em /mnt/project-files/feed/29dez/crop.py).
// Fontes: weather.gov (temperatura do raio), Agência Brasil/INPE 24/01/2022 (77,8 milhões de raios), legendas NASA PIA24035, PIA10245, PIA24864, PIA22513, PIA18164, PIA09178.
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const H = { '07': 'T10:00:00Z', '11': 'T14:00:00Z', '1530': 'T18:30:00Z', '1930': 'T22:30:00Z' };
const add = (dia, hora, slug, texto, imagem) =>
  P.push({ slug: `${dia}dez-${slug}`, quando: `2026-12-${dia}${H[hora]}`, tipo: 'foto', texto: texto.trim(), imagem: IMG + imagem });

add(29, '07', 'um-raio-visto-de-cima', `
Isso parece uma nebulosa, mas é um raio. Ele foi visto de cima, lá da Estação Espacial.

A foto é de 15 de maio de 2025, perto da costa dos Estados Unidos. A estação passava a uns 420 km de altura. O raio estourou dentro da nuvem e acendeu tudo por dentro, como uma lâmpada atrás da cortina.

Um raio esquenta o ar a quase 28 mil graus. É umas cinco vezes mais quente que a superfície do Sol. O ar se estica tão rápido que faz aquele estrondo, o trovão.

E o Brasil é o país com mais raios no mundo. São uns 78 milhões por ano, em média, segundo o INPE. O verão é a época mais forte. Ouviu trovão, saia do campo aberto e da água. Aí na sua cidade cai muito raio? ⚡

📷 NASA (foto da Estação Espacial Internacional, 15 de maio de 2025)
`, 'raio-de-cima.jpg');

add(29, '11', 'japeto-a-lua-de-duas-caras', `
Essa lua de Saturno tem um lado claro e outro escuro. E não é sombra, ela é assim mesmo.

O nome dela é Jápeto, e ela tem uns 1.470 km de largura. Um lado é claro como neve suja. O outro é quase tão escuro quanto carvão.

O lado escuro junta poeira que vem de fora. Por ser escuro, ele esquenta mais com o Sol, e o gelo dali vira vapor e vai congelar no lado claro. Assim, o escuro fica cada vez mais escuro, e o claro, cada vez mais claro.

Jápeto ainda tem uma fileira de montanhas bem na linha do equador. Algumas passam de 10 km de altura, mais que o Everest. O astrônomo Giovanni Cassini descobriu essa lua no século 17 e estranhou uma coisa: ela sumia sempre do mesmo lado de Saturno. Era a cara escura virada pra nós. 🌗

📷 NASA/JPL/Space Science Institute (sonda Cassini)
`, 'japeto-duas-caras.jpg');

add(29, '1530', 'uma-avalanche-em-marte', `
Essa nuvem de poeira é uma avalanche em Marte. A sonda passou bem na hora e fez a foto.

Foi em 29 de maio de 2019, no polo norte do planeta. O gelo e a terra despencaram de um paredão de 500 metros, mais alto que o Pão de Açúcar. E em 2008 a mesma sonda já tinha pegado outras caindo.

O paredão é feito de camadas de gelo com poeira. Cada camada guarda como era o clima de Marte numa época. Na primavera, o Sol esquenta o gelo, uma parte vira vapor, e os blocos se soltam.

Em outro canto de Marte, quem começou a avalanche foi uma pedra do espaço. Ela abriu uma cratera de só 5 metros, e a poeira desceu a ladeira por 1 km, deixando um risco escuro. Você sabia que Marte ainda se mexe assim? 🔴

📷 NASA/JPL-Caltech/University of Arizona (sonda MRO, 29 de maio de 2019)
`, 'marte-avalanche.jpg');

add(29, '1930', 'o-olho-no-espaco', `
Esse olho no espaço é uma estrela que morreu. E o Sol deve acabar de um jeito parecido.

É a Nebulosa da Hélice, a uns 650 anos-luz daqui. A estrela gastou o combustível e soprou o próprio gás pra fora. O que sobrou dela é aquele pontinho no meio do olho, pequeno e muito quente.

Em volta da estrela morta ainda tem poeira. Os cientistas acham que são cometas batendo uns nos outros. Eles podem ter sobrado do tempo em que a estrela era viva e tinha até planetas.

Com o Sol, isso só acontece daqui a uns 5 bilhões de anos. Então dá pra dormir tranquilo. De onde a gente vê, a Hélice tem quase metade do tamanho da Lua no céu, só que o brilho é fraco demais pro olho. O que você enxerga aí? 👁️

📷 NASA, ESA, NOAO, Hubble Helix Nebula Team, M. Meixner (STScI) e T. A. Rector (NRAO)
`, 'nebulosa-helice.jpg');

const saida = process.argv[2];
const F = 'publicador/fb-posts/fila.json';
const fila = saida ? [] : JSON.parse(fs.readFileSync(F, 'utf8'));
const ja = new Set(fila.map(p => p.slug));
const novos = P.filter(p => !ja.has(p.slug));
fs.writeFileSync(saida || F, JSON.stringify([...fila, ...novos], null, 2) + '\n');
console.log('novos:', novos.length, '· total:', fila.length + novos.length);
