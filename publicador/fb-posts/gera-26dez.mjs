// Posts de foto e texto de sábado 26/12/2026, espelhados em carrossel no Insta.
// Rodar: node publicador/fb-posts/gera-26dez.mjs [arquivo de saída]  (sem arquivo: acrescenta à fila.json)
// Vencedores do canal que serviram de modelo: Hipérion (7.244 views), Bennu (5.177), Marte encosta em Júpiter (6.008).
// Fotos: images-api.nasa.gov (PIA07740, iss075e0275000, PIA22946, 2019-02-25_regolith_image_compilation), nenhuma com pessoas.
// Fontes: science.nasa.gov (Hyperion; Eyeing the Richat Structure); nasa.gov (Bennu, plastic ball pit).
// Céu calculado com astronomy-engine pra São Paulo: Saturno se põe 0h18; Lua nasce 21h32 (sáb) e 22h12 (dom); Júpiter ~22h;
// Marte ~22h50; Vênus 2h25. Na madrugada de 28/12, a Lua fica a ~6,5° de Júpiter e ~7,7° de Marte.
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const H = { '07': 'T10:00:00Z', '11': 'T14:00:00Z', '1530': 'T18:30:00Z', '1930': 'T22:30:00Z' };
const add = (dia, hora, slug, texto, imagem) =>
  P.push({ slug: `${dia}dez-${slug}`, quando: `2026-12-${dia}${H[hora]}`, tipo: 'foto', texto: texto.trim(), imagem: IMG + imagem });

add(26, '07', 'hiperion-a-lua-esponja', `
Essa lua de Saturno parece uma esponja. E ela é mesmo cheia de vazios.

É Hipérion, uma lua torta, com uns 410 km no lado mais comprido. Ela é tão leve pro tamanho que tem só um pouco mais da metade da densidade da água. Os cientistas calculam que mais de 40% dela seja espaço vazio.

É daí que vem essa cara de esponja. Quando uma pedra bate, o chão fofo afunda e fica amassado, em vez de jogar tudo pra fora. Sobra um buraco fundo, do lado de outro buraco fundo.

E ela gira toda desengonçada, capotando pelo espaço. Ninguém consegue prever direito pra que lado Hipérion vai estar virada daqui a alguns meses. 🧽

📷 NASA/JPL-Caltech/Space Science Institute (sonda Cassini, setembro de 2005, cores realçadas)
`, 'hiperion-cassini.jpg');

add(26, '11', 'o-olho-do-saara', `
Tem um olho gigante no meio do deserto do Saara. E ele só aparece inteiro visto de cima.

É a Estrutura de Richat, na Mauritânia, na África. Ela tem uns 40 km de largura. Quem está no chão vê só morros e areia.

Parece cratera de asteroide, e os cientistas também acharam isso no começo. Mas não é. A rocha foi empurrada de baixo pra cima e formou um morro arredondado. O vento e a água gastaram o topo, e as camadas mais duras viraram esses anéis.

O olho ficou famoso em 1965, na missão Gemini 4. Os astronautas Ed White e James McDivitt fotografaram ele lá de cima. Foi a mesma viagem em que Ed White flutuou fora da nave. Hoje, quem passa por cima ainda procura o olho pela janela. 👁️

📷 NASA (foto feita da Estação Espacial Internacional em 14 de novembro de 2026, contraste ajustado)
`, 'olho-do-saara-iss.jpg');

add(26, '1530', 'guia-do-ceu-26-e-27-dez', `
A Lua fica entre Júpiter e Marte neste domingo, 27/12/2026. Dá pra ver sem telescópio.

🌙 Domingo, perto da meia-noite, olha pro leste. O ponto mais brilhante perto da Lua é Júpiter. O alaranjado, mais baixo, é Marte.
🪐 Sábado e domingo, quando escurece, Saturno está alto, pro lado noroeste. Ele some no horizonte pouco depois da meia-noite.
✨ De madrugada, antes do Sol nascer, a luz fortíssima no leste é Vênus.

Os horários são pra São Paulo. No resto do Brasil mudam um pouco, mas a ordem é a mesma. Se o céu estiver limpo, vale ficar acordado. 🔭

📷 Júpiter: Kevin M. Gill (CC BY), com dados de NASA/JPL-Caltech/SwRI/MSSS (sonda Juno, cores realçadas)
`, 'jupiter-juno-inteiro.jpg');

add(26, '1930', 'bennu-o-chao-que-afunda', `
Esse chão parece firme. Mas uma nave encostou nele e começou a afundar.

É a superfície de Bennu, um asteroide que passa perto da Terra de tempos em tempos. Em outubro de 2020, a sonda OSIRIS-REx, da NASA, desceu até lá pra pegar um punhado de pedrinhas.

O braço dela quase não sentiu resistência. As pedras de Bennu estão tão soltas que o chão se comporta como uma piscina de bolinhas. A batida leve abriu um buraco de 8 metros de largura.

A sonda escapou porque ligou os motores na hora. Sem isso, teria afundado no asteroide. As pedrinhas chegaram na Terra em setembro de 2023. ☄️

📷 NASA/Goddard/University of Arizona (sonda OSIRIS-REx, fevereiro de 2019)
`, 'bennu-chao-osirisrex.jpg');

const saida = process.argv[2];
const F = 'publicador/fb-posts/fila.json';
const fila = saida ? [] : JSON.parse(fs.readFileSync(F, 'utf8'));
const ja = new Set(fila.map(p => p.slug));
const novos = P.filter(p => !ja.has(p.slug));
fs.writeFileSync(saida || F, JSON.stringify([...fila, ...novos], null, 2) + '\n');
console.log('novos:', novos.length, '· total:', fila.length + novos.length);
