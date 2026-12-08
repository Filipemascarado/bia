# Task 002 - Criar Tela com Gráfico de Tasks por Prioridade

## 🔧 Configuração Inicial (LEIA ANTES DE INICIAR)

### Agent Responsável
**dev** - Este agent deve iniciar a implementação.

### Branch Base
**SEMPRE `ia-main`**

### Worktree
Esta task será implementada em worktree isolado em `.kiro/worktrees/002-feat-grafico-tasks-por-prioridade/`

---

## ⚠️ CHECKLIST DE INÍCIO (OBRIGATÓRIO)

Antes de começar a implementar, o agent deve:

- [ ] **Verificar branch atual:** `git branch --show-current`
  - Se não estiver em `ia-main`, **PERGUNTAR** ao usuário se pode trocar
  - Aguardar autorização
  - Após autorização: `git checkout ia-main && git pull origin ia-main`

- [ ] **Mover task para doing:**
  ```bash
  mv .kiro/tasks/002-feat-grafico-tasks-por-prioridade.md .kiro/tasks/doing/
  git add .kiro/tasks/
  git commit -m "move: task 002 para doing"
  git push origin ia-main
  ```

- [ ] **Criar worktree:**
  ```bash
  git worktree add .kiro/worktrees/002-feat-grafico-tasks-por-prioridade -b feature/002-feat-grafico-tasks-por-prioridade ia-main
  cd .kiro/worktrees/002-feat-grafico-tasks-por-prioridade
  git branch --show-current  # Confirmar branch correto
  ```

---

## 📋 Descrição da Tarefa

Criar uma nova tela na aplicação BIA que exiba um gráfico visual agrupando o número de tasks por prioridade. O gráfico deve utilizar componentes do shadcn/ui e apresentar dados de forma clara e intuitiva.

### Contexto
Precisamos de uma visualização gráfica para acompanhar a distribuição de tasks por prioridade. Isso permitirá uma análise rápida do status do backlog e identificar onde há maior concentração de trabalho.

### Requisitos Técnicos Importantes
- **Biblioteca:** Utilizar componentes de gráfico do shadcn/ui (Recharts)
- **Dados:** Buscar tasks do backend e agrupar por prioridade
- **Navegação:** Adicionar link na home que redireciona para esta nova tela
- **Responsividade:** Gráfico deve se adaptar a diferentes tamanhos de tela

---

## 🎯 História de Usuário

**Como** gerente de projetos  
**Quero** visualizar um gráfico com a distribuição de tasks por prioridade  
**Para** ter uma visão rápida de como está distribuído o trabalho e tomar decisões de priorização

---

## ✅ Critérios de Aceitação

1. Uma nova rota/página deve ser criada para exibir o gráfico (ex: `/dashboard` ou `/analytics`)
2. O gráfico deve utilizar componentes shadcn/ui (Recharts)
3. O gráfico deve mostrar claramente a quantidade de tasks agrupadas por prioridade
4. As prioridades devem ser facilmente identificáveis (cores diferentes, labels claros)
5. Um link/botão deve ser adicionado na home que redireciona para a tela do gráfico
6. O gráfico deve ser responsivo e funcionar em dispositivos móveis
7. Deve haver tratamento para o caso de não existir tasks (estado vazio)
8. Os dados devem ser buscados do backend via API

---

## 🔨 Checklist de Implementação

### 1. Análise e Preparação
- [ ] Verificar a estrutura atual do projeto (rotas, páginas)
- [ ] Verificar se shadcn/ui já está instalado no projeto
- [ ] Verificar qual biblioteca de gráficos usar (Recharts é recomendado pelo shadcn)
- [ ] Analisar o model de tasks no backend para entender o campo de prioridade
- [ ] Verificar se já existe endpoint para buscar tasks ou se precisa criar

### 2. Instalação de Dependências
- [ ] Instalar shadcn/ui se ainda não estiver instalado
- [ ] Instalar componente de gráfico do shadcn (ex: `npx shadcn-ui@latest add chart`)
- [ ] Instalar Recharts se necessário (`npm install recharts`)
- [ ] Verificar dependências adicionais necessárias

### 3. Backend - Endpoint de Dados
- [ ] Verificar se existe endpoint que retorna todas as tasks
- [ ] Se não existir, criar endpoint `/api/tasks/stats` ou similar
- [ ] Endpoint deve retornar dados agrupados por prioridade (opcional: fazer agrupamento no frontend)
- [ ] Testar endpoint via Postman/Insomnia ou curl

### 4. Frontend - Nova Página/Componente
- [ ] Criar nova página/componente (ex: `client/src/pages/Dashboard.jsx` ou `Analytics.jsx`)
- [ ] Configurar rota no React Router para a nova página
- [ ] Criar estrutura básica da página (header, container do gráfico)
- [ ] Implementar fetch de dados do backend
- [ ] Tratar estado de loading enquanto busca dados

### 5. Implementação do Gráfico
- [ ] Importar componentes necessários do shadcn/Recharts
- [ ] Processar dados recebidos para formato adequado ao gráfico
- [ ] Implementar gráfico (sugestões: BarChart, PieChart ou DonutChart)
- [ ] Configurar cores diferentes para cada prioridade
- [ ] Adicionar labels e legendas claras
- [ ] Configurar tooltips informativos

### 6. Link na Home
- [ ] Adicionar botão/link na página home
- [ ] Implementar navegação para a nova tela usando React Router
- [ ] Estilizar botão seguindo padrão visual da aplicação
- [ ] Adicionar ícone apropriado (ex: gráfico, analytics)

### 7. Responsividade e UX
- [ ] Garantir que o gráfico se adapta a diferentes tamanhos de tela
- [ ] Implementar estado vazio (quando não há tasks)
- [ ] Adicionar mensagem amigável no estado vazio
- [ ] Testar em mobile, tablet e desktop
- [ ] Adicionar loading state durante fetch de dados

### 8. Tratamento de Erros
- [ ] Implementar tratamento de erro na chamada da API
- [ ] Exibir mensagem amigável em caso de erro
- [ ] Adicionar fallback caso dados sejam inválidos

### 9. Testes
- [ ] Testar carregamento de dados do backend
- [ ] Testar visualização do gráfico com diferentes quantidades de tasks
- [ ] Testar estado vazio (sem tasks)
- [ ] Testar estado de erro
- [ ] Testar navegação da home para a tela de gráfico
- [ ] Testar responsividade em diferentes dispositivos
- [ ] Testar com diferentes distribuições de prioridades

### 10. Documentação
- [ ] Atualizar README se necessário
- [ ] Adicionar comentários explicativos no código
- [ ] Documentar estrutura de dados esperada

---

## 🎨 Sugestões de Implementação

### Exemplo de Estrutura de Dados
```javascript
// Dados agrupados por prioridade
const taskStats = [
  { prioridade: 'Alta', count: 15, fill: '#ef4444' },
  { prioridade: 'Média', count: 23, fill: '#f59e0b' },
  { prioridade: 'Baixa', count: 8, fill: '#10b981' }
];
```

### Tipos de Gráficos Sugeridos
1. **Bar Chart** - Bom para comparar quantidades
2. **Pie Chart** - Bom para mostrar proporções
3. **Donut Chart** - Variação do Pie Chart, mais moderno

### Exemplo de Rota
```javascript
// No arquivo de rotas (App.jsx ou routes.jsx)
<Route path="/dashboard" element={<Dashboard />} />
// ou
<Route path="/analytics" element={<Analytics />} />
```

### Exemplo de Link na Home
```jsx
<Link to="/dashboard" className="btn-primary">
  <ChartBarIcon /> Ver Dashboard
</Link>
```

---

## 🗂️ Estrutura de Arquivos Sugerida

```
client/src/
├── pages/
│   ├── Dashboard.jsx (ou Analytics.jsx)
│   └── Home.jsx (atualizar com link)
├── components/
│   └── charts/
│       └── TasksPriorityChart.jsx (componente do gráfico)
├── services/
│   └── api.js (atualizar com chamada para buscar stats)

server/
├── routes/
│   └── tasks.js (adicionar endpoint de stats se necessário)
```

---

## 📝 Definition of Done (DoD)

- [ ] Código implementado e funcionando
- [ ] Nova página/rota criada e acessível
- [ ] Gráfico shadcn/ui implementado e exibindo dados corretamente
- [ ] Dados sendo buscados do backend
- [ ] Link na home funcionando e redirecionando corretamente
- [ ] Componente responsivo em mobile, tablet e desktop
- [ ] Estados vazios e de erro tratados
- [ ] Testes manuais realizados e aprovados
- [ ] Código revisado (self-review)
- [ ] Sem erros no console do navegador
- [ ] Build da aplicação executado com sucesso
- [ ] Commits descritivos realizados

---

## ⚠️ FINALIZAÇÃO DA TASK (OBRIGATÓRIO)

Quando o agent concluir a implementação:

### 1. Verificação Final
```bash
# Garantir que está no worktree correto
pwd
# Deve estar em: /caminho/do/projeto/.kiro/worktrees/002-feat-grafico-tasks-por-prioridade

# Verificar branch
git branch --show-current
# Deve mostrar: feature/002-feat-grafico-tasks-por-prioridade
```

### 2. Commit e Push Final
```bash
git add .
git commit -m "feat: adiciona tela com gráfico de tasks por prioridade"
git push origin feature/002-feat-grafico-tasks-por-prioridade
```

### 3. Voltar para Raiz e Notificar PO
```bash
cd ../../..  # Voltar para raiz do projeto
```

**NOTIFICAR O PO:**
> "Task 002 concluída. Todos os itens do checklist marcados. Branch `feature/002-feat-grafico-tasks-por-prioridade` com push realizado. Aguardando revisão do PO para encerramento e abertura de PR."

**⚠️ NÃO REMOVER O WORKTREE. Apenas o PO faz isso após o PR ser mergeado.**

---

## 🎯 ENCERRAMENTO PELO PO (QUANDO NOTIFICADO)

### 1. Revisão
```bash
# Entrar no worktree para revisar
cd .kiro/worktrees/002-feat-grafico-tasks-por-prioridade

# Revisar código, testar funcionalidade
# Verificar se todos os itens estão ✅
# Testar navegação da home para o gráfico
# Verificar se o gráfico está exibindo dados corretamente
```

### 2. Aprovar e Mover para Done
```bash
# Voltar para raiz
cd ../../..

# Mover task para done
mv .kiro/tasks/doing/002-feat-grafico-tasks-por-prioridade.md .kiro/tasks/done/

# Commit e push no ia-main
git checkout ia-main
git add .kiro/tasks/
git commit -m "move: task 002 para done"
git push origin ia-main
```

### 3. Abrir Pull Request
```bash
# ANTES de abrir PR: confirmar que está no branch da feature
cd .kiro/worktrees/002-feat-grafico-tasks-por-prioridade
git branch --show-current
# Deve mostrar: feature/002-feat-grafico-tasks-por-prioridade

# Abrir PR contra ia-main
gh pr create --base ia-main --title "002: Adicionar tela com gráfico de tasks por prioridade" --body "Closes task 002

## Resumo
Implementa nova tela com gráfico visual (shadcn/ui) mostrando distribuição de tasks por prioridade.

## O que foi feito
- Criada nova página/rota para dashboard/analytics
- Implementado gráfico usando shadcn/ui e Recharts
- Adicionado endpoint no backend (se necessário) para buscar dados
- Link na home redirecionando para a tela do gráfico
- Tratamento de estados vazios e erros
- Componente responsivo

## Validações
- [x] Gráfico exibindo dados corretamente
- [x] Link na home funcionando
- [x] Responsivo em diferentes dispositivos
- [x] Estados de loading e erro tratados"
```

### 4. Após PR Mergeado
```bash
# Voltar para raiz
cd ../../..

# Remover worktree
git worktree remove .kiro/worktrees/002-feat-grafico-tasks-por-prioridade

# Ou com força se necessário:
# git worktree remove --force .kiro/worktrees/002-feat-grafico-tasks-por-prioridade

# Limpar registros
git worktree prune

# (Opcional) Deletar branch local
git branch -d feature/002-feat-grafico-tasks-por-prioridade

# Notificar conclusão
```

**Notificação final:** "Task 002 finalizada. Worktree removido. PR #<número> mergeado com sucesso. Tela com gráfico de tasks por prioridade implementada."

---

## 📚 Referências
- [Worktree Workflow](.kiro/docs/worktree-workflow.md)
- [Worktree Steering](.kiro/docs/worktree-steering.md)
- [Task Template](.kiro/docs/task-template-with-worktree.md)
- [shadcn/ui Charts](https://ui.shadcn.com/docs/components/chart)
- [Recharts Documentation](https://recharts.org/)
- [React Router](https://reactrouter.com/)

---

## 💡 Observações Importantes

- **Escolha do Gráfico:** Avalie qual tipo de gráfico (Bar, Pie, Donut) melhor representa os dados para o usuário
- **Performance:** Se houver muitas tasks, considere implementar cache ou paginação no backend
- **Cores:** Use cores que sigam o design system da aplicação e que sejam acessíveis (contraste adequado)
- **Atualização:** Considere adicionar botão de refresh para atualizar os dados sem recarregar a página
- **Futuras Melhorias:** Esta tela pode ser expandida no futuro com mais gráficos e métricas
