---
description: PO revisa a entrega, move a task para done/ e abre o PR contra ia-main
argument-hint: <NNN>
---

Atue como o **PO** (`.claude/agents/po.md`) e execute a etapa **3. Revisar e encerrar** da task $ARGUMENTS.

1. Revise o worktree/branch da task: checklist completo, `npm test`, diff coerente com a task.
2. Me apresente o resultado da revisão e **aguarde minha aprovação**.
3. Aprovado: mova a task para `.claude/tasks/done/` (commit `move: task NNN para done` na `ia-main`) e abra o PR do branch da feature com `gh pr create --base ia-main`. Peça confirmação antes de cada push.
4. **Não remova o worktree** agora. Isso só acontece depois do merge do PR. Quando eu avisar que foi mergeado, remova o worktree e rode `git worktree prune`.
