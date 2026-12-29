document.addEventListener("componentsLoaded", () => {
const $ = id => document.getElementById(id);
const show = t => $("message").textContent = t;
const row = (a, b) => `<div class="category-item"><span>${a}</span><strong>${b}</strong></div>`;
function load() {
    if (!$("list").innerHTML) $("list").textContent = "Cargando...";
    cached("/categories", list => $("list").innerHTML = list.map(c => row(`${esc(c.name)} · ${c.kind === "expense" ? "Gasto" : "Ingreso"}`,
        c.id ? `<button class="btn btn-sm btn-danger" data-id="${c.id}">Eliminar</button>` : "Predeterminada")).join("")).catch(e => show(e.message));
}
$("categoryForm").onsubmit = async e => {
    e.preventDefault();
    try { await api("/categories", "POST", { name: $("name").value, kind: $("kind").value }); e.target.reset(); show("Categoría agregada"); load(); }
    catch (err) { show(err.message); }
};
$("list").onclick = async e => {
    const id = e.target.dataset.id;
    if (id) { await api(`/categories/${id}`, "DELETE"); show("Categoría eliminada"); load(); }
};
load();
});
