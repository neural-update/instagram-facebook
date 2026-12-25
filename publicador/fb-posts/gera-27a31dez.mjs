// Posts de foto e texto de 27 a 31/12/2026 (1 por dia), espelhados em carrossel no Insta.
// Rodar: node publicador/fb-posts/gera-27a31dez.mjs [arquivo de saída]  (sem arquivo: acrescenta à fila.json)
// Fotos: images-api.nasa.gov (PIA19964, PIA21590, PIA20362, PIA19952, PIA15116, PIA23736, PIA21457, PIA11690, PIA08384,
// PIA06166, PIA08372, iss064e014990, iss070e015233, iss069e033689, PIA04609, GSFC e002049 e e000278), nenhuma com pessoas.
// Fontes: nasa.gov (New Horizons Finds Blue Skies); jpl.nasa.gov (Mars Orbiter Catches Twister); science.nasa.gov (Iapetus;
// Mud from the Andes; Muddy Water and a Wide Floodplain; Celestial Fireworks N 49).
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const H = { '07': 'T10:00:00Z', '11': 'T14:00:00Z', '1530': 'T18:30:00Z', '1930': 'T22:30:00Z' };
const add = (dia, hora, slug, texto, imagem) =>
  P.push({ slug: `${dia}dez-${slug}`, quando: `2026-12-${dia}${H[hora]}`, tipo: 'foto', texto: texto.trim(), imagem: IMG + imagem });

add(27, '11', 'plutao-tem-ceu-azul', `
Plutão tem uma faixa azul em volta dele. E o que pinta esse azul é um tipo de fuligem.

A luz do Sol quebra os gases do ar de Plutão, o nitrogênio e o metano. Os pedaços se juntam e viram grãozinhos minúsculos, parecidos com fuligem. É uma névoa que passa de 200 km de altura.

O curioso é que esses grãos devem ser cinza ou vermelhos. Eles só parecem azuis porque espalham a parte azul da luz do Sol. Aqui na Terra, o ar também espalha mais o azul, e por isso o nosso céu tem essa cor.

Depois, os grãos vão caindo bem devagar até o chão. A sonda New Horizons, da NASA, viu essa névoa em 14 de julho de 2015, quando já tinha passado por Plutão e olhou pra trás. O Sol estava do outro lado e acendeu tudo. 💙

📷 NASA/JHUAPL/SwRI (sonda New Horizons, julho de 2015)
`, 'plutao-anel-azul.jpg');

add(28, '11', 'o-redemoinho-de-marte', `
Isso em Marte não é uma cobra. É um redemoinho de poeira quase da altura do maior prédio do mundo.

Ele tinha uns 800 metros de altura e só 30 de largura. O vento entortou a coluna no meio do caminho, e ela ficou com esse corpo de serpente. A mancha escura no chão é a sombra dela.

O redemoinho nasce quando o Sol esquenta o chão. O ar quente sobe rápido, começa a girar e carrega a poeira junto. É igual ao que aparece em terreno seco aqui no Brasil, só que gigante.

E esse vento já ajudou dois robôs da NASA. Os redemoinhos limparam a poeira dos painéis solares do Spirit e do Opportunity, e eles voltaram a ter mais energia pra trabalhar. 🌪️

📷 NASA/JPL-Caltech/University of Arizona (sonda MRO, 16 de fevereiro de 2012)
`, 'marte-serpente.jpg');

add(29, '11', 'japeto-a-lua-de-duas-caras', `
Essa lua de Saturno tem um lado claro e outro escuro. E não é sombra, ela é assim mesmo.

O nome dela é Jápeto, e ela tem uns 1.470 km de largura. Um lado é claro como neve suja. O outro é quase tão escuro quanto carvão.

O lado escuro junta poeira que vem de fora. Por ser escuro, ele esquenta mais com o Sol, e o gelo dali vira vapor e vai congelar no lado claro. Assim, o escuro fica cada vez mais escuro, e o claro, cada vez mais claro.

Jápeto ainda tem uma fileira de montanhas bem na linha do equador. Algumas passam de 10 km de altura, mais que o Everest. O astrônomo Giovanni Cassini descobriu essa lua no século 17 e estranhou uma coisa: ela sumia sempre do mesmo lado de Saturno. Era a cara escura virada pra nós. 🌗

📷 NASA/JPL/Space Science Institute (sonda Cassini)
`, 'japeto-duas-caras.jpg');

add(30, '11', 'o-amazonas-visto-do-espaco', `
Visto do espaço, o Rio Amazonas parece doce de leite. E essa cor vem lá dos Andes.

A chuva arranca terra das montanhas do Peru e da Bolívia. Os rios carregam esse barro até o Amazonas, que corta o Norte do Brasil com ele. Quase toda a lama que chega ao mar nasceu lá em cima.

É muito barro mesmo. Todo dia, o rio joga no Oceano Atlântico cerca de 1,3 milhão de toneladas de terra, areia e argila.

E é essa lama que alimenta a floresta da beira do rio. Na cheia, a água barrenta entra pelos lagos e pela mata e deixa nutrientes. Por isso, essas águas têm tanto peixe. Você já viu o Amazonas de perto? 🌿

📷 NASA (foto feita da Estação Espacial Internacional em 23 de dezembro de 2020)
`, 'amazonas-iss-2020.jpg');

add(31, '1930', 'fogos-de-artificio-no-espaco', `
Esses fogos de artifício estouraram há mais de 160 mil anos. E continuam se abrindo no espaço.

São os restos de uma estrela enorme que explodiu numa galáxia vizinha, a Grande Nuvem de Magalhães. Cada fio colorido é material que a explosão empurrou pra longe. A luz deles levou uns 160 mil anos pra chegar aqui.

Também tem festa quando as estrelas nascem. No aglomerado NGC 3603, a 20 mil anos-luz, um monte delas acendeu quase junto. As maiores gastam tudo rápido e vão acabar em explosão também.

E a galáxia Kiso 5639 parece um rojão subindo. A ponta brilha porque está cheia de estrelas novas. Que 2027 comece assim, com coisa nova acendendo. Boa virada, nesta quinta, 31/12/2026! 🎆

📷 NASA e The Hubble Heritage Team (STScI/AURA), telescópio Hubble
`, 'fogos-n49.jpg');

const saida = process.argv[2];
const F = 'publicador/fb-posts/fila.json';
const fila = saida ? [] : JSON.parse(fs.readFileSync(F, 'utf8'));
const ja = new Set(fila.map(p => p.slug));
const novos = P.filter(p => !ja.has(p.slug));
fs.writeFileSync(saida || F, JSON.stringify([...fila, ...novos], null, 2) + '\n');
console.log('novos:', novos.length, '· total:', fila.length + novos.length);
