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

(async function () {
    if (!localStorage.getItem("access_token")) return logout();
    await Promise.all([
        loadComponent("sidebar-container", "components/sidebar.html"),
        loadComponent("topbar-container", "components/topbar.html")
    ]);
    const page = location.pathname.split("/").pop();
    document.querySelectorAll(".sidebar-link").forEach(a => a.classList.toggle("active", a.getAttribute("href") === page));
    document.getElementById("logoutButton").addEventListener("click", logout);
    document.dispatchEvent(new Event("componentsLoaded"));
    const user = await api("/users/me");
    document.getElementById("userName").textContent = user.username;
    document.getElementById("userEmail").textContent = user.email;
    document.getElementById("userAvatar").textContent =
        document.getElementById("topUserAvatar").textContent = user.username[0].toUpperCase();
    await fillSelects();
})();
