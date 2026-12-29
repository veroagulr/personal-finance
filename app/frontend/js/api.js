const API = location.port === "5500" ? "http://127.0.0.1:8000" : "";

const esc = (t) => String(t ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

async function api(path, method = "GET", body) {
    const token = localStorage.getItem("access_token");
    const res = await fetch(API + path, {
        method,
        headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
        body: body && JSON.stringify(body)
    });
    const data = await res.json();
    if (res.status === 401 && token) logout();
    if (!res.ok) throw new Error(Array.isArray(data.detail) ? data.detail.map(e => e.msg).join(", ") : data.detail);
    return data;
}

function logout() {
    localStorage.removeItem("access_token");
    sessionStorage.clear();
    location.href = "index.html";
}

// La API pagina de 100 en 100: se recorren todas las páginas
async function fetchAll(path) {
    let all = [], page = 1, rows;
    do { rows = await api(`${path}?limit=100&page=${page++}`); all = all.concat(rows); } while (rows.length === 100);
    return all;
}

// Muestra al instante lo último cargado y luego lo actualiza
async function cached(path, render) {
    const old = sessionStorage.getItem(path);
    if (old) render(JSON.parse(old));
    const data = await api(path);
    const fresh = JSON.stringify(data);
    if (fresh === old) return; // sin cambios: no se vuelve a dibujar
    sessionStorage.setItem(path, fresh);
    render(data);
}
