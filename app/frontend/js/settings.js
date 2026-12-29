document.addEventListener("componentsLoaded", () => {
const $ = id => document.getElementById(id);
const show = t => $("message").textContent = t;
const row = (a, b) => `<div class="category-item"><span>${a}</span><strong>${b}</strong></div>`;
async function send(e, path, body) {
    e.preventDefault();
    try { show((await api(path, "PUT", body)).message); e.target.reset(); }
    catch (err) { show(err.message); }
}
$("profileForm").onsubmit = e => send(e, "/users/me", { username: $("username").value });
$("passwordForm").onsubmit = e => send(e, "/users/me/password", { current_password: $("current").value, new_password: $("new").value });
});
