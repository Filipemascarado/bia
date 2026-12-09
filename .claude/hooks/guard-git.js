#!/usr/bin/env node
// Hook PreToolUse (Bash): protege o fluxo ia-main <- feature/*.
// Bloqueia (exit 2) push para main, force push e PR com base diferente de ia-main.
// Lê o JSON do hook via stdin e inspeciona tool_input.command.

let raw = '';
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  let cmd = '';
  try {
    cmd = (JSON.parse(raw).tool_input || {}).command || '';
  } catch {
    process.exit(0);
  }

  const block = (msg) => {
    process.stderr.write(`[guard-git] Bloqueado: ${msg}\n`);
    process.exit(2);
  };

  // Analisa cada comando de uma linha encadeada (&&, ;, |)
  for (const part of cmd.split(/&&|\|\||;|\|/)) {
    const c = part.trim();

    if (/^git\s+push\b/.test(c)) {
      if (/(--force\b|--force-with-lease\b|\s-f\b)/.test(c)) {
        block('git push com --force não é permitido neste projeto.');
      }
      // `main` como destino (main, :main, +main, refs/heads/main), sem casar `ia-main`
      if (/(^|[\s:+'"]|refs\/heads\/)main($|[\s:'"])/.test(c)) {
        block('push para `main` não é permitido. O fluxo usa feature/* -> ia-main.');
      }
    }

    if (/^gh\s+pr\s+create\b/.test(c)) {
      const base = c.match(/--base[=\s]+(\S+)/) || c.match(/\s-B[=\s]+(\S+)/);
      if (!base || base[1].replace(/['"]/g, '') !== 'ia-main') {
        block('PR deve ser aberto com `--base ia-main` (nunca contra main).');
      }
    }
  }
  process.exit(0);
});
