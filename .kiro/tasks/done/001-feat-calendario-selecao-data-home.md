# Task 001 - Adicionar Calendário para Seleção de Data na Home

## 🔧 Configuração Inicial (LEIA ANTES DE INICIAR)

### Agent Responsável
**dev** - Este agent deve iniciar a implementação.

### Branch Base
**SEMPRE `ia-main`**

### Worktree
Esta task será implementada em worktree isolado em `.kiro/worktrees/001-feat-calendario-selecao-data-home/`

---

## ⚠️ CHECKLIST DE INÍCIO (OBRIGATÓRIO)

Antes de começar a implementar, o agent deve:

- [ ] **Verificar branch atual:** `git branch --show-current`
  - Se não estiver em `ia-main`, **PERGUNTAR** ao usuário se pode trocar
  - Aguardar autorização
  - Após autorização: `git checkout ia-main && git pull origin ia-main`

- [ ] **Mover task para doing:**
  ```bash
  mv .kiro/tasks/001-feat-calendario-selecao-data-home.md .kiro/tasks/doing/
  git add .kiro/tasks/
  git commit -m "move: task 001 para doing"
  git push origin ia-main
  ```

- [ ] **Criar worktree:**
  ```bash
  git worktree add .kiro/worktrees/001-feat-calendario-selecao-data-home -b feature/001-feat-calendario-selecao-data-home ia-main
  cd .kiro/worktrees/001-feat-calendario-selecao-data-home
  git branch --show-current  # Confirmar branch correto
  ```

---

## 📋 Descrição da Tarefa

Implementar um componente de calendário na tela home da BIA para permitir que o usuário selecione uma data de forma visual e intuitiva. 

### Contexto
Atualmente a data é inserida manualmente. Precisamos substituir o campo de texto por um calendário interativo (date picker) que facilite a seleção da data pelo usuário.

### Requisitos Técnicos Importantes
- **Persistência:** A data deve ser convertida para string antes de enviar ao backend, pois o banco de dados persiste as datas como string
- **Formato da data:** Manter consistência com o formato já utilizado no banco (verificar formato atual)
- **UX:** O calendário deve ser intuitivo e de fácil utilização

---

## 🎯 História de Usuário

**Como** usuário da BIA  
**Quero** selecionar uma data através de um calendário visual  
**Para** facilitar a escolha da data sem precisar digitá-la manualmente

---

## ✅ Critérios de Aceitação

1. Um calendário (date picker) deve aparecer na tela home onde atualmente há o campo de data
2. O usuário deve conseguir navegar entre meses e anos no calendário
3. Ao selecionar uma data, ela deve ser exibida no formato legível para o usuário
4. A data selecionada deve ser convertida para string no formato correto antes de enviar ao backend
5. A funcionalidade de salvar dados deve continuar funcionando corretamente
6. O componente deve ser responsivo e funcionar bem em dispositivos móveis
7. A data deve ser persistida corretamente no banco de dados como string

---

## 🔨 Checklist de Implementação

### 1. Análise e Preparação
- [ ] Verificar o código atual da tela home (`client/src/pages/Home.jsx` ou similar)
- [ ] Identificar o campo de data atual e como ele está sendo usado
- [ ] Verificar o formato de data que está sendo salvo no banco (consultar backend/models)
- [ ] Verificar qual biblioteca de UI está sendo usada no projeto (React, Material-UI, etc.)
- [ ] Verificar se já existe alguma biblioteca de date picker instalada

### 2. Escolha e Instalação do Date Picker
- [ ] Escolher biblioteca adequada (sugestões: react-datepicker, @mui/x-date-pickers, ou nativa HTML5)
- [ ] Se necessário, instalar a biblioteca escolhida via npm
- [ ] Instalar dependências adicionais se necessário (ex: date-fns para formatação)

### 3. Implementação do Componente
- [ ] Substituir o input de texto por um componente de calendário
- [ ] Configurar o estado para armazenar a data selecionada
- [ ] Implementar função de conversão da data para string no formato correto
- [ ] Garantir que o valor padrão (se houver) seja exibido corretamente no calendário
- [ ] Adicionar validação de data se necessário

### 4. Integração com Backend
- [ ] Verificar que a data está sendo enviada como string no formato esperado pelo backend
- [ ] Testar o fluxo completo de seleção e salvamento da data
- [ ] Verificar se a data salva no banco está no formato correto

### 5. Estilização e UX
- [ ] Estilizar o calendário para seguir o padrão visual da aplicação
- [ ] Garantir que o componente é responsivo
- [ ] Adicionar feedback visual ao usuário (data selecionada visível)
- [ ] Testar a usabilidade em diferentes tamanhos de tela

### 6. Testes
- [ ] Testar seleção de diferentes datas
- [ ] Testar navegação entre meses/anos
- [ ] Testar salvamento no banco de dados
- [ ] Testar carregamento de dados existentes
- [ ] Testar responsividade em mobile
- [ ] Testar edge cases (datas limites, formatos diferentes)

### 7. Documentação
- [ ] Atualizar README se necessário
- [ ] Adicionar comentários no código para explicar conversão de formato
- [ ] Documentar qual biblioteca foi escolhida e porquê

---

## 🎨 Sugestões de Implementação

### Exemplo de Bibliotecas
1. **react-datepicker** - Simples e leve
2. **@mui/x-date-pickers** - Se já estiver usando Material-UI
3. **Input type="date"** - Nativo HTML5 (mais simples, mas menos customizável)

### Conversão de Data para String
```javascript
// Exemplo de conversão (ajustar conforme formato necessário)
const dateToString = (date) => {
  // Formato ISO: YYYY-MM-DD
  return date.toISOString().split('T')[0];
  
  // OU formato BR: DD/MM/YYYY
  // const day = String(date.getDate()).padStart(2, '0');
  // const month = String(date.getMonth() + 1).padStart(2, '0');
  // const year = date.getFullYear();
  // return `${day}/${month}/${year}`;
};
```

---

## 📝 Definition of Done (DoD)

- [ ] Código implementado e funcionando
- [ ] Calendário visível e funcional na tela home
- [ ] Data sendo salva corretamente como string no banco
- [ ] Componente responsivo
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
# Deve estar em: /caminho/do/projeto/.kiro/worktrees/001-feat-calendario-selecao-data-home

# Verificar branch
git branch --show-current
# Deve mostrar: feature/001-feat-calendario-selecao-data-home
```

### 2. Commit e Push Final
```bash
git add .
git commit -m "feat: adiciona calendário para seleção de data na home"
git push origin feature/001-feat-calendario-selecao-data-home
```

### 3. Voltar para Raiz e Notificar PO
```bash
cd ../../..  # Voltar para raiz do projeto
```

**NOTIFICAR O PO:**
> "Task 001 concluída. Todos os itens do checklist marcados. Branch `feature/001-feat-calendario-selecao-data-home` com push realizado. Aguardando revisão do PO para encerramento e abertura de PR."

**⚠️ NÃO REMOVER O WORKTREE. Apenas o PO faz isso após o PR ser mergeado.**

---

## 🎯 ENCERRAMENTO PELO PO (QUANDO NOTIFICADO)

### 1. Revisão
```bash
# Entrar no worktree para revisar
cd .kiro/worktrees/001-feat-calendario-selecao-data-home

# Revisar código, testar funcionalidade
# Verificar se todos os itens estão ✅
```

### 2. Aprovar e Mover para Done
```bash
# Voltar para raiz
cd ../../..

# Mover task para done
mv .kiro/tasks/doing/001-feat-calendario-selecao-data-home.md .kiro/tasks/done/

# Commit e push no ia-main
git checkout ia-main
git add .kiro/tasks/
git commit -m "move: task 001 para done"
git push origin ia-main
```

### 3. Abrir Pull Request
```bash
# ANTES de abrir PR: confirmar que está no branch da feature
cd .kiro/worktrees/001-feat-calendario-selecao-data-home
git branch --show-current
# Deve mostrar: feature/001-feat-calendario-selecao-data-home

# Abrir PR contra ia-main
gh pr create --base ia-main --title "001: Adicionar calendário para seleção de data na home" --body "Closes task 001

## Resumo
Implementa componente de calendário na tela home para facilitar a seleção de data pelo usuário.

## O que foi feito
- Substituído campo de texto por date picker
- Implementada conversão de data para string (formato do banco)
- Componente responsivo
- Testes realizados

## Validações
- [x] Data sendo salva corretamente no banco
- [x] Calendário funcional e intuitivo
- [x] Responsivo em mobile"
```

### 4. Após PR Mergeado
```bash
# Voltar para raiz
cd ../../..

# Remover worktree
git worktree remove .kiro/worktrees/001-feat-calendario-selecao-data-home

# Ou com força se necessário:
# git worktree remove --force .kiro/worktrees/001-feat-calendario-selecao-data-home

# Limpar registros
git worktree prune

# (Opcional) Deletar branch local
git branch -d feature/001-feat-calendario-selecao-data-home

# Notificar conclusão
```

**Notificação final:** "Task 001 finalizada. Worktree removido. PR #<número> mergeado com sucesso. Calendário de seleção de data implementado na home."

---

## 📚 Referências
- [Worktree Workflow](.kiro/docs/worktree-workflow.md)
- [Worktree Steering](.kiro/docs/worktree-steering.md)
- [Task Template](.kiro/docs/task-template-with-worktree.md)
- [React DatePicker](https://reactdatepicker.com/)
- [MUI Date Pickers](https://mui.com/x/react-date-pickers/)

---

## 💡 Observações Importantes

- **Formato de Data:** Priorize manter o formato já utilizado no banco para evitar quebras
- **Simplicidade:** Escolha a solução mais simples que atenda aos requisitos
- **Consistência:** Mantenha o padrão visual da aplicação
- **Performance:** Evite bibliotecas muito pesadas se não forem necessárias
