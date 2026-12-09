# Pipeline de agents — Claude Code

Ambiente **autossuficiente**: tudo que os agents usam está dentro de `.claude/` (e do `CLAUDE.md`, que importa as rules daqui).
Nada neste diretório lê ou grava em outras pastas de agents.

## Estrutura
```
.claude/
├── agents/            # po.md, dev.md, devops.md, qa.md (frontmatter YAML + prompt)
├── agent-docs/        # instruções complementares por agent
│   ├── po/especificacoes.md
│   └── dev/instrucoes.md
├── rules/             # infraestrutura.md, pipeline.md, dockerfile.md
├── docs/task-template.md
├── tasks/             # tasks novas; doing/ e done/
├── sequencial.md      # controle do número da task
├── commands/          # /nova-task, /rodar-task, /fechar-task
├── hooks/guard-git.js # proteção de git/PR
├── worktrees/         # criados pelo harness (ignorado no git)
└── settings.json
```

| Papel | Arquivo | Worktree isolado |
|---|---|---|
| PO / orquestrador | `agents/po.md` | não (usa a sessão principal) |
| Dev | `agents/dev.md` | sim |
| DevOps | `agents/devops.md` | sim |
| QA | `agents/qa.md` | não (trabalha no worktree que o PO informa) |

## Como usar
```
claude --agent po          # sessão principal vira o PO
/nova-task <pedido>        # PO cria a task e para para sua revisão
/rodar-task 100            # despacha dev -> qa -> devops (várias: /rodar-task 100 101, em paralelo se independentes)
/fechar-task 100           # revisão do PO, task -> done/, PR contra ia-main
```

## Numeração
`sequencial.md` começa em `099`, portanto a primeira task é `100`. Isso evita colisão de nomes de branch
(`feature/NNN-...`) com tasks criadas por outras ferramentas no mesmo repositório.

## Proteções
- `hooks/guard-git.js` (PreToolUse/Bash) bloqueia push para `main`, `--force` e PR com base diferente de `ia-main`.
- Push na `ia-main`, abertura de PR e remoção de worktree exigem aprovação do usuário (regra do PO).
- Só o PO remove worktrees, depois do merge.

## CI (`.github/workflows`)
- `testes-pr.yml`: `npm test` em PRs para `ia-main`.
- `claude-review.yml`: revisão automática do PR. Requer o secret `ANTHROPIC_API_KEY` e o GitHub App do Claude.

## Notas
- Agents são `.md` com frontmatter YAML; MCPs ficam no frontmatter de cada agent.
- Subagents não chamam outros subagents: o encadeamento é feito pelo PO.
