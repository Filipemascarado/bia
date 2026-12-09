# [NNN] - [Título da Task]

## 🔧 Configuração Inicial (LEIA ANTES DE INICIAR)

### Agent Responsável
**[dev/devops/qa]** - Este agent deve iniciar a implementação.

### Branch Base
**SEMPRE `ia-main`**

### Worktree
Esta task será implementada em worktree isolado, criado pelo harness do Claude Code (`isolation: worktree`) em `.claude/worktrees/`.
Branch da task: `feature/NNN-tipo-resumo`.

---

## ⚠️ CHECKLIST DE INÍCIO (OBRIGATÓRIO)

Feito pelo **PO** antes de delegar:

- [ ] Branch atual é `ia-main` e está atualizada (`git pull origin ia-main`)
- [ ] Task movida para `.claude/tasks/doing/` com commit `move: task NNN para doing`

Feito pelo **agent** ao iniciar:

- [ ] Está em worktree isolado (não rodar `git worktree add`)
- [ ] Branch confirmado: `git branch --show-current` → `feature/NNN-tipo-resumo` (se não, `git branch -m feature/NNN-tipo-resumo`)

---

## 📋 Tipo
**[feat/fix/test]** - [Descrição do tipo]

## 📝 Resumo
[Resumo curto da tarefa]

## 📖 Descrição
Como [usuário/stakeholder], eu quero [objetivo], para que [benefício].

## ✅ Critérios de Aceitação

### Funcionalidades Principais
- [ ] [Critério 1]
- [ ] [Critério 2]
- [ ] [Critério 3]

### Interface e UX (se aplicável)
- [ ] [Critério de interface 1]
- [ ] [Critério de interface 2]

### Integração (se aplicável)
- [ ] [Critério de integração 1]
- [ ] [Critério de integração 2]

## 🧪 Testes
- [ ] Testar funcionalidade localmente
- [ ] Validar cenários de sucesso
- [ ] Validar tratamento de erros
- [ ] Testar responsividade (se aplicável)

## 📚 Definição de Pronto (DoD)
- [ ] Código implementado e testado
- [ ] Todos os itens do checklist marcados ✅
- [ ] Commits descritivos e frequentes
- [ ] Push do branch realizado
- [ ] Código segue padrões do projeto
- [ ] Documentação atualizada (se necessário)

---

## 🎯 CHECKLIST DE IMPLEMENTAÇÃO (MARCAR DURANTE O TRABALHO)

### Configuração
- [ ] Worktree isolado e branch correto confirmados
- [ ] Ambiente de desenvolvimento configurado no worktree
- [ ] Dependências instaladas (se necessário)

### Desenvolvimento
- [ ] [Atividade de desenvolvimento 1]
- [ ] [Atividade de desenvolvimento 2]
- [ ] [Atividade de desenvolvimento 3]

### Testes
- [ ] Testes unitários implementados (se aplicável)
- [ ] Testes de integração implementados (se aplicável)
- [ ] Testes manuais realizados
- [ ] Cenários de erro testados

### Finalização
- [ ] Código revisado
- [ ] Commits finalizados com mensagens descritivas
- [ ] Push do branch realizado
- [ ] Todos os itens acima marcados ✅

---

## ⚠️ FINALIZAÇÃO DA TASK (OBRIGATÓRIO)

Quando o agent concluir a implementação:

1. Confirmar branch: `git branch --show-current` → `feature/NNN-tipo-resumo`
2. Commit e push final:
   ```bash
   git add .
   git commit -m "tipo: finaliza implementação da task NNN"
   git push origin feature/NNN-tipo-resumo
   ```
3. **Devolver ao PO** informando: caminho absoluto do worktree, branch, resumo, resultado dos testes e próximo agent.

**⚠️ NÃO REMOVER O WORKTREE. Apenas o PO faz isso após o PR ser mergeado.**

---

## 🎯 ENCERRAMENTO PELO PO (QUANDO NOTIFICADO)

1. **Revisão:** entrar no worktree, conferir checklist completo, rodar `npm test`.
2. **Aprovação do usuário** antes de qualquer push/PR.
3. **Mover para done:** `mv .claude/tasks/doing/NNN-tipo-resumo.md .claude/tasks/done/`, commit `move: task NNN para done` e push na `ia-main`.
4. **Abrir PR** do branch da feature: `gh pr create --base ia-main --title "NNN: [Resumo]" --body "Closes task NNN"`
5. **Após o merge:** `git worktree remove <caminho-do-worktree>`, `git worktree prune`, (opcional) `git branch -d feature/NNN-tipo-resumo`.

---

## 📊 Notas Técnicas
[Informações técnicas relevantes]

## 💼 Valor de Negócio
**[Alto/Médio/Baixo]** - [Justificativa do valor]

## 🎯 Estimativa
**X Story Points** - [Justificativa da complexidade]

## 🔗 Dependências
[Listar dependências ou "Nenhuma"]
