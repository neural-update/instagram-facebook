// Posts de foto e texto de 30/12/2026, espelhados em carrossel no Insta.
// Rodar: node publicador/fb-posts/gera-30dez.mjs [arquivo de saída]  (sem arquivo: acrescenta à fila.json)
// Fotos: images-api.nasa.gov, sem pessoas (ids em /mnt/project-files/feed/30dez/crop.py).
// Fontes: science.nasa.gov/mars/moons/facts e nasa.gov (Phobos is Falling Apart), legendas NASA PIA26380, GSFC e001955, Giant Twisters in the Lagoon Nebula, NHQ201708210202, NHQ202608120107.
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const H = { '07': 'T10:00:00Z', '11': 'T14:00:00Z', '1530': 'T18:30:00Z', '1930': 'T22:30:00Z' };
const add = (dia, hora, slug, texto, imagem) =>
  P.push({ slug: `${dia}dez-${slug}`, quando: `2026-12-${dia}${H[hora]}`, tipo: 'foto', texto: texto.trim(), imagem: IMG + imagem });

add(30, '07', 'a-lua-de-marte-que-esta-caindo', `
Essa lua de Marte está caindo bem devagar. E, um dia, pode virar um anel em volta do planeta.

Ela se chama Fobos e tem uns 22 km de largura. Passa a só 6 mil km do chão de Marte e dá três voltas no planeta por dia. A nossa Lua fica a 384 mil km. A cada 100 anos, Fobos desce uns 2 metros.

Vista do chão de Marte, ela passa na frente do Sol. O robô Perseverance fotografou isso em 30 de setembro de 2024, e apareceu uma sombra toda torta. É que Fobos não é redonda, parece uma batata.

A gravidade de Marte também estica essa lua. Os riscos no chão dela podem ser o começo das rachaduras. Daqui a uns 50 milhões de anos, ela deve se partir ou bater no planeta. Anel ou batida, o que você acha que acontece? 🥔

📷 NASA/JPL-Caltech/University of Arizona (sonda MRO)
`, 'fobos-riscos.jpg');

add(30, '11', 'o-amazonas-visto-do-espaco', `
Visto do espaço, o Rio Amazonas parece doce de leite. E essa cor vem lá dos Andes.

A chuva arranca terra das montanhas do Peru e da Bolívia. Os rios carregam esse barro até o Amazonas, que corta o Norte do Brasil com ele. Quase toda a lama que chega ao mar nasceu lá em cima.

É muito barro mesmo. Todo dia, o rio joga no Oceano Atlântico cerca de 1,3 milhão de toneladas de terra, areia e argila.

E é essa lama que alimenta a floresta da beira do rio. Na cheia, a água barrenta entra pelos lagos e pela mata e deixa nutrientes. Por isso, essas águas têm tanto peixe. Você já viu o Amazonas de perto? 🌿

📷 NASA (foto feita da Estação Espacial Internacional em 23 de dezembro de 2020)
`, 'amazonas-iss-2020.jpg');

add(30, '1530', 'o-mar-de-gas-onde-nascem-estrelas', `
Parece um mar com ondas de areia. Só que é gás, e ali dentro estão nascendo estrelas.

É a Nebulosa da Lagoa, a uns 5 mil anos-luz daqui. Ela tem cerca de 100 anos-luz de ponta a ponta. A luz que você vê nessa foto saiu de lá quando a humanidade estava aprendendo a escrever.

No meio dela tem dois funis que parecem tornados. Cada um tem meio ano-luz de comprimento, milhares de vezes a distância da Terra ao Sol. Uma estrela muito quente ali perto esquenta o gás por fora, e isso pode ser o que torce os funis.

É a luz das estrelas novas que desenha tudo isso. Ela empurra e desmancha o gás aos poucos, como o vento faz com a areia. O que sobra vai se juntando e vira mais estrela. O Sol também nasceu numa nuvem de gás. 🌊

📷 NASA e ESA (telescópio Hubble, divulgada em 22 de setembro de 2010)
`, 'nebulosa-lagoa.jpg');

add(30, '1930', 'os-pontinhos-na-frente-do-sol', `
Esses pontinhos em fila na frente do Sol têm gente dentro. É a Estação Espacial passando.

A foto foi feita da Terra, no eclipse de 21 de agosto de 2017. A mordida no Sol é a Lua. Os pontinhos em fila são a mesma estação, fotografada várias vezes seguidas, com seis pessoas a bordo. As manchas sem forma são do próprio Sol.

Com um zoom maior, dá pra ver até a forma dela. A Estação Espacial é quase do tamanho de um campo de futebol e voa a 8 km por segundo. Por isso, ela cruza o Sol inteiro em cerca de 1 segundo. Piscou, perdeu.

Em 12 de agosto de 2026, os fotógrafos da NASA conseguiram de novo, em outro eclipse. Eles calculam o lugar e a hora certinhos, e usam filtro especial. Nunca olhe pro Sol sem filtro. Você teria paciência pra uma foto dessas? 📸

📷 NASA/Joel Kowsky (Wyoming, Estados Unidos, 21 de agosto de 2017; montagem de várias fotos)
`, 'estacao-frente-do-sol.jpg');

const saida = process.argv[2];
const F = 'publicador/fb-posts/fila.json';
const fila = saida ? [] : JSON.parse(fs.readFileSync(F, 'utf8'));
const ja = new Set(fila.map(p => p.slug));
const novos = P.filter(p => !ja.has(p.slug));
fs.writeFileSync(saida || F, JSON.stringify([...fila, ...novos], null, 2) + '\n');
console.log('novos:', novos.length, '· total:', fila.length + novos.length);
