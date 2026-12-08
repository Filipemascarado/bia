# Guia para Resolver Conflitos - PR 001

## 🎯 Situação

O PR da feat-001 tem conflitos com ia-main porque a feat-002 foi mergeada primeiro e modificou os mesmos arquivos.

## 📁 Arquivos em Conflito

1. **client/package-lock.json**
2. **client/src/index.css**

---

## ✅ Solução: Resolver via GitHub Web Editor

### Passo 1: Acessar o PR

1. Vá para o PR da feat-001 no GitHub
2. Clique em **"Resolve conflicts"**

### Passo 2: Resolver client/package-lock.json

**O que fazer:**
- O package-lock.json da feat-002 já está no ia-main
- Precisamos ADICIONAR a dependência do react-datepicker

**Ação:**
1. Localize a seção `"dependencies"` no início do arquivo
2. Adicione esta linha junto com as outras dependências da feat-002:
```json
"react-datepicker": "^9.1.0",
```

**A lista de dependências deve ficar assim:**
```json
"dependencies": {
  "@testing-library/jest-dom": "^6.5.0",
  "@testing-library/react": "^16.0.1",
  "@testing-library/user-event": "^14.5.2",
  "class-variance-authority": "^0.7.1",
  "clsx": "^2.1.1",
  "json-server": "^1.0.0-beta.3",
  "lucide-react": "^1.89.0",
  "react": "^18.3.1",
  "react-datepicker": "^9.1.0",
  "react-dom": "^18.3.1",
  "react-icons": "^5.3.0",
  "react-router-dom": "^6.28.0",
  "recharts": "^3.11.3",
  "tailwind-merge": "^3.7.3",
  "web-vitals": "^4.2.4"
}
```

3. Procure também por `"node_modules/react-datepicker"` e adicione toda a seção do react-datepicker que está faltando

**DICA:** Use o botão "Use mine" (usar da feat-001) e depois adicione manualmente as dependências da feat-002 que estão faltando.

---

### Passo 3: Resolver client/src/index.css

**O que fazer:**
- O index.css da feat-002 tem os estilos do shadcn/recharts
- O index.css da feat-001 tem os estilos do react-datepicker
- Precisamos MANTER AMBOS

**Ação:**
1. Clique em "Use ours" (usar do ia-main que tem feat-002)
2. No FINAL do arquivo, adicione os estilos do date picker da feat-001:

```css
/* ========================================
   DATE PICKER STYLES (feat-001)
   ======================================== */

/* Container do date picker - responsivo */
.react-datepicker-wrapper {
  width: 100%;
}

/* Input do date picker - alinhado com o tema */
.date-picker-input {
  width: 100%;
  padding: 0.75rem;
  font-size: 1rem;
  font-family: inherit;
  color: var(--text-primary);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  transition: all 0.2s ease;
}

.date-picker-input:focus {
  outline: none;
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Calendário - estilização customizada */
.react-datepicker {
  font-family: inherit;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  box-shadow: var(--shadow);
}

.react-datepicker__header {
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  border-radius: 8px 8px 0 0;
  padding-top: 0.75rem;
}

.react-datepicker__current-month {
  color: var(--text-primary);
  font-weight: 600;
  font-size: 1rem;
}

.react-datepicker__day-name {
  color: var(--text-secondary);
  font-weight: 500;
  font-size: 0.875rem;
}

.react-datepicker__day {
  color: var(--text-primary);
  font-size: 0.875rem;
}

.react-datepicker__day:hover {
  background: var(--bg-secondary);
  border-radius: 4px;
}

.react-datepicker__day--selected {
  background: var(--accent-primary) !important;
  color: white !important;
  border-radius: 4px;
}

.react-datepicker__day--keyboard-selected {
  background: var(--accent-primary);
  color: white;
  border-radius: 4px;
}

.react-datepicker__day--disabled {
  color: var(--text-secondary);
  opacity: 0.4;
}

.react-datepicker__navigation {
  top: 0.75rem;
}

.react-datepicker__navigation-icon::before {
  border-color: var(--text-secondary);
}

/* Responsividade do date picker */
@media (max-width: 768px) {
  .react-datepicker {
    font-size: 0.875rem;
  }
  
  .date-picker-input {
    font-size: 0.875rem;
    padding: 0.625rem;
  }
}
```

---

### Passo 4: Marcar como Resolvido

1. Após fazer as edições nos dois arquivos
2. Clique em **"Mark as resolved"** para cada arquivo
3. Clique em **"Commit merge"**
4. Clique em **"Merge pull request"**

---

## 🎯 Resultado Esperado

Após resolver os conflitos:
- ✅ package-lock.json terá TODAS as dependências (feat-001 + feat-002)
- ✅ index.css terá TODOS os estilos (shadcn + date picker)
- ✅ PR poderá ser mergeado sem problemas

---

## ⚠️ Avisar o PO

Após mergear o PR, avisar o PO para:
1. Atualizar o ia-main local
2. Remover o worktree da feat-001
3. Limpar os registros de worktree

