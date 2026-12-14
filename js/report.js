/**
 * Módulo de Relatórios do Período
 * Filtra por intervalo de datas, categoria, forma de pagamento e status;
 * calcula média diária, exibe resumo por forma de pagamento e exporta CSV.
 */

const ReportModule = {
  filter(expenses, { start, end, category, paymentMethod, status }) {
    return expenses.filter((e) => {
      if (start && e.date < start) return false;
      if (end && e.date > end) return false;
      if (category && category !== "all" && e.category !== category) return false;
      if (paymentMethod && paymentMethod !== "all" && (e.paymentMethod || "pix") !== paymentMethod) return false;
      if (status && status !== "all" && e.status !== status) return false;
      return true;
    });
  },

  computeDaysSpan(filtered, start, end) {
    if (start && end && end >= start) {
      const diff = (new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24);
      return Math.max(1, Math.round(diff) + 1);
    }
    if (!filtered.length) return 30;
    const dates = filtered.map((e) => e.date).sort();
    const minD = new Date(dates[0]);
    const maxD = new Date(dates[dates.length - 1]);
    const diff = (maxD - minD) / (1000 * 60 * 60 * 24);
    return Math.max(1, Math.round(diff) + 1);
  },

  renderPaymentSummary(filtered, paymentMethods, formatBRL) {
    const container = document.getElementById("report-payment-summary");
    if (!container) return;

    const keys = ["cartao", "dinheiro", "pix", "ticket"];
    container.innerHTML = keys
      .map((k) => {
        const pm = paymentMethods[k];
        const items = filtered.filter((e) => (e.paymentMethod || "pix") === k);
        const sum = items.reduce((a, e) => a + Number(e.amount), 0);
        return `
          <article class="payment-summary-card">
            <div class="payment-summary-card__left">
              <div class="payment-summary-card__icon payment-pill--${k}">${pm.icon}</div>
              <div>
                <div class="kpi-card__label">Gasto via ${pm.label}</div>
                <div class="kpi-card__hint">${items.length} lançamento(s)</div>
              </div>
            </div>
            <strong class="kpi-card__value">${formatBRL(sum)}</strong>
          </article>
        `;
      })
      .join("");
  },

  render(expenses, categoriesMap, paymentMethods, formatBRL, formatDateBR) {
    const start = document.getElementById("report-start").value;
    const end = document.getElementById("report-end").value;
    const category = document.getElementById("report-category").value;
    const paymentMethod = document.getElementById("report-payment").value;
    const status = document.getElementById("report-status").value;

    const filtered = this.filter(expenses, { start, end, category, paymentMethod, status });
    const total = filtered.reduce((acc, e) => acc + Number(e.amount), 0);
    const paid = filtered.filter((e) => e.status === "Pago").reduce((a, e) => a + Number(e.amount), 0);
    const pending = filtered.filter((e) => e.status === "Pendente").reduce((a, e) => a + Number(e.amount), 0);
    const daysSpan = this.computeDaysSpan(filtered, start, end);
    const dailyAvg = total / daysSpan;

    document.getElementById("rep-total").textContent = formatBRL(total);
    document.getElementById("rep-count").textContent = `${filtered.length} registro(s)`;
    document.getElementById("rep-daily-avg").textContent = formatBRL(dailyAvg);
    document.getElementById("rep-days-span").textContent = `${daysSpan} dia(s) analisados`;
    document.getElementById("rep-paid").textContent = formatBRL(paid);
    document.getElementById("rep-pending").textContent = formatBRL(pending);

    this.renderPaymentSummary(filtered, paymentMethods, formatBRL);

    const rangeText = start || end
      ? `Período: ${start ? formatDateBR(start) : "início"} até ${end ? formatDateBR(end) : "hoje"}`
      : "Todos os lançamentos cadastrados";
    document.getElementById("rep-range-label").textContent = rangeText;

    const tbody = document.getElementById("report-table-body");
    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="6">Nenhum lançamento encontrado para os filtros selecionados.</td></tr>`;
      return filtered;
    }

    tbody.innerHTML = filtered
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((e) => {
        const cat = categoriesMap[e.category] || { label: e.category };
        const pmKey = e.paymentMethod || "pix";
        const pm = paymentMethods[pmKey] || paymentMethods.pix;
        const badgeCls = e.status === "Pago" ? "badge--success" : "badge--warning";
        return `
          <tr>
            <td>${formatDateBR(e.date)}</td>
            <td><strong>${e.title}</strong></td>
            <td>${cat.label}</td>
            <td><span class="payment-pill payment-pill--${pmKey}">${pm.icon} ${pm.label}</span></td>
            <td><span class="badge ${badgeCls}">${e.status}</span></td>
            <td class="text-right"><strong>${formatBRL(e.amount)}</strong></td>
          </tr>
        `;
      })
      .join("");

    return filtered;
  },

  exportCSV(filtered, categoriesMap, paymentMethods) {
    if (!filtered.length) {
      alert("Não há dados no filtro atual para exportar.");
      return;
    }

    const header = ["Data", "Descrição", "Categoria", "Forma de Pagamento", "Status", "Valor (R$)", "Observações"];
    const rows = filtered.map((e) => {
      const cat = (categoriesMap[e.category] || { label: e.category }).label;
      const pm = (paymentMethods[e.paymentMethod || "pix"] || { label: "Pix" }).label;
      return [
        e.date,
        `"${(e.title || "").replace(/"/g, '""')}"`,
        `"${cat}"`,
        `"${pm}"`,
        e.status,
        Number(e.amount).toFixed(2).replace(".", ","),
        `"${(e.notes || "").replace(/"/g, '""')}"`
      ].join(";");
    });

    const csvContent = "\uFEFF" + [header.join(";"), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `relatorio-gastos-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
};
