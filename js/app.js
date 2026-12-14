/**
 * Controlador Principal da Aplicação (Interface 5: Mobile-First Card Stack)
 */

const CATEGORIES = {
  agua: { label: "Água", type: "img", src: "assets/img/saae_logo.png" },
  energia: { label: "Energia Elétrica", type: "img", src: "assets/img/light_logo.png" },
  faculdade: { label: "Faculdade", type: "img", src: "assets/img/unifoa_logo.png" },
  aluguel: {
    label: "Aluguel",
    type: "svg",
    svg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-6h6v6"/></svg>`
  },
  alimentacao: {
    label: "Alimentação",
    type: "svg",
    svg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 3v7a4 4 0 0 0 4 4v7"/><path d="M8 3v7"/><path d="M16 3v18"/><path d="M16 3c2.5 0 4 2 4 5s-1.5 5-4 5"/></svg>`
  },
  manutencao: {
    label: "Manutenção de Casa",
    type: "svg",
    svg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
  },
  imprevistos: {
    label: "Imprevistos",
    type: "svg",
    svg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`
  },
  delivery: {
    label: "Delivery",
    type: "delivery"
  },
  gas: {
    label: "Gás",
    type: "svg",
    svg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2c.5 3.5-3 5.5-3 9.5a5 5 0 0 0 10 0c0-3-1.5-5-3-7-1 2-2.5 2.5-4-2.5z"/></svg>`
  },
  internet: {
    label: "Internet e Telefonia",
    type: "svg",
    svg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`
  },
  transporte: {
    label: "Transporte e Combustível",
    type: "svg",
    svg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="7" rx="2"/><path d="M5 11l2-5h10l2 5"/><circle cx="7.5" cy="18.5" r="1.5"/><circle cx="16.5" cy="18.5" r="1.5"/></svg>`
  },
  saude: {
    label: "Saúde e Farmácia",
    type: "svg",
    svg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>`
  },
  lazer: {
    label: "Lazer e Assinaturas",
    type: "svg",
    svg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15 9 22 9 16.5 14 18.5 21 12 17 5.5 21 7.5 14 2 9 9 9 12 2"/></svg>`
  }
};

const PAYMENT_METHODS = {
  cartao: {
    label: "Cartão",
    icon: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`
  },
  dinheiro: {
    label: "Dinheiro",
    icon: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>`
  },
  pix: {
    label: "Pix",
    icon: `<img src="assets/img/pix.png" alt="Pix" class="payment-pill__img" />`
  },
  ticket: {
    label: "Ticket Alimentação",
    icon: `<img src="assets/img/logo_alelo_sem_fundo.png" alt="Ticket Alimentação" class="payment-pill__img" />`
  }
};

const state = {
  expenses: [],
  activeFrame: "dashboard",
  selectedMonth: "2026-12",
  selectedCategories: new Set(),
  searchPending: "",
  searchPaid: ""
};

function formatBRL(val) {
  return Number(val || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatDateBR(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function daysInMonth(ym) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m, 0).getDate() || 30;
}

function renderCategoryIcon(catKey) {
  const cat = CATEGORIES[catKey];
  if (!cat) return `<div class="cat-logo-box cat-logo-box--svg">R$</div>`;
  if (cat.type === "img") {
    return `<div class="cat-logo-box"><img src="${cat.src}" alt="${cat.label}" /></div>`;
  }
  if (cat.type === "delivery") {
    return `
      <div class="cat-logo-box" title="Delivery">
        <div class="delivery-composite">
          <span class="delivery-dot delivery-dot--ifood">iF</span>
          <span class="delivery-dot delivery-dot--rappi">Rp</span>
          <span class="delivery-dot delivery-dot--99">99</span>
        </div>
      </div>
    `;
  }
  return `<div class="cat-logo-box cat-logo-box--svg">${cat.svg}</div>`;
}

function renderExpenseCard(item) {
  const cat = CATEGORIES[item.category] || { label: item.category };
  const pmKey = item.paymentMethod || "pix";
  const pm = PAYMENT_METHODS[pmKey] || PAYMENT_METHODS.pix;
  const isPaid = item.status === "Pago";

  const recurringBadge = item.recurring
    ? `<span class="badge badge--recurring">Mensal</span>`
    : "";
  const confirmBadge = item.awaitingConfirmation
    ? `<span class="badge badge--confirm">Aguardando valor</span>`
    : "";

  return `
    <article class="expense-card">
      <div class="expense-card__left">
        ${renderCategoryIcon(item.category)}
        <div class="expense-card__info">
          <h4 class="expense-card__title">${item.title}</h4>
          <p class="expense-card__meta">
            ${cat.label} • Venc. ${formatDateBR(item.date)}${item.notes ? ` • ${item.notes}` : ""}
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-top:0.3rem;">
            <span class="payment-pill payment-pill--${pmKey}">${pm.icon} ${pm.label}</span>
            ${recurringBadge}
            ${confirmBadge}
          </div>
        </div>
      </div>
      <div class="expense-card__right">
        <div class="expense-card__amount">
          <div>${formatBRL(item.amount)}</div>
          <span class="badge ${isPaid ? "badge--success" : "badge--warning"}">${item.status}</span>
        </div>
        <div class="expense-card__actions">
          ${item.awaitingConfirmation
            ? `<button type="button" class="btn btn--sm btn--primary" onclick="openEditModal(${item.id}, true)">Confirmar valor</button>`
            : ""
          }
          <button type="button" class="btn btn--sm btn--success-soft" onclick="handleToggleStatus(${item.id})">
            ${isPaid ? "Reabrir" : "Pagar"}
          </button>
          <button type="button" class="btn btn--sm btn--outline" onclick="openEditModal(${item.id}, false)">
            Editar
          </button>
          <button type="button" class="btn btn--sm btn--danger-soft" onclick="handleDelete(${item.id})">
            Excluir
          </button>
        </div>
      </div>
    </article>
  `;
}

function switchFrame(frameName) {
  state.activeFrame = frameName;
  document.querySelectorAll(".app-frame").forEach((el) => {
    el.classList.toggle("is-active", el.id === `frame-${frameName}`);
  });
  document.querySelectorAll("[data-frame]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.frame === frameName);
  });
  if (frameName === "reports") {
    ReportModule.render(state.expenses, CATEGORIES, PAYMENT_METHODS, formatBRL, formatDateBR);
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderCategoryDropdown() {
  const container = document.getElementById("category-checkboxes");
  container.innerHTML = Object.entries(CATEGORIES)
    .map(([key, cat]) => {
      const checked = state.selectedCategories.has(key) ? "checked" : "";
      const icon = cat.type === "img" ? `<img src="${cat.src}" alt="" class="cat-check-item__img" />` : "";
      return `
        <label class="cat-check-item">
          <input type="checkbox" value="${key}" ${checked} />
          ${icon}
          <span>${cat.label}</span>
        </label>
      `;
    })
    .join("");

  container.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener("change", () => {
      if (cb.checked) {
        state.selectedCategories.add(cb.value);
      } else {
        state.selectedCategories.delete(cb.value);
      }
      updateFilterLabels();
      renderDashboard();
    });
  });

  updateFilterLabels();
}

function updateFilterLabels() {
  const count = state.selectedCategories.size;
  const triggerLabel = document.getElementById("cat-dropdown-label");
  const subtitleLabel = document.getElementById("active-filter-label");

  if (count === 0) {
    triggerLabel.textContent = "Categorias (Todas)";
    subtitleLabel.textContent = "Exibindo todas as categorias";
  } else {
    const names = [...state.selectedCategories].map((k) => CATEGORIES[k]?.label || k);
    triggerLabel.textContent = count === 1 ? names[0] : `${count} categorias selecionadas`;
    subtitleLabel.textContent = `Filtrado: ${names.join(", ")}`;
  }
}

function renderDashboard() {
  const monthExpenses = state.expenses.filter((e) => e.date.startsWith(state.selectedMonth));
  const filtered = state.selectedCategories.size === 0
    ? monthExpenses
    : monthExpenses.filter((e) => state.selectedCategories.has(e.category));

  const total = filtered.reduce((acc, e) => acc + Number(e.amount), 0);
  const paidItems = filtered.filter((e) => e.status === "Pago");
  const pendingItems = filtered.filter((e) => e.status === "Pendente");
  const paidSum = paidItems.reduce((acc, e) => acc + Number(e.amount), 0);
  const pendingSum = pendingItems.reduce((acc, e) => acc + Number(e.amount), 0);

  const days = daysInMonth(state.selectedMonth);
  const dailyAvg = total / days;

  const byCat = {};
  filtered.forEach((e) => {
    byCat[e.category] = (byCat[e.category] || 0) + Number(e.amount);
  });
  const topEntry = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];

  document.getElementById("kpi-total").textContent = formatBRL(total);
  document.getElementById("kpi-meta").textContent = `${filtered.length} lançamento(s) em ${state.selectedMonth}`;
  document.getElementById("kpi-daily-avg").textContent = formatBRL(dailyAvg);
  document.getElementById("kpi-daily-hint").textContent = `Base: ${days} dias no mês`;
  document.getElementById("kpi-paid").textContent = formatBRL(paidSum);
  document.getElementById("kpi-paid-count").textContent = `${paidItems.length} conta(s) quitadas`;
  document.getElementById("kpi-pending").textContent = formatBRL(pendingSum);
  document.getElementById("kpi-pending-count").textContent = `${pendingItems.length} conta(s) a pagar`;
  document.getElementById("chart-avg-badge").textContent = `Média/dia: ${formatBRL(dailyAvg)}`;

  if (topEntry) {
    document.getElementById("kpi-top-cat").textContent = (CATEGORIES[topEntry[0]] || { label: topEntry[0] }).label;
    document.getElementById("kpi-top-cat-val").textContent = formatBRL(topEntry[1]);
  } else {
    document.getElementById("kpi-top-cat").textContent = "—";
    document.getElementById("kpi-top-cat-val").textContent = "R$ 0,00";
  }

  ChartsModule.renderMonthlyChart(document.getElementById("monthly-chart"), state.expenses, state.selectedMonth);
  ChartsModule.renderCategoryBreakdown(document.getElementById("category-breakdown"), filtered, monthExpenses, CATEGORIES, formatBRL);

  const listEl = document.getElementById("dashboard-list");
  listEl.innerHTML = filtered.length
    ? filtered.map(renderExpenseCard).join("")
    : `<p class="card__subtitle">Nenhum lançamento encontrado para este filtro.</p>`;
}

function renderPendingAndPaid() {
  const filterList = (status, query) => {
    const q = query.trim().toLowerCase();
    return state.expenses.filter((e) => {
      if (e.status !== status) return false;
      if (!q) return true;
      const catLabel = (CATEGORIES[e.category]?.label || "").toLowerCase();
      return e.title.toLowerCase().includes(q) || catLabel.includes(q);
    });
  };

  const pending = filterList("Pendente", state.searchPending);
  const paid = filterList("Pago", state.searchPaid);

  const pendingSum = pending.reduce((a, e) => a + Number(e.amount), 0);
  const paidSum = paid.reduce((a, e) => a + Number(e.amount), 0);

  document.getElementById("pending-panel-summary").textContent = `${pending.length} conta(s) • ${formatBRL(pendingSum)}`;
  document.getElementById("paid-panel-summary").textContent = `${paid.length} conta(s) • ${formatBRL(paidSum)}`;

  document.getElementById("pending-list").innerHTML = pending.length
    ? pending.map(renderExpenseCard).join("")
    : `<p class="card__subtitle">Nenhuma conta pendente no momento.</p>`;

  document.getElementById("paid-list").innerHTML = paid.length
    ? paid.map(renderExpenseCard).join("")
    : `<p class="card__subtitle">Nenhuma conta paga registrada.</p>`;
}

function populateCategorySelects() {
  const options = Object.entries(CATEGORIES)
    .map(([key, cat]) => `<option value="${key}">${cat.label}</option>`)
    .join("");
  document.getElementById("expense-category").innerHTML = options;
  document.getElementById("report-category").innerHTML = `<option value="all">Todas as categorias</option>${options}`;
}

function openNewModal() {
  document.getElementById("modal-title").textContent = "Novo Lançamento";
  document.getElementById("expense-form").reset();
  document.getElementById("expense-id").value = "";
  document.getElementById("expense-date").value = `${state.selectedMonth}-15`;
  document.getElementById("expense-payment").value = "pix";
  document.getElementById("expense-recurring").checked = false;
  document.getElementById("expense-modal").hidden = false;
}

window.openEditModal = function (id, focusAmount = false) {
  const item = state.expenses.find((e) => e.id === id);
  if (!item) return;
  document.getElementById("modal-title").textContent = focusAmount ? "Confirmar Valor da Conta Mensal" : "Editar Lançamento";
  document.getElementById("expense-id").value = item.id;
  document.getElementById("expense-title").value = item.title;
  document.getElementById("expense-category").value = item.category;
  document.getElementById("expense-amount").value = item.amount;
  document.getElementById("expense-date").value = item.date;
  document.getElementById("expense-payment").value = item.paymentMethod || "pix";
  document.getElementById("expense-status").value = item.status;
  document.getElementById("expense-notes").value = item.notes || "";
  document.getElementById("expense-recurring").checked = Boolean(item.recurring);
  document.getElementById("expense-modal").hidden = false;

  if (focusAmount) {
    setTimeout(() => {
      const amtInput = document.getElementById("expense-amount");
      amtInput.focus();
      amtInput.select();
    }, 50);
  }
};

function closeModal() {
  document.getElementById("expense-modal").hidden = true;
}

window.handleToggleStatus = function (id) {
  state.expenses = ExpenseAPI.toggleStatus(id);
  renderAll();
};

window.handleDelete = function (id) {
  if (!confirm("Deseja realmente excluir este lançamento?")) return;
  state.expenses = ExpenseAPI.remove(id);
  renderAll();
};

function renderAll() {
  renderCategoryDropdown();
  renderDashboard();
  renderPendingAndPaid();
  if (state.activeFrame === "reports") {
    ReportModule.render(state.expenses, CATEGORIES, PAYMENT_METHODS, formatBRL, formatDateBR);
  }
}

function init() {
  state.expenses = ExpenseAPI.ensureRecurringForMonth(state.selectedMonth);
  populateCategorySelects();

  const monthInput = document.getElementById("filter-month");
  monthInput.value = state.selectedMonth;
  monthInput.addEventListener("change", (e) => {
    state.selectedMonth = e.target.value || "2026-12";
    state.expenses = ExpenseAPI.ensureRecurringForMonth(state.selectedMonth);
    renderAll();
  });

  // Dropdown com checkboxes de categoria
  const dropdown = document.getElementById("cat-dropdown");
  const triggerBtn = document.getElementById("cat-dropdown-btn");
  const menu = document.getElementById("cat-dropdown-menu");

  triggerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = menu.hidden;
    menu.hidden = !isHidden;
    triggerBtn.setAttribute("aria-expanded", String(isHidden));
  });

  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
      menu.hidden = true;
      triggerBtn.setAttribute("aria-expanded", "false");
    }
  });

  document.getElementById("btn-cat-all").addEventListener("click", () => {
    Object.keys(CATEGORIES).forEach((k) => state.selectedCategories.add(k));
    renderCategoryDropdown();
    renderDashboard();
  });

  document.getElementById("btn-cat-clear").addEventListener("click", () => {
    state.selectedCategories.clear();
    renderCategoryDropdown();
    renderDashboard();
  });

  // Logo do app direciona para Visão Geral
  const brandHome = document.getElementById("brand-home");
  brandHome.addEventListener("click", () => switchFrame("dashboard"));
  brandHome.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      switchFrame("dashboard");
    }
  });

  // Navegação entre frames
  document.querySelectorAll("[data-frame]").forEach((btn) => {
    btn.addEventListener("click", () => switchFrame(btn.dataset.frame));
  });
  document.getElementById("btn-go-reports").addEventListener("click", () => switchFrame("reports"));
  document.getElementById("btn-see-all-bills").addEventListener("click", () => switchFrame("pending"));

  // Modal único (+ Novo Gasto)
  document.getElementById("btn-open-modal").addEventListener("click", openNewModal);
  document.querySelectorAll("[data-close-modal='true']").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  // Submit do formulário CRUD
  document.getElementById("expense-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const idVal = document.getElementById("expense-id").value;
    const payload = {
      title: document.getElementById("expense-title").value.trim(),
      category: document.getElementById("expense-category").value,
      amount: parseFloat(document.getElementById("expense-amount").value),
      date: document.getElementById("expense-date").value,
      paymentMethod: document.getElementById("expense-payment").value,
      status: document.getElementById("expense-status").value,
      notes: document.getElementById("expense-notes").value.trim(),
      recurring: document.getElementById("expense-recurring").checked
    };

    if (idVal) {
      state.expenses = ExpenseAPI.update(Number(idVal), payload);
    } else {
      state.expenses = ExpenseAPI.create(payload);
    }
    closeModal();
    renderAll();
  });

  // Buscas nas abas separadas Pendentes e Pagas
  document.getElementById("search-pending").addEventListener("input", (e) => {
    state.searchPending = e.target.value;
    renderPendingAndPaid();
  });

  document.getElementById("search-paid").addEventListener("input", (e) => {
    state.searchPaid = e.target.value;
    renderPendingAndPaid();
  });

  // Eventos do Frame Relatórios
  ["report-start", "report-end", "report-category", "report-payment", "report-status"].forEach((id) => {
    document.getElementById(id).addEventListener("change", () => {
      ReportModule.render(state.expenses, CATEGORIES, PAYMENT_METHODS, formatBRL, formatDateBR);
    });
  });

  document.getElementById("btn-export-csv").addEventListener("click", () => {
    const filtered = ReportModule.render(state.expenses, CATEGORIES, PAYMENT_METHODS, formatBRL, formatDateBR);
    ReportModule.exportCSV(filtered, CATEGORIES, PAYMENT_METHODS);
  });

  document.getElementById("btn-print-report").addEventListener("click", () => {
    ReportModule.render(state.expenses, CATEGORIES, PAYMENT_METHODS, formatBRL, formatDateBR);
    window.print();
  });

  renderAll();
}

document.addEventListener("DOMContentLoaded", init);
