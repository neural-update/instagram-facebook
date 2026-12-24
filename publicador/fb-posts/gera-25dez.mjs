// Posts de foto e texto de sexta 25/12/2026 (Natal), espelhados em carrossel no Insta.
// Rodar: node publicador/fb-posts/gera-25dez.mjs [arquivo de saída]  (sem arquivo: acrescenta à fila.json)
// 4 por dia: 07h, 11h, 15h30 e 19h30 BRT = 10:00Z, 14:00Z, 18:30Z, 22:30Z.
// Fotos: images-api.nasa.gov (PIA26517, PIA19968, GSFC_20171208_Archive_e001283, iss040e020018), nenhuma com pessoas.
// Fontes: jpl.nasa.gov "Winter Wonderland on Mars"; nasa.gov "Pluto Paints its Largest Moon Red"; NASA Hubble "RS Puppis";
// UFMG Espaço do Conhecimento (Três Marias / Três Reis Magos). Céu calculado com astronomy-engine: em São Paulo, às 20h de
// 25/12, as Três Marias estão a 35° no leste e Sirius a 26°, à direita; a Lua nasce às 20h45.
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const H = { '07': 'T10:00:00Z', '11': 'T14:00:00Z', '1530': 'T18:30:00Z', '1930': 'T22:30:00Z' };
const add = (dia, hora, slug, texto, imagem) =>
  P.push({ slug: `${dia}dez-${slug}`, quando: `2026-12-${dia}${H[hora]}`, tipo: 'foto', texto: texto.trim(), imagem: IMG + imagem });

add(25, '07', 'em-marte-tambem-neva', `
Em Marte também neva. E o floco de neve de lá tem forma de cubo.

A neve que chega ao chão de Marte não é de água. É de gás carbônico congelado, o gelo-seco. Pelos cálculos dos cientistas, cada floco é um cubinho mais fino que um fio de cabelo.

Ela só cai nos lugares mais gelados de Marte, perto dos polos. Lá, a temperatura pode chegar a 123 graus abaixo de zero. Em alguns pontos, a camada pode chegar a cerca de 1 metro.

A foto mostra dunas de areia em Marte, vistas de cima. O chão em volta está coberto de geada. Quando a primavera chega, esse gelo vira gás e some no ar. Natal com neve, só que em outro planeta. ❄️

📷 NASA/JPL-Caltech/University of Arizona (câmera HiRISE, sonda Mars Reconnaissance Orbiter, cores realçadas)
`, 'marte-dunas-geada.jpg');

add(25, '11', 'plutao-pintou-a-propria-lua', `
Plutão pintou a própria lua de vermelho. A mancha está lá no alto da foto.

Essa é Caronte, a maior lua de Plutão, com uns 1.200 km de largura. A tinta vem do ar de Plutão: um gás chamado metano escapa dele, viaja pelo espaço e parte acaba caindo na lua.

No polo de Caronte, o inverno dura uns 100 anos e chega a 257 graus abaixo de zero. O gás congela e fica grudado no chão. Quando o Sol volta, a luz transforma o que sobrou numa crosta avermelhada.

Isso se repete há milhões de anos, uma camada fininha por vez. Quem fotografou foi a sonda New Horizons, da NASA, em julho de 2015. Foi a única nave que já passou por lá. 🔴

📷 NASA/JHUAPL/SwRI (sonda New Horizons, cores realçadas)
`, 'caronte-new-horizons.jpg');

add(25, '1530', 'a-guirlanda-de-natal-do-hubble', `
Essa estrela pisca como luz de Natal. E em volta dela tem uma guirlanda.

O nome dela é RS Puppis. Ela fica mais forte e mais fraca sem parar, num ciclo de umas 6 semanas. É cerca de 200 vezes mais larga que o Sol e, em média, 15 mil vezes mais luminosa.

A guirlanda é uma nuvem de poeira, acesa pela luz da estrela. A nuvem é tão grande que cada clarão demora pra atravessar. O telescópio espacial Hubble tirou fotos em sequência e flagrou a luz andando pela poeira.

Os astrônomos chamam isso de eco de luz. Foi com ele que mediram a distância até lá: uns 6.500 anos-luz. O pisca-pisca que você vê na foto saiu da estrela há milhares de anos. 🎄

📷 NASA, ESA e Hubble Heritage Team (STScI/AURA)-Hubble/Europe Collaboration. Agradecimento: H. Bond (STScI e Penn State)
`, 'rs-puppis-hubble.jpg');

add(25, '1930', 'os-tres-reis-magos-estao-no-ceu', `
Os Três Reis Magos estão no céu nesta noite de Natal. Você conhece eles por outro nome.

São as Três Marias, aquelas três estrelas em fila. Na tradição popular, elas também são os Três Reis Magos: Gaspar, Melquior e Baltasar, a caminho de Belém. Na foto, feita da Estação Espacial, elas aparecem lado a lado.

Como ver nesta sexta, 25 de dezembro de 2026: a partir das 20h, olha pro leste, o lado onde o Sol nasce. Procura três estrelas juntinhas, com quase o mesmo brilho. À direita delas fica Sirius, a estrela mais brilhante da noite.

As três são muito maiores que o Sol. E a luz delas viajou mais de mil anos até chegar nos seus olhos. Feliz Natal, de quem passa o ano olhando pro céu com você. ✨

📷 NASA (foto feita da Estação Espacial Internacional em junho de 2014, recortada e clareada)
`, 'tres-reis-orion-iss.jpg');

const saida = process.argv[2];
const F = 'publicador/fb-posts/fila.json';
const fila = saida ? [] : JSON.parse(fs.readFileSync(F, 'utf8'));
const ja = new Set(fila.map(p => p.slug));
const novos = P.filter(p => !ja.has(p.slug));
fs.writeFileSync(saida || F, JSON.stringify([...fila, ...novos], null, 2) + '\n');
console.log('novos:', novos.length, '· total:', fila.length + novos.length);
