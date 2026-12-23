// resposta-meta.mjs — lê as respostas da Meta sem confundir "resposta quebrada" com "post não saiu".

// Mostra o começo do texto no erro: o "Unexpected non-whitespace character" puro não diz nada.
export async function leJson(r) {
  const texto = await r.text();
  try {
    return JSON.parse(texto);
  } catch {
    throw new Error(`resposta da Meta não é JSON (HTTP ${r.status}): ${texto.slice(0, 250)}`);
  }
}

const limpa = t => String(t || '').replace(/\s+/gu, ' ').trim();

// Procura, nos posts recentes da conta, o que tem a MESMA legenda e saiu depois do início da tentativa.
// Sem legenda não dá pra ter certeza, então não afirma nada.
export function achaPublicado(posts, legenda, desdeMs) {
  const alvo = limpa(legenda);
  if (!alvo) return null;
  const p = (posts || []).find(x => limpa(x.caption) === alvo && Date.parse(x.timestamp) >= desdeMs - 60000);
  return p ? p.id : null;
}
