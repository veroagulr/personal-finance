async function loadComponent(id, path) {
    const box = document.getElementById(id);
    if (box) box.innerHTML = await (await fetch(path)).text();
}

async function fillSelects() {
    const list = await api("/categories");
    const selects = { expenseCategory: "expense", editCategory: "expense", incomeSource: "income", editSource: "income" };
    for (const [id, kind] of Object.entries(selects)) {
        const select = document.getElementById(id);
        if (!select) continue;
        select.length = 1;
        list.filter(c => c.kind === kind).forEach(c => select.add(new Option(c.name, c.name)));
    }
}

const PARTS = { "sidebar-container": "components/sidebar.html", "topbar-container": "components/topbar.html" };

function showUser(user) {
    document.getElementById("userName").textContent = user.username;
    document.getElementById("userEmail").textContent = user.email;
    document.getElementById("userAvatar").textContent =
        document.getElementById("topUserAvatar").textContent = user.username[0].toUpperCase();
}

function markActive() {
    const page = location.pathname.split("/").pop();
    document.querySelectorAll(".sidebar-link").forEach(a => a.classList.toggle("active", a.getAttribute("href") === page));
}

// El menú guardado se pinta de inmediato, antes de que se vea la página
for (const [id, path] of Object.entries(PARTS)) {
    const box = document.getElementById(id);
    if (box) box.innerHTML = sessionStorage.getItem(path) || "";
}
markActive();

document.addEventListener("DOMContentLoaded", async () => {
    if (!localStorage.getItem("access_token")) return logout();
    await Promise.all(Object.entries(PARTS).map(async ([id, path]) => {
        if (sessionStorage.getItem(path)) return;
        await loadComponent(id, path);
        sessionStorage.setItem(path, document.getElementById(id).innerHTML);
    }));
    markActive();
    document.getElementById("logoutButton").addEventListener("click", logout);
    document.dispatchEvent(new Event("componentsLoaded"));
    await cached("/users/me", showUser);
    await fillSelects();
});
