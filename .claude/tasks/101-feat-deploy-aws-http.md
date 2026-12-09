# 101 - Lançar a BIA na AWS por HTTP (ECS com EC2, sem ALB)

## Configuração Inicial (LEIA ANTES DE INICIAR)

### Agent Responsável
**devops** - Este agent inicia a implementação. Depois do lançamento, o **qa** valida o acesso HTTP.

### Branch Base
**SEMPRE `ia-main`**

### Worktree
Task implementada em worktree isolado, criado pelo harness do Claude Code (`isolation: worktree`) em `.claude/worktrees/`.
Branch da task: `feature/101-feat-deploy-aws-http`.

---

## BLOQUEIO ATUAL - não iniciar antes de resolver

- O acesso AWS desta task é pelo profile `fundamentos`: `aws login --profile fundamentos --region us-east-1`.
- A máquina de trabalho é **Windows**, não a EC2 `bia-dev`. Portanto não há role de instância nesta máquina.
- O login **ainda não funciona**: falha com `CERTIFICATE_VERIFY_FAILED`, porque a rede corporativa faz inspeção HTTPS (Netskope).

**Quem resolve é o usuário** (nenhum agent). Ele informou que o login pode ser resolvido e que a empresa permite acessar a conta desta máquina:

- [ ] CA corporativa configurada para a AWS CLI (com apoio da TI, se preciso)
- [x] Confirmado pelo usuário que a política da empresa permite acessar essa conta AWS a partir desta máquina
- [ ] `aws login --profile fundamentos --region us-east-1` executado com sucesso pelo próprio usuário

Regras para os agents:

- **Não** mexer em configuração de certificados, não contornar o bloqueio e **não desligar a verificação TLS** (nada de `--no-verify-ssl`, `NODE_TLS_REJECT_UNAUTHORIZED=0`, `strict-ssl false` ou equivalentes).
- Se o login falhar ou a sessão expirar, parar e devolver ao PO.

### Uso do profile
O `.claude/agents/devops.md` não define profile. Nesta task:

- Todo comando AWS CLI executado no Windows usa `--profile fundamentos --region us-east-1`. Na `bia-dev`, o acesso é pela role da instância.
- Primeiro comando: `aws sts get-caller-identity --profile fundamentos`. Mostrar a conta ao usuário e confirmar que é a dele. **Esse ID é o único a ser usado** (ECR, ARNs, imagem).
- O MCP `aws-mcp` do agent não recebe o profile na configuração atual. **Não usar** para esta task.
- Nunca usar `aws configure` com chaves estáticas nem gravar credenciais em arquivos.

---

## Inventário inicial (CloudShell, us-east-1, 2026-12-09)

Execução da task: Claude Code **na `bia-dev`** (role `role-acesso-ssm`). Nela não se usa `--profile fundamentos` nem `aws login`; esse bloqueio vale só para o Windows.

| Item | Situação | Ação na task |
|---|---|---|
| Conta | `072875453389` (inventário feito como root) | Confirmar com `sts get-caller-identity` |
| `bia-dev` | `t3.micro`, `us-east-1a`, `role-acesso-ssm`, SG `bia-dev` (3001 aberta). Ligada pelo usuário após o inventário | Verificar Docker |
| `bia-web` | 80 aberta para `0.0.0.0/0` | Reaproveitar |
| `bia-db` | 5432 a partir de `bia-dev` e `bia-ec2` | Incluir `bia-web` ("acesso vindo de bia-web") |
| Roles | `ecsInstanceRole`, `ecsTaskExecutionRole`, `role-acesso-ssm` (ECR PowerUser, EC2, ECS, RDS, SSM) | Reaproveitar |
| ECR | repositório `bia` | Reaproveitar |
| RDS | nenhuma instância | Criar |
| ECS | `cluster-bia-alb` com `service-bia-alb` e `service-bia-alb-dev`; `task-def-bia` (revisões 2 a 6) | Criar `cluster-bia` e `service-bia`; não alterar o `cluster-bia-alb` |
| Rede | VPC default `vpc-00d1c82d420be6d4a` | Usar a zona A |

Não verificado: load balancers, NAT gateways e Elastic IPs (possível cobrança).

---

## Decisões do usuário

Estas respostas definem o escopo. **Não são aprovação para executar**: as paradas e confirmações da task continuam valendo.

| Tema | Decisão |
|---|---|
| Conta AWS | A `072875453389`, fixa no repositório, **é do usuário** (correção dele à resposta anterior). Confirmar com `sts get-caller-identity` antes de usar |
| Banco | Não há RDS. Criar um, o mais simples possível, para teste (exceção autorizada à rule "não criar RDS") |
| Cluster | Uma única EC2 `t3.micro`, minimum healthy 0% e maximum 100% (indisponibilidade curta aceita), sem ALB |
| Acesso | Porta 80 aberta para `0.0.0.0/0`, sem Elastic IP |
| Build | Na `bia-dev` |
| `strict-ssl false` | Remover do `Dockerfile` (usuário respondeu "acredito que sim": confirmar depois da explicação) |
| Pipeline | Fora do escopo. **Não alterar o `buildspec.yml`** |

### Pendente
- [ ] Usuário aceita os custos (EC2, IPv4 público, RDS, ECR). **Sem esse OK, nenhum recurso é criado**
- [ ] Usuário confirma a remoção do `strict-ssl false` depois de receber a explicação

---

## CHECKLIST DE INÍCIO (OBRIGATÓRIO)

Feito pelo **PO** antes de delegar:

- [ ] Bloqueio acima resolvido pelo usuário
- [ ] Branch atual é `ia-main` e está atualizada (`git pull origin ia-main`)
- [ ] Task movida para `.claude/tasks/doing/` com commit `move: task 101 para doing`

Feito pelo **agent** ao iniciar:

- [ ] Está em worktree isolado (não rodar `git worktree add`)
- [ ] Branch confirmado: `git branch --show-current` retorna `feature/101-feat-deploy-aws-http` (se não, `git branch -m feature/101-feat-deploy-aws-http`)

---

## Tipo
**feat** - Primeiro lançamento da aplicação na AWS.

## Resumo
Inventariar a conta AWS, preparar o build para HTTP e lançar a BIA no ECS com EC2, sem ALB, com um RDS simples de teste.

## Descrição
Como responsável pelo projeto, eu quero a BIA publicada na AWS e acessível por HTTP, para testar o lançamento com o pipeline de agents, seguindo as rules do projeto.

As três etapas são **sequenciais**. Ao fim das etapas 1 e 2, o devops devolve o relatório ao PO e **aguarda o OK do usuário** para continuar.

## Critérios de Aceitação

### Funcionalidades Principais
- [ ] Inventário de EC2, security groups e IAM entregue, com as divergências em relação às rules
- [ ] `Dockerfile` sem `strict-ssl false` e imagem construída na `bia-dev`
- [ ] `http://<IP-público>/api/versao` responde com sucesso
- [ ] A página inicial carrega em `http://<IP-público>`

### Integração
- [ ] O front chama a API no endereço público da AWS (não em `localhost` nem em `formacaoaws.dadosiautomacao.com.br`)
- [ ] Migrations aplicadas no RDS (`npx sequelize db:migrate`) sem erro
- [ ] `http://<IP-público>/api/tarefas` responde com dados do RDS
- [ ] Criar e listar uma tarefa pela interface funciona

## Testes
- [ ] `npm test` passando no worktree
- [ ] Build da imagem na `bia-dev` sem a linha `strict-ssl false`
- [ ] Teste do container na `bia-dev` (perguntar antes ao usuário se deve testar)
- [ ] Validação HTTP após o deploy, incluindo `/api/tarefas` (qa)
- [ ] Logs do container sem erro de conexão com o banco

## Definição de Pronto (DoD)
- [ ] Aplicação acessível por HTTP
- [ ] Todos os itens do checklist marcados
- [ ] Recursos AWS criados ou alterados listados na seção "Registro de recursos"
- [ ] Nenhuma senha, chave ou credencial em arquivo versionado
- [ ] Commits descritivos e push do branch (com aprovação do usuário)

---

## CHECKLIST DE IMPLEMENTAÇÃO (MARCAR DURANTE O TRABALHO)

### Configuração
- [ ] Worktree isolado e branch correto confirmados
- [ ] `aws sts get-caller-identity --profile fundamentos` confirmado pelo usuário

### Etapa 1 - Inventário (SOMENTE LEITURA, us-east-1)
Apenas `describe`, `list` e `get`. Nada é criado, alterado ou removido.

- [ ] EC2: instâncias (nome, estado, tipo, AZ, subnet, IP público, SGs, instance profile, AMI, key pair), em especial se a `bia-dev` existe
- [ ] Security groups: inbound, outbound e descrições (`bia-dev`, `bia-web`, `bia-db` e outros existentes)
- [ ] IAM: roles e instance profiles ligados ao projeto (`role-acesso-ssm`, role das instâncias ECS, `ecsTaskExecutionRole`), com as policies anexadas
- [ ] Rede: VPC e subnets das zonas A e B
- [ ] Complementar: RDS, clusters/services/task definitions ECS e repositórios ECR existentes
- [ ] Tabela "existe / esperado pela rule / divergência / ação proposta", comparada com `.claude/rules/infraestrutura.md`
- [ ] **PARADA:** devolver o inventário ao PO e aguardar OK

### Etapa 2 - Dockerfile e preparação do build
- [ ] Analisar `Dockerfile`, `package.json` (raiz e client), `compose.yml`, `.dockerignore` e `config/database.js`
- [ ] Confirmar que o `ARG VITE_API_URL` basta para o endereço público (`--build-arg VITE_API_URL=http://<IP-público>`)
- [ ] Remover do `Dockerfile` a linha `RUN npm config set strict-ssl false` e o comentário dela (única mudança prevista no arquivo; single stage mantido)
- [ ] Conferir a `bia-dev` no inventário. Se não existir, propor a criação conforme a rule de infraestrutura e **pedir confirmação**
- [ ] Conferir se a role da `bia-dev` permite push no ECR; se não, propor o ajuste e pedir confirmação
- [ ] **PARADA:** apresentar o diff do `Dockerfile` e a lista de recursos a criar/alterar, e aguardar OK

**Conta e scripts:** não usar `deploy.sh` (aponta para cluster com ALB). Rodar `docker build`, `docker tag` e `docker push` direto na `bia-dev`, com o ID da conta do usuário. Se `scripts/ecs-deploy.sh` for usado, passar `ECR_REPO=<conta-do-usuário>.dkr.ecr.us-east-1.amazonaws.com/bia`. Nenhum desses arquivos precisa ser alterado. O `buildspec.yml` não é tocado.

### Etapa 3 - Lançamento por HTTP
**Cada criação, alteração ou remoção de recurso exige confirmação do usuário antes**, informando ação, recurso-alvo e se gera custo. O aceite dos custos precisa estar registrado em "Pendente".

- [ ] SG `bia-web`: inbound TCP 80 de `0.0.0.0/0` (descrição "acesso público HTTP")
- [ ] SG `bia-db`: inbound 5432 vindo de `bia-web` (descrição "acesso vindo de bia-web") e de `bia-dev` (descrição "acesso vindo de bia-dev")
- [ ] RDS: **criar** PostgreSQL `db.t3.micro`, single-AZ, configuração mínima, sem acesso público, SG `bia-db`, banco `bia`, sem Secrets Manager (`--no-manage-master-user-password`). A senha é definida pelo usuário e nunca vai para o repositório
- [ ] IAM: usar a role de instância ECS e a `ecsTaskExecutionRole` existentes; se faltarem, propor a criação
- [ ] Repositório ECR `bia` na conta do usuário
- [ ] Cluster `cluster-bia` com **uma** EC2 `t3.micro` na zona A (AMI ECS-optimized; seguir as regras de `run-instances` da rule de infraestrutura)
- [ ] Obter o IP público dessa instância
- [ ] Levar o código do branch para a `bia-dev` (via GitHub, o que exige push aprovado pelo usuário)
- [ ] Gerar a imagem **na `bia-dev`** com `--build-arg VITE_API_URL=http://<IP-público>` e fazer push para o ECR
- [ ] Perguntar ao usuário se deve testar o container na `bia-dev` (health check em `/api/versao`)
- [ ] Migrations no RDS, rodadas a partir da `bia-dev` (`npx sequelize db:migrate` no container da imagem), com confirmação do usuário
- [ ] Task definition `task-def-bia`: network mode bridge, porta 80 para 8080, CPU 1024 e memory soft limit 400 MB no container, variáveis `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PWD`, logs no CloudWatch
- [ ] Service `service-bia`: 1 task, Rolling Update, minimum healthy 0% e maximum 100%, AZ Rebalancing desativado
- [ ] qa valida os critérios de aceite por HTTP, incluindo `/api/tarefas`

### Fora do escopo
ALB, HTTPS e domínio, Elastic IP, Secrets Manager, Multi-AZ, Auto Scaling, cache, CodePipeline/CodeBuild e qualquer alteração no `buildspec.yml`. Remoção de recursos existentes só com pedido explícito do usuário.

### Registro de recursos
| Recurso | Nome/ID | Ação (criado/alterado) | Aprovado em |
|---|---|---|---|
| | | | |

### Finalização
- [ ] Código e documentação revisados
- [ ] Commits finalizados com mensagens descritivas
- [ ] Push do branch realizado
- [ ] Todos os itens acima marcados

---

## FINALIZAÇÃO DA TASK (OBRIGATÓRIO)

Quando o agent concluir:

1. Confirmar branch: `git branch --show-current` retorna `feature/101-feat-deploy-aws-http`
2. Commit apenas dos arquivos da task (sem senhas) e, **com aprovação do usuário**, push:
   ```bash
   git commit -m "feat: finaliza implementação da task 101"
   git push origin feature/101-feat-deploy-aws-http
   ```
3. **Devolver ao PO**: caminho absoluto do worktree, branch, resumo, recursos AWS criados/alterados, resultado dos testes, pendências e próximo agent.

**NÃO REMOVER O WORKTREE. Apenas o PO faz isso após o PR ser mergeado.**

---

## ENCERRAMENTO PELO PO (QUANDO NOTIFICADO)

1. **Revisão:** entrar no worktree, conferir se tudo foi implementado e marcado, rodar `npm test`.
2. **Aprovação do usuário** antes de qualquer push ou PR.
3. **Mover para done:** `mv .claude/tasks/doing/101-feat-deploy-aws-http.md .claude/tasks/done/`, commit `move: task 101 para done` e push na `ia-main`.
4. **Abrir PR** contra `ia-main`: `gh pr create --base ia-main --title "101: Lançar a BIA na AWS por HTTP" --body "Closes task 101"`
5. **Após o merge:** `git worktree remove <caminho-do-worktree>`, `git worktree prune`, (opcional) `git branch -d feature/101-feat-deploy-aws-http`.

---

## Notas Técnicas

- **Endereço embutido no build:** o Vite grava `VITE_API_URL` na imagem. Sem Elastic IP, parar e iniciar a EC2 do cluster muda o IP público e exige novo build e deploy. Deixar a variável vazia não resolve: o front cai em `http://localhost:8080`.
- **Percentuais de deploy:** a rule pede minimum 50% e maximum 100%, mas com uma única task o rolling update trava. O usuário aceitou uma única EC2; usar 0%/100%, com indisponibilidade curta no deploy.
- **RDS como exceção:** a rule manda não criar RDS; o usuário autorizou para este teste.
- **Banco:** com `DB_HOST` remoto, `config/database.js` já usa SSL. A senha fica como variável de ambiente na task definition (sem Secrets Manager) e nunca vai para o repositório.
- **Duas EC2:** a `bia-dev` (build) é separada da EC2 do cluster. Se a `bia-dev` precisar ser criada, serão duas instâncias, e isso entra no aceite de custos.
- **Risco no build local:** sem `strict-ssl false`, o `docker build` e o `docker compose build` nesta máquina Windows, atrás do Netskope, podem falhar com erro de certificado (a linha foi incluída no commit `59f2601` para contornar isso). O build desta task é validado na `bia-dev`; não recolocar a linha para contornar.
- **HTTP sem TLS:** o tráfego não é criptografado e a porta 80 fica aberta a todos. Não usar dados sensíveis neste ambiente.

## Valor de Negócio
**Alto** - Primeira publicação da aplicação na AWS.

## Estimativa
**5 Story Points** - Infraestrutura nova, incluindo banco, dependente do estado atual da conta.

## Dependências
- Bloqueio de login AWS resolvido pelo usuário
- Aceite dos custos pelo usuário
- Task 100 concluída (`ARG VITE_API_URL` no `Dockerfile`)
