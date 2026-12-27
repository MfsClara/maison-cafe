"use strict";

// Funções gerais
const M = window.M = {};
M.$ = (selector, root = document) => root.querySelector(selector);
M.$$ = (selector, root = document) => [...root.querySelectorAll(selector)];
M.get = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem("maison-" + key)) ?? fallback; }
    catch { return fallback; }
};
M.set = (key, value) => {
    try { localStorage.setItem("maison-" + key, JSON.stringify(value)); }
    catch { /* O site continua funcionando sem armazenamento */ }
};
M.lang = M.get("language", "pt") === "en" ? "en" : "pt";
M.tr = (pt, en) => M.lang === "en" ? en : pt;
M.product = id => products.find(p => p.id === Number(id));
M.price = value => new Intl.NumberFormat(M.lang === "en" ? "en-US" : "pt-BR", {
    style: "currency", currency: "BRL"
}).format(value);
M.escape = value => String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[c]);
M.name = p => p[M.lang];
M.category = id => categories.find(c => c.id === id)?.[M.lang] || id;
M.normalize = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
M.photo = p => '<div class="photo product-photo product-' + p.id + '" role="img" aria-label="' + M.escape(M.name(p)) + '"></div>';
M.sort = (list, mode) => {
    if (mode === "asc") list.sort((a,b) => a.price-b.price);
    if (mode === "desc") list.sort((a,b) => b.price-a.price);
    if (mode === "name") list.sort((a,b) => M.name(a).localeCompare(M.name(b)));
    return list;
};

// Notificações
let toastTimer;
M.toast = message => {
    const toast = M.$("#toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.hidden = true, 2400);
};
M.message = (title, text, extra = "") => {
    const dialog = M.$("#messageDialog");
    M.$("#messageContent").innerHTML = '<h2>' + M.escape(title) + '</h2><p>' + M.escape(text) + '</p>' + extra;
    if (!dialog.open) dialog.showModal();
};

// Cards dos produtos
M.card = p => {
    const active = M.favorites?.includes(p.id);
    const name = M.escape(M.name(p));
    return '<article class="product-card"><div class="product-image-wrap">' +
        M.photo(p) + (p.featured ? '<span class="product-tag">' + M.tr("Destaque", "Featured") + '</span>' : '') +
        '<button class="product-fav ' + (active ? 'active' : '') + '" data-fav="' + p.id +
        '" aria-pressed="' + Boolean(active) + '" aria-label="' + M.escape(M.tr(active ? "Remover dos favoritos: " : "Adicionar aos favoritos: ", active ? "Remove from favorites: " : "Add to favorites: ") + name) + '">' + (active ? "♥" : "♡") + '</button></div>' +
        '<div class="product-info"><span class="product-category">' + M.category(p.cat) + '</span><h3>' + name + '</h3><p>' +
        M.escape(p.desc[M.lang === "en" ? 1 : 0]) + '</p><button class="details-btn" data-detail="' + p.id + '">' +
        M.tr("Ver detalhes", "View details") + '</button><div class="product-bottom"><strong class="price">' +
        M.price(p.price) + '</strong><button class="product-add" data-add="' + p.id + '" aria-label="' +
        M.escape(M.tr("Adicionar ao carrinho: ", "Add to cart: ") + name) + '">+</button></div></div></article>';
};
M.renderFeatured = () => {
    const grid = M.$("#featured");
    if (grid) grid.innerHTML = [3,9,19,23].map(M.product).map(M.card).join("");
};
let category = "all";
M.renderMenu = () => {
    const grid = M.$("#menuProducts");
    if (!grid) return;
    const term = M.normalize(M.$("#search").value);
    const max = Number(M.$("#maxPrice").value);
    const only = M.$("#onlyFavorites").checked;
    const list = M.sort(products.filter(p =>
        (category === "all" || p.cat === category) && p.price <= max &&
        (!only || M.favorites.includes(p.id)) &&
        M.normalize([p.pt,p.en,...p.desc,...p.ingredients,M.category(p.cat)].join(" ")).includes(term)
    ), M.$("#sort").value);
    grid.innerHTML = list.length ? list.map(M.card).join("") : '<p class="empty" style="grid-column:1/-1">' + M.tr("Nenhum produto encontrado.", "No products found.") + '</p>';
    M.$("#resultCount").textContent = list.length + M.tr(" produtos encontrados", " products found");
    M.$("#maxLabel").textContent = M.price(max);
    M.$$("[data-category]").forEach(b => {
        const active = b.dataset.category === category;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", active);
    });
};
function initMenu() {
    if (!M.$("#menuProducts")) return;
    const query = new URLSearchParams(location.search).get("categoria");
    const aliases = {"cafes-quentes":"hot","cafes-gelados":"iced","outras-bebidas":"drinks","doces":"pastry","salgados":"savory"};
    const wanted = aliases[query] || query;
    category = categories.some(c => c.id === wanted) ? wanted : "all";
    M.$$("[data-category]").forEach(b => b.addEventListener("click", () => {
        category = b.dataset.category; M.renderMenu();
    }));
    ["search","sort","maxPrice","onlyFavorites"].forEach(id => M.$("#"+id).addEventListener("input", M.renderMenu));
    M.$("#resetFilters").addEventListener("click", () => {
        category = "all"; M.$("#search").value = ""; M.$("#sort").value = "default";
        M.$("#maxPrice").value = 50; M.$("#onlyFavorites").checked = false; M.renderMenu();
    });
    M.renderMenu();
}

// Detalhes dos produtos
let detailId = null;
M.renderDetail = () => {
    const p = M.product(detailId);
    if (!p) return;
    const i = M.lang === "en" ? 1 : 0;
    const active = M.favorites.includes(p.id);
    M.$("#productDetail").innerHTML = '<div class="product-detail-grid">' + M.photo(p) +
        '<div class="product-detail-copy"><span class="eyebrow">' + M.category(p.cat) + '</span><h2>' + M.escape(M.name(p)) +
        '</h2><p>' + M.escape(p.desc[i]) + '</p><strong>' + M.tr("Ingredientes", "Ingredients") + '</strong><p>' +
        M.escape(p.ingredients[i]) + '</p><p class="muted">' + M.tr("Ingredientes ilustrativos; não use para decisões sobre alergias.", "Illustrative ingredients; not for allergy decisions.") +
        '</p><strong class="price">' + M.price(p.price) + '</strong><button class="button" data-add="' + p.id + '">' + M.tr("Adicionar ao carrinho", "Add to cart") +
        '</button><button class="button outline" data-fav="' + p.id + '" aria-pressed="' + active + '">' +
        (active ? M.tr("♥ Remover dos favoritos","♥ Remove favorite") : M.tr("♡ Salvar favorito","♡ Save favorite")) + '</button></div></div>';
};
document.addEventListener("click", event => {
    const detail = event.target.closest("[data-detail]");
    if (detail) { detailId = Number(detail.dataset.detail); M.renderDetail(); M.$("#productDialog").showModal(); }
    const close = event.target.closest("[data-close]");
    if (close) M.$("#" + close.dataset.close)?.close();
});

// Menu mobile e tema
function initNavigation() {
    const nav = M.$("#nav"), toggle = M.$("#menuToggle");
    function close() { nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); }
    toggle.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", String(nav.classList.toggle("open")));
    });
    document.addEventListener("click", e => { if (!nav.contains(e.target) && !toggle.contains(e.target)) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    matchMedia("(min-width:901px)").addEventListener("change", e => { if (e.matches) close(); });
    const theme = M.$("#theme");
    const saved = M.get("theme", "light");
    function setTheme(value) {
        document.documentElement.dataset.theme = value;
        theme.textContent = value === "dark" ? "☀" : "☾";
        theme.setAttribute("aria-pressed", String(value === "dark"));
        M.set("theme", value);
    }
    setTheme(saved === "dark" ? "dark" : "light");
    theme.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
    M.$("#closeConcept").addEventListener("click", () => { M.$(".concept").hidden = true; M.set("conceptClosed",true); });
    if (M.get("conceptClosed", false)) M.$(".concept").hidden = true;
}
// Rolagem e carregamento
function initEffects() {
    const top = M.$("#backTop");
    const update = () => top.hidden = scrollY < 450;
    window.addEventListener("scroll", update, {passive:true});
    top.addEventListener("click", () => window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"}));
    update();
    if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
        const observer = new IntersectionObserver(entries => entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
        }), {threshold:.08});
        M.$$(".reveal").forEach(el => observer.observe(el));
        document.documentElement.classList.add("js");
    }
    const loader = M.$("#loader");
    if (!M.get("seen", false) && document.readyState !== "complete" && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
        loader.hidden = false;
        const finish = () => { loader.hidden = true; M.set("seen", true); };
        window.addEventListener("load", finish, {once:true}); setTimeout(finish, 650);
    }
    M.$("#year").textContent = new Date().getFullYear();
}
// Iniciar
document.addEventListener("DOMContentLoaded", () => {
    initNavigation(); initEffects(); initMenu(); M.renderFeatured();
    M.applyLanguage?.();
});
document.addEventListener("maison:language", () => { M.renderFeatured(); M.renderMenu(); M.renderDetail(); });
