// Posts de foto e texto de 17 a 24/12/2026 (semana do Natal: verão, Superlua de Natal, missões).
// Rodar: node publicador/fb-posts/gera-17a24dez.mjs
// 4 por dia (Marcelo, 12/12): 07h, 11h, 15h30 e 19h30 BRT = 10:00Z, 14:00Z, 18:30Z, 22:30Z.
// Fotos: images-api.nasa.gov (domínio público), nenhuma com pessoas. Produtos: fotos da loja (stories-produtos/src).
// Céu calculado com astronomy-engine pra São Paulo: Vênus nasce ~2h30; Saturno se põe ~0h45; Júpiter nasce ~22h30;
// solstício 21/12 17h50 (Sol 5h17–18h52 = 13h35); Lua cheia 23/12 22h28 a 356.729 km, nasce 18h49 (23) e 19h52 (24).
// Posts de produto (publi: true): link clicável SÓ no Facebook (Marcelo, 16/12), ?o=fb-<produto> pro sensor.
import fs from 'node:fs';
const IMG = 'publicador/fb-posts/img/';
const P = [];
const H = { '07': 'T10:00:00Z', '11': 'T14:00:00Z', '1530': 'T18:30:00Z', '1930': 'T22:30:00Z' };
const add = (dia, hora, slug, texto, imagem, extra = {}) =>
  P.push({ slug: `${dia}dez-${slug}`, quando: `2026-12-${dia}${H[hora]}`, tipo: 'foto', texto: texto.trim(), imagem: IMG + imagem, ...extra });
const AFIL = 'Link de afiliado: posso receber comissão, sem custo extra pra você. Preço e frete aparecem na loja.';
const link = p => `👉 https://neural-update.com.br/links?o=fb-${p}`;

// ── quinta 17/12 ─────────────────────────────────────────────────────────────
add(17, '07', 'venus-a-luz-antes-do-sol', `
Aquela luz fortíssima no leste, antes do Sol nascer, não é estrela. É Vênus.

Neste fim de dezembro, Vênus nasce por volta das 2h30 da manhã e vai subindo até o céu clarear. Ele é o ponto mais brilhante do céu depois do Sol e da Lua. Tão brilhante que muita gente acha que é avião parado ou até OVNI.

O brilho tem explicação: Vênus é coberto por nuvens grossas e claras, que refletem quase toda a luz do Sol que bate nelas. E ele é o planeta que chega mais perto da Terra.

Como ver: acorda antes das 5h, olha pro leste, onde o Sol vai nascer. É o ponto que não pisca. Não precisa de telescópio. ✨

📷 NASA/JPL-Caltech (Vênus fotografado pela sonda Mariner 10)
`, 'venus-mariner10.jpg');

add(17, '11', 'mimas-a-lua-com-uma-cratera-gigante', `
Essa lua de Saturno tem uma cratera que ocupa um terço do rosto dela.

É Mimas, uma lua de uns 400 km de largura. A cratera se chama Herschel e tem 130 km. Pra comparar: seria como a Terra ter uma cratera do tamanho do Brasil.

A pancada que fez esse buraco quase partiu Mimas ao meio. Do outro lado da lua aparecem rachaduras que podem ter nascido do mesmo impacto.

A foto foi feita pela sonda Cassini, da NASA, que passou 13 anos dando voltas em Saturno. Muita gente olha e lembra uma estação espacial de filme. Mas é só uma bola de gelo marcada por uma batida antiga. 🌑

📷 NASA/JPL-Caltech/Space Science Institute (sonda Cassini)
`, 'mimas-cassini.jpg');

add(17, '1530', 'presente-projetor-galaxia', `
Um presente de Natal pra quem vive olhando pro céu: uma galáxia no teto do quarto.

É o projetor de galáxia em forma de astronauta. Ele espalha nebulosas coloridas e estrelas pelo teto e pelas paredes, tem controle remoto e timer pra desligar sozinho.

Funciona como luz de dormir, como clima de filme ou só pra deitar e ficar olhando. Pra quem curte espaço, é um pedaço do céu que não depende de nuvem nem de poluição da cidade.

O link das 3 lojas (Shopee, Amazon e Mercado Livre) está numa página só:
${link('projetor')}

${AFIL}
#publi
`, 'produto-projetor-astronauta.jpg', { publi: 'projetor' });

add(17, '1930', 'ganimedes-a-maior-lua', `
Essa é a maior lua do Sistema Solar. É maior até que o planeta Mercúrio.

É Ganimedes, uma das luas de Júpiter, com uns 5.260 km de largura. A foto foi feita pela sonda Juno, da NASA, em 2021, quando ela passou a pouco mais de mil quilômetros da superfície.

Repara nas duas cores do chão: as partes escuras são terrenos velhos, cheios de crateras. As faixas claras, com riscos paralelos, são mais novas, onde o gelo rachou e se moveu.

E Ganimedes é a única lua que tem campo magnético próprio, como a Terra. Debaixo do gelo, os cientistas acham que existe um oceano com mais água do que todos os oceanos da Terra juntos. 🧊

📷 NASA/JPL-Caltech/SwRI/MSSS (sonda Juno)
`, 'ganimedes-juno.jpg');

// ── sexta 18/12 ──────────────────────────────────────────────────────────────
add(18, '07', 'nascer-do-sol-16-vezes-por-dia', `
Bom dia. Lá na Estação Espacial, o Sol nasce 16 vezes por dia.

A estação dá uma volta completa na Terra a cada 90 minutos, a uns 28 mil km/h. Então, a cada hora e meia, os astronautas atravessam um nascer do Sol e um pôr do Sol.

É isso que aparece na foto: a borda da Terra, a faixa fininha do ar acesa em laranja e azul, e o Sol surgindo atrás dela. Essa faixa é toda a atmosfera que protege a vida no planeta. Vista de lado, ela é mais fina que a casca de uma laranja.

Pra dormir, eles fecham as janelas e usam máscara nos olhos. Senão o corpo não entende quando é noite. ☀️

📷 NASA (foto feita da Estação Espacial Internacional)
`, 'iss-nascer-do-sol.jpg');

add(18, '11', 'nebulosa-olho-de-gato', `
Isso é o que sobra de uma estrela quando ela morre devagar.

É a Nebulosa Olho de Gato, a uns 3 mil anos-luz da Terra. No centro tem uma estrela que já gastou o combustível. Nos últimos milhares de anos, ela foi soltando as camadas de fora em ondas, como cascas de cebola. Os anéis em volta são essas cascas, iluminadas pela estrela que ficou no meio.

O Sol vai passar por algo parecido. Daqui a uns 5 bilhões de anos ele incha, solta as camadas de fora e deixa no centro uma estrela pequena e quente, do tamanho da Terra.

A foto é do telescópio espacial Hubble. 🌀

📷 NASA, ESA, HEIC e The Hubble Heritage Team (STScI/AURA)
`, 'olho-de-gato.jpg');

add(18, '1530', 'presente-lua-3d', `
A Lua cheia de Natal vai durar uma noite. Essa aqui fica acesa o ano inteiro.

É a luminária Lua 3D: uma Lua com as crateras e os mares em relevo, feita com base em fotos da Lua de verdade. Ela troca de cor, tem controle remoto e fica numa base de madeira.

Na quarta, dia 23, tem a Superlua de Natal, a Lua cheia mais perto da Terra em 2026. É um bom momento pra dar de presente pra quem para tudo quando vê a Lua no céu.

O link das lojas (Shopee, Amazon e Mercado Livre) está numa página só:
${link('lua3d')}

${AFIL}
#publi
`, 'produto-luminaria-lua.jpg', { publi: 'lua3d' });

add(18, '1930', 'calisto-a-lua-mais-batida', `
Essa é a superfície mais cheia de crateras do Sistema Solar.

É Calisto, uma das quatro luas grandes de Júpiter, quase do tamanho de Mercúrio. Cada pontinho claro dessa foto é uma cratera. Não sobrou quase nenhum espaço sem marca.

Isso acontece porque Calisto é um mundo parado. Não tem vulcão, não tem placa se mexendo, não tem chuva. Nada apaga as pancadas, então ela guarda bilhões de anos de impactos.

Mesmo assim, as medições da sonda Galileo indicam que pode existir um oceano de água salgada escondido debaixo do gelo. 🧊

📷 NASA/JPL/DLR (sonda Galileo)
`, 'calisto-galileo.jpg');

// ── sábado 19/12 ─────────────────────────────────────────────────────────────
add(19, '07', 'miranda-a-lua-remendada', `
Essa lua de Urano parece costurada com pedaços de mundos diferentes.

É Miranda, com uns 470 km de largura. Ela tem penhascos de até 20 km de altura, os mais altos que se conhece no Sistema Solar. Do alto de um deles, uma pedra levaria uns 10 minutos pra chegar no chão, de tão fraca que é a gravidade.

Por que ela é tão remendada? A explicação mais aceita é que Miranda foi esticada e esquentada pela gravidade de Urano, e o gelo de dentro subiu e rachou a superfície em blocos.

Só uma nave visitou Urano: a Voyager 2, em 1986. Tudo que a gente sabe de Miranda vem dessa passagem rápida. 🪐

📷 NASA/JPL-Caltech (sonda Voyager 2)
`, 'miranda-voyager.jpg');

add(19, '11', 'eros-o-asteroide-onde-uma-nave-pousou', `
Uma nave pousou nesse asteroide sem ter sido feita pra pousar.

É Eros, um asteroide em forma de amendoim, com uns 33 km de comprimento. Em 2000, a sonda NEAR Shoemaker, da NASA, entrou em órbita dele e passou um ano tirando fotos como esta.

Quando a missão estava acabando, a equipe decidiu tentar o impossível: descer devagar até a superfície. A nave não tinha perna nem trem de pouso. Mesmo assim, encostou a uns 7 km/h e continuou funcionando lá embaixo por mais duas semanas.

Foi a primeira vez que uma nave pousou num asteroide. ☄️

📷 NASA/JHUAPL (sonda NEAR Shoemaker)
`, 'eros-near.jpg');

add(19, '1530', 'guia-do-ceu-fim-de-semana', `
O que dá pra ver no céu neste fim de semana, sem telescópio:

🌅 Ao anoitecer, olhando pro oeste: Saturno, um ponto amarelado que não pisca. Ele se põe perto da meia-noite.
🌙 A Lua está crescendo e fica no céu até a madrugada. A cada noite ela nasce mais tarde e mais cheia.
🌌 Por volta das 22h30, Júpiter nasce no leste, muito brilhante. Logo depois vem Marte, avermelhado.
✨ Antes do Sol nascer, no leste: Vênus, o ponto mais brilhante do céu depois da Lua.

Os horários são pra São Paulo. No resto do Brasil mudam pouco, uns minutos pra mais ou pra menos.

E segunda-feira, dia 21, às 17h50, começa o verão. 🔭

📷 NASA/JPL/Space Science Institute (Saturno fotografado pela sonda Cassini)
`, 'saturno-cassini-retrato.jpg');

add(19, '1930', 'o-que-um-telescopio-de-70mm-mostra', `
O que um telescópio pequeno, de 70 mm, mostra de verdade:

🌕 A Lua cheia de crateras, montanhas e sombras. É o que mais impressiona na primeira noite.
🪐 Os anéis de Saturno, pequenos mas nítidos. Quem vê pela primeira vez costuma soltar um "nossa".
🟠 Júpiter com as faixas e até 4 luas em fila do lado dele.
✨ Aglomerados de estrelas, como as Plêiades, que a olho nu parecem uma manchinha.

Não espera as cores das fotos da NASA: elas são feitas com telescópios gigantes e horas de exposição. Mas ver com o próprio olho é outra coisa.

O telescópio refrator de 70 mm que a gente indica está aqui:
${link('telescopio')}

${AFIL}
#publi
`, 'produto-telescopio-70mm.jpg', { publi: 'telescopio' });

// ── domingo 20/12 ────────────────────────────────────────────────────────────
add(20, '07', 'jupiter-visto-por-cima', `
Ninguém daqui da Terra consegue ver Júpiter desse jeito.

A sonda Juno, da NASA, está em volta de Júpiter desde 2016, numa órbita que passa por cima dos polos. Por isso ela vê o planeta de ângulos impossíveis daqui, como esta fatia fina iluminada pelo Sol, com o resto mergulhado no escuro.

Júpiter é tão grande que caberiam mais de mil Terras dentro dele. E não tem chão: é gás e mais gás, ficando cada vez mais denso até virar uma espécie de líquido lá no fundo.

Esta semana, ele nasce no leste por volta das 22h30 e brilha forte a madrugada inteira. 🟠

📷 NASA/JPL-Caltech/SwRI/MSSS (sonda Juno)
`, 'jupiter-juno-crescente.jpg');

add(20, '11', 'amanha-comeca-o-verao', `
Amanhã, segunda-feira, às 17h50 (horário de Brasília), começa o verão.

Esse momento tem nome: solstício. É quando o Sol chega no ponto mais ao sul do céu no ano inteiro. No hemisfério sul, isso dá o dia mais longo e a noite mais curta do ano.

Em São Paulo, amanhã o Sol nasce às 5h17 e se põe às 18h52: são 13 horas e 35 minutos de Sol. Quanto mais ao sul, maior o dia. Em Porto Alegre passa de 14 horas. Perto do Equador, como em Belém, quase não muda nada.

E o motivo não é a Terra estar mais perto do Sol. É a inclinação do eixo dela, que agora deixa o hemisfério sul mais de frente pro Sol. ☀️

📷 NASA/DSCOVR EPIC (a Terra fotografada a 1,5 milhão de km)
`, 'terra-epic-solsticio.jpg');

add(20, '1530', 'presente-projetor-teto-de-galaxia', `
O mesmo quarto. Outra noite.

Antes: teto branco, quarto comum. Depois: uma nebulosa inteira em cima da cama, com estrelas espalhadas pelas paredes.

É o projetor de galáxia em forma de astronauta. Tem controle remoto, muda as cores, gira a nebulosa devagar e desliga sozinho no timer. É um presente que agrada qualquer adulto que nunca deixou de olhar pro céu.

Ainda dá tempo de pedir pra chegar perto das festas, dependendo da loja e da sua cidade. O link das 3 lojas está aqui:
${link('projetor')}

${AFIL}
#publi
`, 'produto-projetor-astronauta.jpg', { publi: 'projetor' });

add(20, '1930', 'galaxia-do-girassol', `
Essa galáxia parece um girassol visto de perto.

É a Galáxia do Girassol, a uns 27 milhões de anos-luz da Terra. Ela não tem aqueles dois ou três braços longos das fotos clássicas. Em vez disso, tem muitos braços curtinhos e cheios de poeira, que lembram as sementes no miolo da flor.

Cada pontinho azulado é um berçário de estrelas novas. As partes escuras são nuvens de poeira tapando a luz de trás.

A luz que fez esta foto saiu de lá quando ainda nem existiam seres humanos na Terra. A gente está vendo a galáxia como ela era, não como ela é. 🌻

📷 ESA/Hubble e NASA (telescópio espacial Hubble)
`, 'galaxia-girassol.jpg');

// ── segunda 21/12 ────────────────────────────────────────────────────────────
add(21, '07', 'hoje-o-dia-mais-longo-do-ano', `
Hoje é o dia mais longo do ano no Brasil.

Às 17h50 (horário de Brasília) começa o verão. Em São Paulo, o Sol nasceu às 5h17 e só se põe às 18h52: 13 horas e 35 minutos de luz. A partir de amanhã, os dias começam a encurtar, primeiro só uns segundos por dia.

Repara no Sol ao meio-dia: perto do Trópico de Capricórnio, que passa por São Paulo, ele fica quase exatamente em cima da sua cabeça, e a sua sombra fica quase toda embaixo dos pés.

Bom dia e bom verão. ☀️

📷 NASA (nascer do Sol fotografado da Estação Espacial Internacional)
`, 'iss-nascer-do-sol-namibia.jpg');

add(21, '11', 'netuno-e-a-grande-mancha-escura', `
Netuno tem os ventos mais rápidos do Sistema Solar.

Nessa foto da Voyager 2, de 1989, aparece a Grande Mancha Escura: uma tempestade do tamanho da Terra, girando na atmosfera azul do planeta. Em volta dela, os ventos passavam de 2 mil km/h, mais que o dobro de um avião a jato.

O curioso é que Netuno fica 30 vezes mais longe do Sol que a Terra e recebe pouquíssima luz e calor. Ninguém sabe direito de onde vem tanta energia pra esses ventos.

E a mancha sumiu: quando o Hubble olhou de novo, anos depois, ela não estava mais lá. Outras manchas apareceram e desapareceram desde então. 🌀

📷 NASA/JPL (sonda Voyager 2)
`, 'netuno-grande-mancha.jpg');

add(21, '1530', 'o-polo-sul-tem-sol-24-horas', `
Enquanto o Brasil tem o dia mais longo do ano, o Polo Sul tem Sol 24 horas por dia.

No Polo Sul, o Sol não se põe do fim de setembro até o fim de março. Ele fica dando voltas no céu, baixinho, sem nunca sumir no horizonte. É o chamado Sol da meia-noite.

Em compensação, de março a setembro é o contrário: meses de noite sem fim.

Tudo isso acontece por causa da inclinação do eixo da Terra, a mesma que faz hoje ser o primeiro dia do verão aqui. Na foto, a Antártida inteira vista de satélite: um continente maior que o Brasil, coberto por uma camada de gelo que em alguns pontos passa de 4 km de espessura. 🧊

📷 NASA (mosaico de satélite da Antártida)
`, 'antartida-satelite.jpg');

add(21, '1930', 'cratera-copernico-na-lua', `
Essa vista parece de um avião sobrevoando montanhas. Mas é a Lua.

É a borda da cratera Copérnico, fotografada por uma sonda em 1966, de lado, quase rente ao chão. A cratera tem 93 km de largura e paredes de mais de 3 km de altura. No meio dela tem montanhas que subiram de volta depois da pancada, como a água que pula quando uma pedra cai num lago.

Quando a NASA divulgou a foto, os jornais chamaram de "a foto do século": foi a primeira vez que as pessoas viram a Lua como uma paisagem, e não como um disco.

Dá pra achar Copérnico com binóculo, como um ponto claro com raios em volta, perto do meio da Lua. 🌕

📷 NASA (sonda Lunar Orbiter 2)
`, 'cratera-copernico.jpg');

// ── terça 22/12 ──────────────────────────────────────────────────────────────
add(22, '07', 'amanha-a-superlua-de-natal', `
Amanhã tem Superlua de Natal: a Lua cheia mais perto da Terra em 2026.

Quarta-feira, dia 23, a Lua fica cheia às 22h28 (horário de Brasília), a 356.729 km da gente. É a Lua cheia mais próxima do ano inteiro.

Como ver:
🌅 Ela nasce por volta das 18h50, no leste, ainda com o céu claro.
🟠 No começo, perto do horizonte, ela parece maior e alaranjada. Esse é o melhor momento pra foto.
🌙 Depois sobe e fica branca, clareando a noite toda.

Não precisa de nada além de um lugar com o horizonte leste livre. E na quinta, véspera de Natal, ela ainda vai estar quase cheia. 🌕

📷 NASA/Goddard (Lua cheia)
`, 'lua-cheia-lro.jpg');

add(22, '11', 'quanto-maior-a-superlua-parece', `
A superlua é mesmo maior? É, mas menos do que parece nas fotos.

A órbita da Lua não é um círculo. Ela chega a uns 356 mil km da Terra e se afasta até uns 406 mil km. Quando a Lua cheia acontece no ponto mais perto, ela fica cerca de 14% maior e uns 30% mais brilhante do que na Lua cheia mais distante.

No céu, a diferença no tamanho é difícil de notar a olho. A que dá pra perceber é o brilho: a noite fica mais clara.

Aquelas fotos com a Lua gigante atrás de um prédio são feitas com lente de zoom de longe. Quanto mais longe o fotógrafo, maior a Lua parece perto do prédio. 📸

📷 NASA (superlua nascendo atrás do Capitólio, em Washington)
`, 'superlua-2017.jpg');

add(22, '1530', 'a-estrela-polar-nao-aparece-no-brasil', `
A Estrela Polar não aparece no céu da maior parte do Brasil.

Ela fica quase em cima do Polo Norte do céu, o ponto em volta do qual tudo parece girar à noite. Daqui do hemisfério sul, esse ponto fica abaixo do horizonte. Só quem está bem ao norte, como no Amapá ou em Roraima, consegue ver ela rasante.

E no Polo Sul do céu não tem nenhuma estrela forte marcando o lugar. Por isso a gente usa o Cruzeiro do Sul: o braço maior dele aponta pra direção do sul.

Na foto, tirada da Estação Espacial com longa exposição, as estrelas viram riscos curvos por causa do movimento. 🌀

📷 NASA (foto de longa exposição feita da Estação Espacial Internacional)
`, 'rastro-estrelas-iss.jpg');

add(22, '1930', 'galaxia-do-charuto', `
Essa galáxia está fabricando estrelas 10 vezes mais rápido que a nossa.

É a Galáxia do Charuto, a uns 12 milhões de anos-luz da Terra. Vista de lado, ela parece um charuto. Uma galáxia vizinha passou perto dela e chacoalhou o gás lá dentro, e isso acendeu uma fábrica de estrelas no centro.

Tem tanta estrela nascendo e explodindo que os ventos saem da galáxia como fumaça, pra cima e pra baixo. São esses jatos avermelhados da foto.

A imagem junta a luz vista por três telescópios espaciais da NASA, cada um enxergando um tipo de luz diferente. 💥

📷 NASA/JPL-Caltech/STScI/CXC (telescópios Spitzer, Hubble e Chandra)
`, 'galaxia-charuto.jpg');

// ── quarta 23/12 ─────────────────────────────────────────────────────────────
add(23, '07', 'hoje-a-superlua-de-natal', `
Hoje à noite tem Superlua de Natal.

A Lua nasce por volta das 18h50 (horário de Brasília), no leste. Ela fica cheia às 22h28, a 356.729 km da Terra: a Lua cheia mais perto de 2026.

O momento mais bonito é logo que ela aparece no horizonte, grande e alaranjada. A cor vem do ar: perto do horizonte a luz atravessa muito mais atmosfera, que filtra o azul e deixa passar o laranja, como no pôr do Sol.

Procura um lugar com o horizonte leste aberto: praia, alto de prédio, campo. E se o céu estiver nublado, amanhã, véspera de Natal, ela ainda vai estar praticamente cheia. 🌕

📷 NASA/Marshall (superlua nascendo em Huntsville, nos EUA, em agosto de 2024)
`, 'superlua-2024.jpg');

add(23, '11', 'a-lua-puxa-o-mar', `
Com a Lua cheia e perto, as marés ficam mais fortes.

A gravidade da Lua puxa a água do mar. Do lado da Terra virado pra Lua a água sobe um pouco, e do lado oposto também. A Terra gira por baixo dessas duas "barrigas" de água, e é por isso que a maré sobe e desce duas vezes por dia.

Na Lua cheia e na Lua nova, o Sol e a Lua ficam alinhados e puxam juntos: são as marés de sizígia, as maiores do mês. Com a Lua perto, como nesta semana, a diferença entre maré alta e baixa fica ainda maior.

Na foto, a câmera de uma sonda a 1,5 milhão de km flagrou a Lua passando na frente da Terra. Repara que o lado dela que aparece é o que a gente nunca vê daqui. 🌊

📷 NASA/NOAA (câmera EPIC do satélite DSCOVR)
`, 'lua-cruza-terra-epic.jpg');

add(23, '1530', 'presente-lua-3d-superlua', `
Hoje tem Superlua. E ela pode morar no seu quarto.

A luminária Lua 3D reproduz as crateras e os mares da Lua de verdade, em relevo. Acesa, ela parece a Lua cheia nascendo. Tem várias cores, controle remoto e base de madeira.

É presente que funciona pra qualquer idade e combina com quem vai sair hoje à noite pra ver a superlua.

O link das 3 lojas (Shopee, Amazon e Mercado Livre) está aqui:
${link('lua3d')}

${AFIL}
#publi
`, 'produto-luminaria-lua.jpg', { publi: 'lua3d' });

add(23, '1930', 'lua-cheia-e-a-pior-hora-pras-crateras', `
Surpresa: a Lua cheia é a pior hora pra ver as crateras.

Na Lua cheia, o Sol bate de frente na Lua, como um flash. Sem sombra, o relevo some e as crateras quase não aparecem. Sobra o contraste entre as partes claras e os mares escuros.

O melhor momento é perto da linha que separa o dia da noite na Lua, quando ela está crescente ou minguante. Ali o Sol bate de lado, as sombras ficam compridas e cada cratera vira um buraco bem marcado, como na foto.

Então hoje vale olhar a Superlua pelo brilho e pela cor no horizonte. E daqui a uma semana, com binóculo, vale olhar de novo pelas crateras. 🌗

📷 NASA (foto feita pela tripulação da Artemis II)
`, 'lua-terminador-artemis.jpg');

// ── quinta 24/12 ─────────────────────────────────────────────────────────────
add(24, '07', 'natal-de-1968-o-lado-oculto-da-lua', `
Na véspera de Natal de 1968, três pessoas viram o lado oculto da Lua com os próprios olhos.

Foi a Apollo 8, a primeira nave tripulada a dar a volta na Lua. Ela entrou em órbita no dia 24 de dezembro. Cada vez que passava atrás da Lua, perdia o contato com a Terra por uns 45 minutos.

Lá atrás, os astronautas viram uma paisagem que nenhum ser humano tinha visto antes: cheia de crateras e quase sem os mares escuros do lado que a gente conhece. É o que aparece nesta foto, feita por eles.

Na mesma viagem eles fizeram a famosa foto da Terra nascendo no horizonte da Lua. 🚀

📷 NASA (foto feita pela tripulação da Apollo 8)
`, 'apollo8-lado-oculto.jpg');

add(24, '11', 'de-um-natal-ao-outro', `
De um Natal até o outro, você vai viajar quase 1 bilhão de quilômetros.

É a volta que a Terra dá em torno do Sol: uns 940 milhões de km por ano, a quase 108 mil km/h. Sem sentir nada, sem cinto de segurança, a gente atravessa o espaço numa velocidade que faria o trajeto São Paulo–Rio em uns 12 segundos.

E não para por aí: o Sol também viaja pela galáxia, levando a Terra junto.

Então, quando alguém disser que você não saiu de casa no Natal, pode responder que andou uns 2,6 milhões de km só hoje. Feliz Natal. 🌍

📷 NASA/DSCOVR EPIC (a Terra inteira fotografada a 1,5 milhão de km)
`, 'terra-epic-inteira.jpg');

add(24, '1530', 'o-aglomerado-arvore-de-natal', `
O céu tem uma árvore de Natal. E ela é feita de estrelas recém-nascidas.

É o Aglomerado Árvore de Natal, a uns 2.500 anos-luz da Terra, na constelação do Unicórnio. Visto num telescópio comum, o grupo de estrelas forma um triângulo, como uma árvore de cabeça pra baixo.

Esta foto, de um telescópio que enxerga luz infravermelha, mostra outra coisa: o gás e a poeira em volta, onde ainda estão nascendo estrelas. Os pontinhos vermelhos e rosados são estrelas bebês, com só alguns milhões de anos. O Sol tem 4,6 bilhões.

Os astrônomos apelidaram essa parte de "floco de neve". Combina com a época. 🎄

📷 NASA/JPL-Caltech (telescópio espacial Spitzer)
`, 'aglomerado-arvore-de-natal.jpg');

add(24, '1930', 'a-lua-da-noite-de-natal', `
Olha pro leste hoje à noite: a Lua de Natal vai estar lá.

Ela ficou cheia ontem, na Superlua, e hoje continua praticamente redonda, 100% iluminada a olho. Nasce por volta das 19h50 (horário de Brasília) e clareia a noite inteira, até o amanhecer.

Natal com Lua cheia não acontece todo ano: a Lua cheia cai em datas diferentes a cada ano, porque o mês da Lua tem 29 dias e meio.

Feliz Natal, de quem passa o ano olhando pro céu com você. 🌕

📷 NASA/Goddard (Lua cheia)
`, 'lua-cheia-natal.jpg');

// grava: acrescenta à fila sem duplicar slug
const F = 'publicador/fb-posts/fila.json';
const fila = JSON.parse(fs.readFileSync(F, 'utf8'));
const ja = new Set(fila.map(p => p.slug));
const novos = P.filter(p => !ja.has(p.slug));
fs.writeFileSync(F, JSON.stringify([...fila, ...novos], null, 2) + '\n');
console.log('novos:', novos.length, '· total:', fila.length + novos.length);
