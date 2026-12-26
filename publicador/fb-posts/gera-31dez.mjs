// Posts de foto e texto de 31/12/2026, espelhados em carrossel no Insta.
// Rodar: node publicador/fb-posts/gera-31dez.mjs [arquivo de saída]  (sem arquivo: acrescenta à fila.json)
// Fotos: images-api.nasa.gov, sem pessoas (ids em /mnt/project-files/feed/31dez/crop.py).
// Fontes: legendas NASA iss015e10125, iss008e12555, GSFC e000014, earthobservatory 149872 (A-68) e 38985 (Sarychev), astronomy-engine para São Paulo, Porto Alegre, Recife e Manaus (céu de janeiro).
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const H = { '07': 'T10:00:00Z', '11': 'T14:00:00Z', '1530': 'T18:30:00Z', '1930': 'T22:30:00Z' };
const add = (dia, hora, slug, texto, imagem) =>
  P.push({ slug: `${dia}dez-${slug}`, quando: `2026-12-${dia}${H[hora]}`, tipo: 'foto', texto: texto.trim(), imagem: IMG + imagem });

add(31, '07', 'o-iceberg-que-parece-uma-ilha', `
Isso no meio do mar não é uma ilha. É um iceberg quase do tamanho de Florianópolis.

Ele tinha 622 km² quando passou por aqui, no Oceano Atlântico Sul. Quebrou da Antártida em 2002 e ficou anos à deriva. Em 30 de maio de 2007, os astronautas acharam ele no meio das nuvens e fizeram a foto.

E já teve um quase dez vezes maior. Em julho de 2017, um pedaço de gelo do tamanho do Distrito Federal se soltou da Antártida. Era o iceberg A-68, com 1 trilhão de toneladas. Vista por satélite, a rachadura que soltou ele parece uma linha branca sem fim.

No calor, o gelo vai criando lagoas azuis por cima. O A-68 se quebrou perto da ilha Geórgia do Sul e sumiu em abril de 2021. Só em três meses, soltou 152 bilhões de toneladas de água doce no mar. Você chegaria perto de um desses? 🧊

📷 NASA (foto da Estação Espacial Internacional, 30 de maio de 2007)
`, 'iceberg-ilha.jpg');

add(31, '11', 'o-ceu-de-janeiro-de-2027', `
Anota aí o que olhar no céu em janeiro de 2027. São três coisas, e nenhuma precisa de telescópio.

A primeira é Vênus, o ponto mais brilhante da madrugada. Ele aparece o mês inteiro, das 3h até o dia clarear, do lado onde o Sol nasce. Parece um farol parado no céu.

No sábado, 23 de janeiro, a Lua fica coladinha em Júpiter. Olha pro lado onde o Sol nasce a partir das 21h30, no horário de Brasília. A Lua vai estar quase cheia, e o ponto forte do lado dela é Júpiter.

A terceira é Marte, que fica mais brilhante a cada noite. No começo do mês, ele aparece por volta das 22h30, com uma cor alaranjada. Em 19 de fevereiro de 2027, ele vai estar no melhor ponto pra ver. Salva pra não esquecer e me conta qual você vai procurar. ✨

📷 NASA/Bill Ingalls (Lua e Vênus, 18 de maio de 2026)
`, 'lua-venus-2026.jpg');

add(31, '1530', 'o-vulcao-que-furou-as-nuvens', `
Um vulcão explodiu, e os astronautas estavam passando por cima. Eles viram a fumaça furando as nuvens.

Foi em 12 de junho de 2009, numa ilha da Rússia, perto do Japão. O vulcão é o Sarychev. A coluna marrom é cinza, e o chapéu branco é vapor: o ar subiu tão rápido que esfriou e virou nuvem.

Os aviões tiveram que desviar da região. A cinza de vulcão pode parar o motor em pleno voo. A desse foi parar a mais de 2.400 km de distância. Em 2013, foi a vez do Pavlof, no Alasca, que jogou cinza a 6 km de altura.

E o buraco nas nuvens em volta ainda é um mistério. Pode ter sido a força da explosão, ou o ar descendo em volta da coluna. Tem cientista que acha que ele nem veio do vulcão. O que você acha? 🌋

📷 NASA (foto da Estação Espacial Internacional, 12 de junho de 2009)
`, 'vulcao-sarychev.jpg');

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
