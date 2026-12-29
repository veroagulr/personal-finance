document.addEventListener("componentsLoaded", () => {
const $ = id => document.getElementById(id);
const show = t => $("message").textContent = t;
const row = (a, b) => `<div class="category-item"><span>${a}</span><strong>${b}</strong></div>`;
$("metrics").textContent = $("tips").textContent = "Cargando...";
const fail = e => show(e.message);
cached("/financial-summary/analysis", a => {
    const money = v => `S/ ${Number(v).toFixed(2)}`;
    $("metrics").innerHTML = row("Ingresos", money(a.total_income)) + row("Gastos", money(a.total_expense))
        + row("Balance", money(a.balance)) + row("Tasa de ahorro", `${a.savings_rate}%`)
        + row("Gasto sobre ingresos", `${a.expense_rate}%`)
        + row("Categoría con mayor gasto", esc(a.highest_expense_category || "Sin datos"));
}).catch(fail);
cached("/financial-summary/recommendations", r => {
    $("tips").innerHTML = r.recommendations.map(t => `<div class="category-item">${esc(t)}</div>`).join("");
}).catch(fail);
});
