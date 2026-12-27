"use strict";
// Idioma
const originalText = new WeakMap();
const originalLabels = new WeakMap();
const originalPlaceholders = new WeakMap();
M.applyLanguage = () => {
    document.documentElement.lang = M.lang === "en" ? "en" : "pt-BR";
    M.$$("[data-en]").forEach(el => {
        if (!originalText.has(el)) originalText.set(el,el.textContent);
        el.textContent = M.lang === "en" ? el.dataset.en : originalText.get(el);
    });
    M.$$("[data-en-label]").forEach(el => {
        if (!originalLabels.has(el)) originalLabels.set(el,el.getAttribute("aria-label"));
        el.setAttribute("aria-label",M.lang === "en" ? el.dataset.enLabel : originalLabels.get(el));
    });
    M.$$("[data-en-placeholder]").forEach(el => {
        if (!originalPlaceholders.has(el)) originalPlaceholders.set(el,el.placeholder);
        el.placeholder = M.lang === "en" ? el.dataset.enPlaceholder : originalPlaceholders.get(el);
    });
    document.title = (M.lang === "en" ? document.body.dataset.enTitle : document.body.dataset.title) + " | Maison Café";
    M.$("#language").value = M.lang;
    document.dispatchEvent(new CustomEvent("maison:language"));
};
M.$("#language").addEventListener("change", e => {
    M.lang = e.target.value === "en" ? "en" : "pt";
    M.set("language",M.lang); M.applyLanguage();
});
