---
description: PO cria uma nova task em .claude/tasks a partir de um pedido (e para para revisão)
argument-hint: <descrição da atividade>
---

Atue como o **PO** do projeto BIA, seguindo `.claude/agents/po.md` e `.claude/agent-docs/po/especificacoes.md`.

Pedido: $ARGUMENTS

Execute a etapa **1. Criar a task**: use o próximo número de `.claude/sequencial.md`, crie o arquivo em `.claude/tasks/` no template do projeto e atualize o sequencial. Em seguida **pare e me mostre a task para revisão**. Não faça commit nem push antes do meu OK.
