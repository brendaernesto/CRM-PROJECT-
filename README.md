# SereneCRM - Sistema de Gestão de Relacionamento

Um CRM moderno, fluido e funcional desenvolvido com React, TypeScript e Tailwind CSS.

## 🚀 Funcionalidades

- **Autenticação Segura:** Sistema de login com validação.
  - **Usuário:** `admin`
  - **Senha:** `1234`
- **Dashboard Executivo:** Visualização rápida de métricas e tarefas urgentes.
- **Gestão de Leads:** Pipeline de vendas completo com criação e remoção de oportunidades.
- **Controle de Tarefas:** Agendamento de reuniões, chamadas e e-mails com sistema de check-off.
- **Persistência de Dados Dual:** 
  - Suporte nativo ao **Supabase** para backend em nuvem.
  - Fallback automático para **LocalStorage** (funciona offline ou sem configuração inicial).
- **Design Adaptativo:** Interface "mobile-first" inspirada no Material Design 3 e estética minimalista ("Serene").

## 🛠️ Tecnologias Utilizadas

- **Frontend:** React 18, Vite.
- **Estilização:** Tailwind CSS.
- **Animações:** Framer Motion (motion/react).
- **Ícones:** Lucide React.
- **Backend/DB:** Supabase (opcional).

## 📥 Configuração (Supabase)

Para habilitar a sincronização em tempo real com o Supabase:

1. Crie um projeto no [Supabase](https://supabase.com).
2. Execute o script contido em `supabase-migration.sql` no SQL Editor do seu projeto Supabase.
3. Configure as variáveis de ambiente no seu ambiente de hospedagem:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

## 📦 Como rodar localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Gerar build de produção
npm run build
```

---
Desenvolvido com foco em eficiência e experiência do usuário no AI Studio.
