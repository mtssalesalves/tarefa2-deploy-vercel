# FinControl Mensal — Controle de Gastos e Contas a Pagar

Aplicação front-end moderna e responsiva desenvolvida para o gerenciamento de gastos mensais e contas a pagar, com foco em organização financeira pessoal, visualização de indicadores e deploy em nuvem.

> **Tarefa 2:** Meu primeiro deploy na nuvem de uma aplicação front-end (**Profº Strauss**)  
> **Desenvolvido por:** **Matheus Sales Alves**

---

## Ideia do Projeto

O **FinControl Mensal** nasceu para resolver o controle financeiro do dia a dia de forma simples, visual e acessível em qualquer dispositivo (celular, tablet e desktop).  
O usuário pode registrar suas contas fixas e variáveis, acompanhar o que ainda está **Pendente** separado do que já foi **Pago**, visualizar o peso de cada categoria no orçamento mensal, acompanhar a **média de gasto por dia** e extrair relatórios filtrados por período e forma de pagamento.

---

## Cumprimento dos Requisitos da Tarefa

- **Interface Moderna e Responsiva:** construída com **HTML5**, **CSS3 (Flexbox e CSS Grid)** e **JavaScript ES6+** puros, adaptando-se a celulares, tablets e desktops.
- **CRUD Completo:** criação, leitura/listagem, edição, exclusão e alternância rápida de status (*Pendente* ↔ *Pago*).
- **Escopo Front-end com API Comentada:** persistência local via `localStorage` e camada de serviço em [`js/api.js`](js/api.js) contendo todas as chamadas REST (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) devidamente comentadas para futura integração com back-end.
- **Deploy em Nuvem:** versionado no GitHub (`mtssalesalves/tarefa2-deploy-vercel`) e publicado gratuitamente na **Vercel Cloud**.

---

## Funcionalidades

- **Visão Geral (Dashboard):**
  - Resumo financeiro do mês selecionado e cálculo automático da **Média de Gasto por Dia**.
  - **Filtro por Categoria** em dropdown multi-seleção com checkboxes.
  - **Gráfico de Gastos Mensais** (comparativo dos últimos 6 meses) e **Distribuição por Categoria** (exibindo o peso real de cada categoria sobre o total do mês).
- **Abas Separadas:**
  - **Pendentes:** controle de contas a pagar em aberto com busca rápida e baixa em um clique.
  - **Pagas:** histórico de contas quitadas com opção de reabertura.
- **Gastos Recorrentes Mensais:**
  - Opção de repetir mensalmente (ex.: Água, Energia Elétrica, Faculdade, Aluguel), pré-lançando automaticamente no próximo mês como **Pendente** com status **Aguardando confirmação de valor**.
- **Formas de Pagamento com Elementos Gráficos:**
  - Suporte a **Pix**, **Cartão**, **Dinheiro** e **Ticket Alimentação (Alelo)** com ícones/logos dedicados.
- **Relatórios do Período:**
  - Filtros por **Data Inicial**, **Data Final**, **Categoria**, **Forma de Pagamento** e **Status**.
  - Cards de resumo por forma de pagamento, tabela detalhada, exportação em **CSV** e **Impressão / PDF**.

---

## Estrutura do Projeto

```text
├── index.html          # Estrutura semântica e modais da aplicação
├── css/
│   └── styles.css      # Layout responsivo com Flexbox e CSS Grid
├── js/
│   ├── api.js          # Persistência local + chamadas REST comentadas
│   ├── charts.js       # Gráfico mensal e distribuição por categoria
│   ├── report.js       # Filtros de relatório e exportação CSV/PDF
│   └── app.js          # Controlador principal e manipulação do DOM
└── assets/
    └── img/            # Logos (SAAE, Light, UniFOA, Pix, Alelo)
```

---

## Como Executar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/mtssalesalves/tarefa2-deploy-vercel.git
   ```
2. Acesse a pasta do projeto e abra o `index.html` no navegador (ou utilize um servidor local como Live Server / `python -m http.server`).
