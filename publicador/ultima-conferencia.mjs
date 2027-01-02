// ultima-conferencia.mjs — imprime ULTIMA_CONFERENCIA=<hora> da última vez que o passo da fila REALMENTE rodou.
// Lê o histórico do próprio workflow saude.yml; não guarda arquivo nem faz commit.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const PASSO = 'Ficou algum post pra trás?';
export function inicioDoPasso(jobs) {
  for (const j of jobs || []) {
    const p = (j.steps || []).find(s => s.name === PASSO && ['success', 'failure'].includes(s.conclusion));
    if (p?.started_at) return p.started_at;
  }
  return null;
}

async function main() {
  const { GITHUB_API_URL = 'https://api.github.com', GITHUB_REPOSITORY, GITHUB_RUN_ID, GH_TOKEN } = process.env;
  const le = async c => {
    const r = await fetch(`${GITHUB_API_URL}/repos/${GITHUB_REPOSITORY}/actions/${c}`, {
      headers: { Authorization: `Bearer ${GH_TOKEN}`, Accept: 'application/vnd.github+json' },
    });
    if (!r.ok) throw new Error(`GitHub respondeu ${r.status} em ${c}`);
    return r.json();
  };
  const { workflow_runs } = await le('workflows/saude.yml/runs?branch=main&status=completed&per_page=10');
  for (const run of workflow_runs.filter(r => String(r.id) !== String(GITHUB_RUN_ID))) {
    const quando = inicioDoPasso((await le(`runs/${run.id}/jobs`)).jobs);
    if (quando) { console.log(`ULTIMA_CONFERENCIA=${quando}`); return; }
  }
  console.error('nenhuma conferência anterior encontrada');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
