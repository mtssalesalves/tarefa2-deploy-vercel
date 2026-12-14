const ChartsModule = {
  formatShortBRL(value) {
    if (value >= 1000) return `R$${(value / 1000).toFixed(1)}k`;
    return `R$${Math.round(value)}`;
  },

  /**
   * Monta os últimos 6 meses com base no mês selecionado e nos lançamentos reais.
   */
  renderMonthlyChart(container, allExpenses, selectedMonth) {
    if (!container) return;

    const [yearStr, monthStr] = (selectedMonth || "2026-12").split("-");
    const baseDate = new Date(Number(yearStr), Number(monthStr) - 1, 1);
    const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

    // Série base histórica simulada para meses anteriores sem lançamentos
    const baseline = [3120, 3450, 3290, 3680, 3540, 0];
    const series = [];

    for (let i = 5; i >= 0; i--) {
      const d = new Date(baseDate.getFullYear(), baseDate.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const realSum = allExpenses
        .filter((e) => e.date.startsWith(key))
        .reduce((acc, e) => acc + Number(e.amount), 0);

      const val = realSum > 0 ? realSum : (i === 0 ? 0 : baseline[5 - i]);
      series.push({
        label: `${monthNames[d.getMonth()]}/${String(d.getFullYear()).slice(-2)}`,
        value: val,
        isCurrent: i === 0
      });
    }

    const maxVal = Math.max(...series.map((s) => s.value), 500);

    container.innerHTML = `
      <div class="chart-bars">
        ${series
          .map((item) => {
            const pct = Math.max(4, Math.round((item.value / maxVal) * 100));
            return `
              <div class="chart-bar-col" title="${item.label}: R$ ${item.value.toFixed(2).replace(".", ",")}">
                <span class="chart-bar-val">${this.formatShortBRL(item.value)}</span>
                <div class="chart-bar-fill ${item.isCurrent ? "is-current" : ""}" style="height: ${pct}%"></div>
                <span class="chart-bar-label">${item.label}</span>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  },

  /**
   * Renderiza barras proporcionais por categoria em relação ao total geral do mês.
   */
  renderCategoryBreakdown(container, filteredExpenses, allMonthExpenses, categoriesMap, formatBRL) {
    if (!container) return;

    if (!filteredExpenses.length) {
      container.innerHTML = `<p class="card__subtitle">Sem lançamentos para exibir neste mês.</p>`;
      return;
    }

    const grandTotal = allMonthExpenses.reduce((acc, e) => acc + Number(e.amount), 0);
    const totals = {};
    filteredExpenses.forEach((e) => {
      const val = Number(e.amount);
      totals[e.category] = (totals[e.category] || 0) + val;
    });

    const sorted = Object.entries(totals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    container.innerHTML = sorted
      .map(([catKey, sum]) => {
        const cat = categoriesMap[catKey] || { label: catKey };
        const pct = grandTotal > 0 ? Math.round((sum / grandTotal) * 100) : 0;
        return `
          <div class="breakdown-item">
            <div class="breakdown-item__top">
              <span>${cat.label} (${pct}% do mês)</span>
              <span>${formatBRL(sum)}</span>
            </div>
            <div class="breakdown-track">
              <div class="breakdown-fill" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }
};
