# ⚠️ INSTRUÇÕES PARA RESOLVER CONFLITO - PR 001

## 🎯 Situação
O PR da **feat-001** (calendário) tem conflitos com **ia-main** porque a **feat-002** (gráfico) foi mergeada primeiro.

## 📁 Arquivos em Conflito
1. `client/package-lock.json` - Dependências
2. `client/src/index.css` - Estilos

---

## ✅ SOLUÇÃO RÁPIDA (3 passos)

### 1️⃣ Acessar Resolução de Conflitos
1. Vá para o PR 001 no GitHub
2. Clique no botão **"Resolve conflicts"**

---

### 2️⃣ Resolver `client/package-lock.json`

**ESTRATÉGIA:** Manter dependências de AMBAS as features

**AÇÃO:**
- Localize a seção `"dependencies"` no início do arquivo
- Certifique-se que TODAS essas dependências estão presentes:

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
  "react-datepicker": "^9.1.0",         👈 FEAT-001 (ADICIONAR SE NÃO TIVER)
  "react-dom": "^18.3.1",
  "react-icons": "^5.3.0",
  "react-router-dom": "^6.28.0",
  "recharts": "^3.11.3",                 👈 FEAT-002 (MANTER)
  "tailwind-merge": "^3.7.3",
  "web-vitals": "^4.2.4"
}
```

**DICA:** Clique em "Accept current change" para manter as dependências da feat-002, depois adicione manualmente `"react-datepicker": "^9.1.0",` na lista.

---

### 3️⃣ Resolver `client/src/index.css`

**ESTRATÉGIA:** Manter estilos de AMBAS as features

**AÇÃO:**
1. Clique em **"Accept current change"** (mantém estilos da feat-002)
2. Role até o FINAL do arquivo
3. Cole este bloco de código:

```css
/* ========================================
   DATE PICKER STYLES (feat-001)
   ======================================== */

/* DatePicker customizado */
.date-picker-input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  font-size: 0.875rem;
  background: var(--bg-card);
  color: var(--text-primary);
  transition: border-color 0.2s ease;
  cursor: pointer;
}

.date-picker-input:focus {
  outline: none;
  border-color: var(--accent-primary);
}

/* Customização do calendário do react-datepicker */
.react-datepicker-wrapper {
  width: 100%;
}

.react-datepicker {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  box-shadow: var(--shadow);
  background: var(--bg-card);
}

.react-datepicker__header {
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  border-radius: 8px 8px 0 0;
  padding-top: 0.5rem;
}

.react-datepicker__current-month {
  color: var(--text-primary);
  font-weight: 500;
  font-size: 0.875rem;
}

.react-datepicker__day-name {
  color: var(--text-secondary);
  font-size: 0.75rem;
}

.react-datepicker__day {
  color: var(--text-primary);
  border-radius: 4px;
  font-size: 0.875rem;
}

.react-datepicker__day:hover {
  background: var(--bg-secondary);
}

.react-datepicker__day--selected {
  background: var(--accent-primary) !important;
  color: white !important;
}

.react-datepicker__day--keyboard-selected {
  background: var(--accent-primary);
  color: white;
}

.react-datepicker__day--disabled {
  color: var(--text-secondary);
  opacity: 0.4;
}

.react-datepicker__navigation {
  top: 0.5rem;
}

.react-datepicker__navigation-icon::before {
  border-color: var(--text-primary);
}

.react-datepicker__navigation:hover *::before {
  border-color: var(--accent-primary);
}

/* Responsivo para mobile */
@media (max-width: 640px) {
  .react-datepicker {
    font-size: 0.875rem;
  }
  
  .date-picker-input {
    font-size: 1rem; /* Previne zoom em iOS */
  }
}
```

**📋 COPIAR ESTE BLOCO:** O código CSS completo está também em `.kiro/ESTILOS-DATEPICKER-FEAT-001.css`

---

### 4️⃣ Finalizar

1. Clique em **"Mark as resolved"** para cada arquivo
2. Clique em **"Commit merge"**
3. Clique em **"Merge pull request"**
4. ✅ **AVISE O PO** para remover o worktree!

---

## 📊 Checklist

- [ ] Acesso ao PR 001 no GitHub
- [ ] Clique em "Resolve conflicts"
- [ ] `package-lock.json` - Adicionar `react-datepicker`
- [ ] `index.css` - Adicionar estilos do date picker no final
- [ ] "Mark as resolved" em ambos arquivos
- [ ] "Commit merge"
- [ ] "Merge pull request"
- [ ] Avisar PO

---

## 🆘 Precisa de Ajuda?

- **Estilos completos:** Arquivo `.kiro/ESTILOS-DATEPICKER-FEAT-001.css`
- **Guia detalhado:** Arquivo `.kiro/RESOLVER-CONFLITOS-PR-001.md`

---

## ✅ Resultado Esperado

Após merge:
- ✅ Calendário funcionando (feat-001)
- ✅ Gráfico funcionando (feat-002)
- ✅ Todas as dependências instaladas
- ✅ Todos os estilos aplicados
- ✅ Zero conflitos

