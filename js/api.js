/**
 * Camada de Serviço / Integração (Front-end + Chamadas Back-end Comentadas)
 * -------------------------------------------------------------------------
 * Escopo acadêmico: persistência local via localStorage, mantendo todas as
 * chamadas REST (fetch) comentadas para simular integração real com back-end.
 */

const STORAGE_KEY = "fincontrol_unifoa_expenses_v2";
// const API_BASE_URL = "https://api.fincontrol.exemplo.com/v1";

const DEFAULT_EXPENSES = [
  { id: 1, title: "Conta de Água", category: "agua", amount: 94.50, date: "2026-12-05", status: "Pago", paymentMethod: "pix", recurring: true, awaitingConfirmation: false, notes: "Consumo residencial mensal" },
  { id: 2, title: "Energia Elétrica", category: "energia", amount: 218.80, date: "2026-12-10", status: "Pago", paymentMethod: "pix", recurring: true, awaitingConfirmation: false, notes: "Bandeira verde" },
  { id: 3, title: "Mensalidade Faculdade", category: "faculdade", amount: 1180.00, date: "2026-12-12", status: "Pago", paymentMethod: "cartao", recurring: true, awaitingConfirmation: false, notes: "Parcela 12/2026" },
  { id: 4, title: "Aluguel Apartamento", category: "aluguel", amount: 1350.00, date: "2026-12-15", status: "Pendente", paymentMethod: "pix", recurring: true, awaitingConfirmation: false, notes: "Vencimento dia 15" },
  { id: 5, title: "Supermercado e Alimentação", category: "alimentacao", amount: 700.00, date: "2026-12-11", status: "Pago", paymentMethod: "cartao", recurring: false, awaitingConfirmation: false, notes: "Compra do mês" },
  { id: 6, title: "Pedidos Delivery", category: "delivery", amount: 189.90, date: "2026-12-13", status: "Pago", paymentMethod: "cartao", recurring: false, awaitingConfirmation: false, notes: "Pedidos de fim de semana" },
  { id: 7, title: "Botijão de Gás P13", category: "gas", amount: 115.00, date: "2026-12-08", status: "Pago", paymentMethod: "dinheiro", recurring: false, awaitingConfirmation: false, notes: "Recarga cozinha" },
  { id: 8, title: "Manutenção Hidráulica Casa", category: "manutencao", amount: 160.00, date: "2026-12-18", status: "Pendente", paymentMethod: "dinheiro", recurring: false, awaitingConfirmation: false, notes: "Troca de registro" },
  { id: 9, title: "Imprevisto — Chaveiro 24h", category: "imprevistos", amount: 85.00, date: "2026-12-09", status: "Pago", paymentMethod: "dinheiro", recurring: false, awaitingConfirmation: false, notes: "Cópia emergencial" },
  { id: 10, title: "Internet Fibra e Celular", category: "internet", amount: 129.90, date: "2026-12-20", status: "Pendente", paymentMethod: "cartao", recurring: true, awaitingConfirmation: false, notes: "Plano combo" }
];

function getNextMonthKey(ym) {
  const [y, m] = ym.split("-").map(Number);
  const next = new Date(y, m, 1);
  return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}`;
}

function getPrevMonthKey(ym) {
  const [y, m] = ym.split("-").map(Number);
  const prev = new Date(y, m - 2, 1);
  return `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, "0")}`;
}

const ExpenseAPI = {
  /**
   * READ: Lista todos os gastos cadastrados.
   */
  list() {
    // --- CHAMADA BACK-END COMENTADA (GET) ---
    // const response = await fetch(`${API_BASE_URL}/expenses`, {
    //   method: "GET",
    //   headers: { "Content-Type": "application/json", "Authorization": "Bearer <TOKEN>" }
    // });
    // if (!response.ok) throw new Error("Erro ao buscar gastos no servidor");
    // return await response.json();

    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_EXPENSES));
      return [...DEFAULT_EXPENSES];
    }
    return JSON.parse(saved);
  },

  saveAll(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return items;
  },

  /**
   * CREATE: Cadastra um novo gasto (e pré-lança no próximo mês se recorrente).
   */
  create(payload) {
    // --- CHAMADA BACK-END COMENTADA (POST) ---
    // const response = await fetch(`${API_BASE_URL}/expenses`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(payload)
    // });
    // return await response.json();

    const items = this.list();
    const newItem = {
      ...payload,
      awaitingConfirmation: false,
      id: Date.now()
    };
    items.unshift(newItem);

    if (newItem.recurring) {
      const nextMonth = getNextMonthKey(newItem.date.slice(0, 7));
      const day = newItem.date.slice(8, 10) || "10";
      const existsNext = items.some(
        (e) => e.date.startsWith(nextMonth) && e.title === newItem.title && e.category === newItem.category
      );
      if (!existsNext) {
        items.unshift({
          ...newItem,
          id: Date.now() + 1,
          date: `${nextMonth}-${day}`,
          status: "Pendente",
          awaitingConfirmation: true,
          notes: "Pré-lançado automaticamente (aguardando confirmação de valor)"
        });
      }
    }

    return this.saveAll(items);
  },

  /**
   * UPDATE: Atualiza um gasto existente por ID (e confirma valor se aguardando).
   */
  update(id, payload) {
    // --- CHAMADA BACK-END COMENTADA (PUT) ---
    // const response = await fetch(`${API_BASE_URL}/expenses/${id}`, {
    //   method: "PUT",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(payload)
    // });
    // return await response.json();

    const items = this.list().map((item) =>
      item.id === id ? { ...item, ...payload, awaitingConfirmation: false, id } : item
    );
    return this.saveAll(items);
  },

  /**
   * PATCH (Acúmulo): Soma um valor adicional a um gasto já existente no mês.
   */
  accumulate(id, addAmount, addNote) {
    // --- CHAMADA BACK-END COMENTADA (PATCH) ---
    // const response = await fetch(`${API_BASE_URL}/expenses/${id}/accumulate`, {
    //   method: "PATCH",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ addAmount, addNote })
    // });

    const items = this.list().map((item) => {
      if (item.id !== id) return item;
      const updatedAmount = Number(item.amount) + Number(addAmount);
      const extraLabel = `+ R$ ${Number(addAmount).toFixed(2).replace(".", ",")}${addNote ? ` (${addNote})` : ""}`;
      const notes = item.notes ? `${item.notes} • ${extraLabel}` : extraLabel;
      return { ...item, amount: updatedAmount, notes };
    });
    return this.saveAll(items);
  },

  /**
   * Garante pré-lançamento de gastos recorrentes do mês anterior para o mês alvo.
   */
  ensureRecurringForMonth(targetMonth) {
    const prevMonth = getPrevMonthKey(targetMonth);
    const items = this.list();
    const prevRecurring = items.filter((e) => e.recurring && e.date.startsWith(prevMonth));
    let changed = false;

    prevRecurring.forEach((src, idx) => {
      const alreadyExists = items.some(
        (e) => e.date.startsWith(targetMonth) && e.title === src.title && e.category === src.category
      );
      if (!alreadyExists) {
        const day = src.date.slice(8, 10) || "10";
        items.unshift({
          ...src,
          id: Date.now() + idx + 10,
          date: `${targetMonth}-${day}`,
          status: "Pendente",
          awaitingConfirmation: true,
          notes: "Pré-lançado automaticamente (aguardando confirmação de valor)"
        });
        changed = true;
      }
    });

    if (changed) this.saveAll(items);
    return items;
  },

  /**
   * PATCH: Alterna rapidamente o status entre "Pago" e "Pendente".
   */
  toggleStatus(id) {
    // --- CHAMADA BACK-END COMENTADA (PATCH) ---
    // const response = await fetch(`${API_BASE_URL}/expenses/${id}/status`, {
    //   method: "PATCH",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ status: novoStatus })
    // });

    const items = this.list().map((item) => {
      if (item.id !== id) return item;
      return { ...item, status: item.status === "Pago" ? "Pendente" : "Pago" };
    });
    return this.saveAll(items);
  },

  /**
   * DELETE: Remove um gasto pelo ID.
   */
  remove(id) {
    // --- CHAMADA BACK-END COMENTADA (DELETE) ---
    // await fetch(`${API_BASE_URL}/expenses/${id}`, {
    //   method: "DELETE",
    //   headers: { "Authorization": "Bearer <TOKEN>" }
    // });

    const items = this.list().filter((item) => item.id !== id);
    return this.saveAll(items);
  }
};
