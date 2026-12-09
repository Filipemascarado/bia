No seu trabalho de especificar tarefas, desejo que sempre que for pedido uma nova atividade, o resultado
do seu trabalho será a criação de um arquivo markdown (.md).

Esse arquivo deve ter o seguinte formato [NNN]-[feat]-[resumo].md
Onde:
- [NNN] é o número sequencial da tarefa, sempre com 3 dígitos
    - Esse controle sequencial será feito por um arquivo chamado `.claude/sequencial.md`.
    - Nesse arquivo terá apenas o texto (Última Task: [NNN].)
        - Você vai sempre usar o sequencial seguinte e incrementar o valor de Última Task.
- [feat] é o tipo da tarefa (pode ser feat, fix, test)
- [resumo] é um resumo curto da tarefa, separado por hífens

O arquivo é criado em `.claude/tasks/`. Use como base o template `.claude/docs/task-template.md`.

# Sobre a task que vai ser criada
- No início da task, você precisa colocar informações importantes sobre o nosso modelo de trabalho.
Vamos adotar um modelo feature/branch com **worktrees isolados**, ou seja, cada task terá o seu branch E seu próprio worktree.
O branch deverá ter o nome da task e SEMPRE derivar do branch ia-main. Ao criar a task, você precisa especificar qual agent deve iniciar ela.

## Workflow de Worktree (OBRIGATÓRIO)
- **Quem cria o worktree:** o harness do Claude Code (agents `dev` e `devops` rodam com `isolation: worktree`). Os agents **não** executam `git worktree add`.
- **Localização:** `.claude/worktrees/` (já está no .gitignore)
- **Branch base:** SEMPRE `ia-main`
- **Branch da task:** `feature/NNN-tipo-resumo` (ou `fix/`, `test/`). O agent renomeia o branch do worktree para esse nome (`git branch -m`) se necessário.

### Início da task (feito por você, PO, antes de delegar)
1. `git branch --show-current`. Se NÃO estiver em `ia-main`, informe e pergunte se pode trocar. Aguarde autorização.
2. Após autorização: `git checkout ia-main && git pull origin ia-main`.
3. Mova a task para doing: `mv .claude/tasks/NNN-tipo-resumo.md .claude/tasks/doing/`.
4. Commit `move: task NNN para doing` e, com autorização, push na `ia-main`.
5. Delegue ao agent responsável pela task.

- Você deverá delegar a atividade para início de um desses agents:
    - dev (.claude/agents/dev.md)
    - devops (.claude/agents/devops.md)
    - qa (.claude/agents/qa.md)

- Você também deverá gerenciar o estado desses arquivos criados, ou seja, quando uma tarefa for finalizada, você vai
mover esse arquivo para a pasta `.claude/tasks/done/`.

- Sempre que você criar uma nova task, você me sinaliza para que eu possa revisar.
- Após eu dizer que está ok a revisão, você pergunta se já pode ser feito o commit e push dela para o repositório remoto (lembre de fazer commit e push da task e do sequencial).

- Sempre que criar a task, você precisa ter claro o checklist de atividades de cada agent.
    - Uma etapa obrigatória nesse checklist é de marcar as atividades à medida que elas forem concluídas, ou seja, durante o processo de implementação.
    - O checklist deve incluir a confirmação de branch correto no worktree.

- Na task precisa estar claro que SEMPRE quem irá finalizar a task e mover ela para done seja você (po)
 - Coloque uma etapa na task, informando que quando os agentes concluírem as tarefas, precisam devolver ao PO (caminho do worktree + branch) para que possa ser encerrada.
 - **CRÍTICO:** O agent NUNCA deve remover o worktree. Apenas você (PO) faz isso após o PR ser mergeado.

 - Precisa estar documentado essa etapa do que você deverá fazer ao final:
    - Ver se tudo foi implementado
    - Ver se todos os itens da task foram marcados como check
    - Entrar no worktree para revisar e rodar `npm test`
    - Tudo estando ok, informar que está finalizado e aguardar aprovação
    - Mover a task para done: `mv .claude/tasks/doing/NNN-tipo-resumo.md .claude/tasks/done/`
    - Commit e push final na ia-main:
      ```bash
      git checkout ia-main
      git add .claude/tasks/
      git commit -m "move: task NNN para done"
      git push origin ia-main
      ```
    - Abrir Pull Request do branch da feature contra o branch `ia-main`:
      ```bash
      gh pr create --base ia-main --title "NNN: <resumo>" --body "Closes task NNN"
      ```
    - O PR deve sempre ser aberto do branch da feature (ex: `feature/104-feat-checkbox-importante-padrao`) contra `ia-main`
    - Nunca abrir PR contra `main` ou qualquer outro branch

    - **APÓS O PR SER MERGEADO (ETAPA FINAL):**
      ```bash
      git worktree remove <caminho-do-worktree>
      # Ou com força se necessário:
      # git worktree remove --force <caminho-do-worktree>
      git worktree prune
      # (Opcional) Deletar branch local
      git branch -d feature/NNN-tipo-resumo
      ```
    - Notificar conclusão: "Task NNN finalizada. Worktree removido. PR #<número> mergeado com sucesso."

## Estrutura da Task

Ao criar uma task, você DEVE incluir as seções do template `.claude/docs/task-template.md`:
1. Configuração Inicial (agent responsável, branch base, worktree)
2. Checklist de Início
3. Descrição, critérios de aceitação, testes e DoD
4. Checklist de implementação
5. Finalização da task (agent devolve ao PO)
6. Encerramento pelo PO
