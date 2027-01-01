// envio-seguro.mjs — manda um post pro Instagram tentando de novo SEM risco de sair em dobro.
//
// POR QUE EXISTE (01/01/2027): de ago a dez/2026 a fila juntou 14 Stories "falhou", quase todos com
// "Mídia não encontrada". O robô criava a foto na Meta e mandava publicar no mesmo segundo, antes de
// ela ficar pronta (só vídeo e carrossel esperavam). E não tentava de novo.
//
// A publicação tem duas partes: (1) criar o container, que ninguém vê, e (2) media_publish, que põe no ar.
// - Erro na parte 1: nada foi ao ar. Tentar de novo é sempre seguro (erro.antesDePublicar = true).
// - Erro na parte 2: pode ter ido ao ar. Antes de repetir, pergunta à Meta o estado do container:
//   PUBLISHED = está no ar. Só repete (o MESMO container, nunca outro) se as três coisas baterem: a Meta
//   recusou com todas as letras, o container segue FINISHED e o post não aparece no perfil.
//   Qualquer outra coisa = dúvida, e na dúvida não repete.

const antes = msg => Object.assign(new Error(msg), { antesDePublicar: true });
const texto = e => String(e?.message || e).slice(0, 300);

// post(caminho, params) e estado(idContainer) -> {status_code} vêm de fora para dar para testar sem a Meta.
export function criaEnvio({ post, estado, dorme, log = console.error }) {
  async function criaContainer(params, rotulo = 'container') {
    let erro;
    for (const espera of [0, 15000, 45000]) {
      if (espera) await dorme(espera);
      try {
        const r = await post('media', params);
        if (r.id) return r.id;
        erro = r.error?.message || JSON.stringify(r).slice(0, 200);
      } catch (e) { erro = texto(e); }
      log(`  ${rotulo} recusado, nada foi ao ar: ${erro}`);
    }
    throw antes(`${rotulo}: ${erro}`);
  }

  async function esperaPronto(id, { voltas = 24, intervalo = 5000 } = {}) {
    let ultimo = '?', respondeu = false;
    for (let i = 0; i < voltas; i++) {
      try {
        const s = (await estado(id)).status_code;
        if (s) respondeu = true;
        ultimo = s || '?';
      } catch (e) { ultimo = texto(e); }
      if (ultimo === 'FINISHED') return;
      if (ultimo === 'ERROR' || ultimo === 'EXPIRED') throw antes(`processamento falhou (${ultimo})`);
      await dorme(intervalo);
    }
    // A Meta não informou o estado nenhuma vez: segue e publica, como o robô sempre fez. Travar aqui
    // faria todo post parar de sair por causa de uma consulta quebrada.
    if (!respondeu) { log(`  a Meta não informou o estado da mídia (${ultimo}); publicando mesmo assim`); return; }
    throw antes(`tempo esgotado esperando a mídia ficar pronta (${ultimo})`);
  }

  // Devolve o id do post, ou null quando a Meta confirma que publicou mas não disse o id.
  // jaNoAr() procura o post no perfil: devolve o id, null se não achou, e lança erro se não deu para olhar.
  async function publicaContainer(id, jaNoAr) {
    let erro;
    for (let t = 0; t < 3; t++) {
      let recusou = false;
      try {
        const r = await post('media_publish', { creation_id: id });
        if (r.id) return r.id;
        recusou = Boolean(r.error);
        erro = JSON.stringify(r).slice(0, 400);
      } catch (e) { erro = texto(e); }
      log(`  publish respondeu com erro (${t + 1}/3): ${erro}`);
      let s = '?';
      for (let i = 0; i < 6; i++) {
        await dorme(10000);
        try { s = (await estado(id)).status_code || '?'; } catch { s = '?'; }
        if (s === 'PUBLISHED' || s === 'FINISHED') break;
      }
      if (s === 'PUBLISHED') return null;
      if (s !== 'FINISHED' || !recusou) break;   // dúvida: não repete
      try {
        const achado = await jaNoAr();
        if (achado) return achado;
      } catch (e) { log(`  não deu para olhar o perfil, não repete: ${texto(e)}`); break; }
    }
    throw new Error(`publish: ${erro}`);
  }

  return { criaContainer, esperaPronto, publicaContainer };
}

// O Story que entrou no ar depois do início desta tentativa (Story não tem legenda para comparar).
export function achaStory(stories, desdeMs) {
  const s = (stories || []).filter(x => Date.parse(x.timestamp) >= desdeMs)
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))[0];
  return s ? s.id : null;
}

// Falhou antes de ir ao ar e ainda está perto da hora: fica "agendado" e a próxima rodada (15 min) tenta.
export const JANELA_NOVA_TENTATIVA_MS = 45 * 60 * 1000;
export const tentaNaProxima = (erro, quando, agora = Date.now()) =>
  Boolean(erro?.antesDePublicar) && agora - Date.parse(quando) < JANELA_NOVA_TENTATIVA_MS;
