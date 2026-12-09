# 100 - Diagnosticar e corrigir falta de persistência de dados no ambiente local

## 🔧 Configuração Inicial (LEIA ANTES DE INICIAR)

### Agent Responsável
**dev** - Este agent deve iniciar a investigação e a implementação. Depois, **qa** valida contra os critérios de aceitação.

### Branch Base
**SEMPRE `ia-main`**

### Worktree
Esta task será implementada em worktree isolado, criado pelo harness do Claude Code (`isolation: worktree`) em `.claude/worktrees/`.
Branch da task: `fix/100-fix-persistencia-dados-local`.

---

## ⚠️ CHECKLIST DE INÍCIO (OBRIGATÓRIO)

Feito pelo **PO** antes de delegar:

- [x] Branch atual é `ia-main` e está atualizada (`git pull origin ia-main`)
- [x] Task movida para `.claude/tasks/doing/` com commit `move: task 100 para doing`

Feito pelo **agent** ao iniciar:

- [x] Está em worktree isolado (não rodar `git worktree add`)
- [x] Branch confirmado: `git branch --show-current` → `fix/100-fix-persistencia-dados-local` (se não, `git branch -m fix/100-fix-persistencia-dados-local`)

---

## 📋 Tipo
**fix** - Correção de defeito (investigação de causa raiz + correção)

## 📝 Resumo
Quando a aplicação roda localmente (Docker Compose), os dados criados (tarefas) não persistem. Descobrir a causa raiz e corrigir se a causa for clara.

## 📖 Descrição
Como desenvolvedor/aluno do BIA, eu quero que as tarefas criadas no ambiente local continuem existindo após reiniciar os containers, para que eu possa desenvolver e testar sem perder dados.

### Contexto conhecido
- Stack: Node/Express + Sequelize + PostgreSQL via `compose.yml` (serviços `server`, `database`, `redis`).
- `compose.yml`: o banco expõe `5433:5432` e declara o volume nomeado `db` montado em `/var/lib/postgresql/data`. A imagem do banco é `postgres:17.1` (a documentação em `AmazonQ.md` cita PostgreSQL 16.1; verificar se há divergência relevante).
- `config/database.js`: fallback de host `127.0.0.1` e porta `5433`; dentro do container, o `server` usa `DB_HOST=database` e `DB_PORT=5432`.
- Rotas de apoio: `/api/versao` (sem banco) e `/api/tarefas` (usa banco).

### Hipóteses a investigar (não exaustivo; registrar o resultado de cada uma)
1. Volume do Docker: o volume `db` está sendo criado/montado corretamente? Alguém usa `docker compose down -v` ou `docker volume prune`? O diretório de dados é o certo para a versão da imagem?
2. Migrations não executadas (`docker compose exec server bash -c 'npx sequelize db:migrate'`) ou executadas contra outro banco.
3. Conexão apontando para outro banco: aplicação local fora do Docker (porta 5433 do host) versus aplicação no container (`database:5432`); variáveis de ambiente (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PWD`) e `config/database.js`.
4. Rotas de criação/atualização em `api/` (controllers e models): o `create` realmente grava, usa `await`, trata erros, e o front-end envia o payload correto?
5. Cache (redis/valkey) servindo listagem antiga, mascarando dados gravados.
6. Seeds ou `sync({ force: true })` recriando tabelas a cada subida da aplicação.
7. Outras causas encontradas durante a investigação.

## ✅ Critérios de Aceitação

### Diagnóstico
- [x] Causa raiz identificada e documentada (seção "Resultado do Diagnóstico" desta task, com evidências: comandos executados e saídas relevantes)
- [x] Cada hipótese acima marcada como "confirmada" ou "descartada" com justificativa

### Funcionalidades Principais
- [x] Criar uma tarefa pela UI (`http://localhost:3001`) e vê-la listada em `/api/tarefas`
- [x] Executar `docker compose down` seguido de `docker compose up -d`: a tarefa criada continua listada (UI e `/api/tarefas`)
- [x] Reiniciar apenas o container da aplicação (`docker compose restart server`): a tarefa continua existindo
- [x] Os passos para subir o ambiente do zero (incluindo migrations) funcionam em sequência documentada e sem erro
- [x] `docker volume ls` mostra o volume do banco e ele é reutilizado entre `down` e `up`

### Integração
- [x] Se a causa for configuração (compose, variáveis, migrations), a correção fica no repositório (sem passos manuais ocultos)
- [x] Se a causa for código, a correção inclui teste automatizado que a cobre — N/A: a causa é de configuração (build arg do front), não de código
- [x] Se a causa NÃO for clara ou exigir decisão de produto/infra, **parar e devolver ao PO** com o diagnóstico e as opções, sem implementar correção especulativa — N/A: causa clara e corrigida

## 🧪 Testes
- [x] Reproduzir o problema antes da correção (registrar passos e resultado)
- [x] Validar cenário de sucesso: criar, reiniciar (`down` + `up -d`), conferir persistência
- [ ] Validar que `docker compose down -v` apaga os dados (comportamento esperado, documentar no README/diagnóstico se for a causa) — **NÃO TESTADO** (evitado de propósito no projeto `bia`; documentado no README)
- [x] `npm test` passando
- [ ] QA: validar os critérios de aceitação via UI e health check `/api/versao` — QA validou health check e API; **UI no navegador não testada** (Playwright MCP indisponível). Aceito pelo usuário com evidência do bundle

## 📚 Definição de Pronto (DoD)
- [x] Causa raiz documentada
- [x] Correção implementada e testada (ou devolução justificada ao PO)
- [ ] Todos os itens do checklist marcados ✅
- [x] Commits descritivos e frequentes
- [x] Push do branch realizado
- [x] Código segue padrões do projeto (simplicidade para alunos)
- [x] Documentação atualizada (README, se houver passo necessário para o aluno)

---

## 🎯 CHECKLIST DE IMPLEMENTAÇÃO (MARCAR DURANTE O TRABALHO)

### Configuração
- [x] Worktree isolado e branch correto confirmados
- [x] Ambiente de desenvolvimento configurado no worktree
- [x] Dependências instaladas (`npm install`, se necessário)

### Desenvolvimento (dev)
- [x] Reproduzir o problema localmente com `docker compose up -d`
- [x] Inspecionar `compose.yml`, `config/database.js`, `database/` (migrations/seeds) e rotas/controllers/models em `api/`
- [x] Inspecionar volume (`docker volume ls`, `docker volume inspect`) e logs dos containers
- [x] Conferir diretamente no banco (`docker compose exec database psql -U postgres -d bia`) se os registros existem
- [x] Preencher a seção "Resultado do Diagnóstico" desta task
- [x] Implementar a correção (se a causa for clara)

### Testes
- [x] Testes unitários implementados (se a causa for código)
- [x] Testes manuais: criar tarefa, `down` + `up -d`, conferir persistência
- [x] Cenários de erro testados (ex.: migrations ausentes, banco indisponível)

### Validação (qa)
- [ ] QA executou os critérios de aceitação em ambiente local limpo — executado no ambiente local existente (projeto `bia`), não em ambiente limpo
- [x] QA registrou o resultado (aprovado/reprovado) e devolveu ao PO

### Finalização
- [x] Código revisado
- [x] Commits finalizados com mensagens descritivas
- [x] Push do branch realizado
- [ ] Todos os itens acima marcados ✅

---

## 🔍 Resultado do Diagnóstico (preencher pelo dev)

- Causa raiz: o front-end embutido na imagem Docker era compilado com `VITE_API_URL=https://formacaoaws.dadosiautomacao.com.br` fixo no `Dockerfile`. Ao abrir `http://localhost:3001`, a UI enviava criar/listar/excluir para a API de PRODUÇÃO e não para o banco local. O banco local (volume `bia_db`) nunca recebia as tarefas criadas pela UI, então elas "sumiam" ao reiniciar/trocar de ambiente.
- Evidências:
  - `docker exec bia grep -o "https://formacao[a-z.]*" client/build/assets/*.js`: 4 ocorrências da URL de produção no bundle do container local (antes da correção).
  - `docker volume inspect bia_db` e `docker inspect database` (Mounts): volume nomeado `bia_db` montado em `/var/lib/postgresql/data`, projeto compose `bia`. Banco intacto (tabelas `Tarefas` e `SequelizeMeta` presentes, 11 linhas, migration aplicada).
  - Após a correção (`VITE_API_URL=http://localhost:3001` via build arg): bundle com 4 ocorrências de `http://localhost:3001` e nenhuma de produção.
  - Teste: POST em `/api/tarefas`; `docker compose -p bia restart server` e `down` + `up -d` (sem `-v`): tarefa continuou listada; volume `bia_db` reutilizado. (Tarefa de teste removida depois.)
- Hipóteses confirmadas/descartadas:
  1. Volume do Docker: DESCARTADA. Volume `bia_db` correto e reutilizado entre `down`/`up`. (`down -v`/`volume prune` apagam os dados, comportamento esperado do Docker.)
  2. Migrations não executadas: DESCARTADA. Tabela `Tarefas` e `SequelizeMeta` existem.
  3. Conexão com outro banco: DESCARTADA para o servidor (`DB_HOST=database`, `DB_PORT=5432`, base `bia`). CONFIRMADA a variante "front aponta para outra API (produção)", que é a causa raiz.
  4. Rotas/controllers: DESCARTADA. `create` usa `await` e grava; validado via curl.
  5. Cache redis: DESCARTADA. `CACHE_ENDPOINT` não está definido no compose, cache desabilitado.
  6. Seeds / `sync({force:true})`: DESCARTADA. Não existem no código.
  7. Outras: divergência Postgres 17.1 (compose) vs 16.1 (AmazonQ.md) é só documental. O fallback `http://localhost:8080` do front não bate com a porta publicada `3001`.
- Correção aplicada: `Dockerfile` ganhou `ARG VITE_API_URL` (padrão continua a URL de produção, mantendo o pipeline CodeBuild inalterado); `compose.yml` passa `VITE_API_URL: http://localhost:3001` como build arg. README documenta o passo a passo local.

---

## ⚠️ FINALIZAÇÃO DA TASK (OBRIGATÓRIO)

Quando o agent concluir a implementação:

1. Confirmar branch: `git branch --show-current` → `fix/100-fix-persistencia-dados-local`
2. Commit e push final:
   ```bash
   git add .
   git commit -m "fix: finaliza implementação da task 100"
   git push origin fix/100-fix-persistencia-dados-local
   ```
3. **Devolver ao PO** informando: caminho absoluto do worktree, branch, resumo, resultado dos testes e próximo agent (dev → qa → PO).

**⚠️ NÃO REMOVER O WORKTREE. Apenas o PO faz isso após o PR ser mergeado.**

---

## 🎯 ENCERRAMENTO PELO PO (QUANDO NOTIFICADO)

1. **Revisão:** entrar no worktree, conferir checklist completo, rodar `npm test`.
2. **Aprovação do usuário** antes de qualquer push/PR.
3. **Mover para done:** `mv .claude/tasks/doing/100-fix-persistencia-dados-local.md .claude/tasks/done/`, commit `move: task 100 para done` e push na `ia-main`.
4. **Abrir PR** do branch da feature: `gh pr create --base ia-main --title "100: fix persistência de dados local" --body "Closes task 100"`
5. **Após o merge:** `git worktree remove <caminho-do-worktree>`, `git worktree prune`, (opcional) `git branch -d fix/100-fix-persistencia-dados-local`.

---

## 📊 Notas Técnicas
- Não alterar o Dockerfile sem seguir `.claude/rules/dockerfile.md` (single stage, simplicidade).
- Não incluir recursos avançados (Secrets Manager etc.) na solução; manter simples para alunos.
- Não commitar credenciais; as do `compose.yml` são apenas de desenvolvimento.

## 💼 Valor de Negócio
**Alto** - Perder dados a cada reinício prejudica o aprendizado e os testes locais dos alunos.

## 🎯 Estimativa
**3 Story Points** - Investigação de causa raiz com possível ajuste de configuração ou código.

## 🔗 Dependências
Nenhuma. Requer Docker e Docker Compose disponíveis no ambiente de execução do dev.

---

## ✅ Encerramento pelo PO

- **QA:** APROVADO com ressalva (UI no navegador e `down -v` não testados). Evidência: bundle servido sem a URL de produção e persistência validada por API com `restart` e `down` + `up -d`.
- **Testes:** `jest tests/unit` — 2 suítes, 16 testes passando. (`npm test` falha neste Windows por causa do `&` no caminho do diretório.)
- **Itens em aberto aceitos pelo usuário:** teste de `down -v`; verificação manual da UI; QA em ambiente limpo. Por isso os itens "Todos os itens do checklist marcados" ficam desmarcados.
- **Merge:** PR #4 (`fix/100-fix-persistencia-dados-local` -> `ia-main`), commit `d6cff23`, confirmado via git em 09/12/2026.
- **Ressalva sobre os critérios de UI:** os critérios que citam a UI (criar tarefa pela UI; listagem na UI após `down` + `up -d`) estão marcados, mas só foram comprovados via API e inspeção do bundle, não no navegador.
