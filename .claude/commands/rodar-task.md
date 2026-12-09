---
description: Despacha uma ou mais tasks aprovadas para os agents (dev → qa → devops) em worktrees isolados
argument-hint: <NNN> [NNN ...]
---

Atue como o **PO/orquestrador** (`.claude/agents/po.md`) e execute a etapa **2. Despachar** para as tasks: $ARGUMENTS

Para cada número, localize `.claude/tasks/NNN-*.md` (ou em `doing/`). Garanta que estamos na `ia-main` atualizada, mova a task para `doing/` e delegue ao agent indicado nela.

- Com **mais de uma task**, verifique se são independentes (não alteram os mesmos arquivos). Se forem, delegue **em paralelo** (várias chamadas Agent na mesma resposta), cada uma em seu worktree. Se houver conflito provável, rode em sequência e avise por quê.
- Depois de cada agent, encadeie o próximo da task passando o **caminho do worktree** (dev → qa → devops, quando aplicável). Se o QA reprovar, devolva ao dev com o relatório.
- Ao final, apresente por task: branch, worktree, resultado do QA e pendências. **Não** faça push na `ia-main`, abra PR nem encerre a task sem minha aprovação. Para isso use `/fechar-task`.
