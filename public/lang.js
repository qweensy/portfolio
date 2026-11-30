function applyLang(lang, dict) {
  const t = dict[lang] || dict.de;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (t[k]) el.textContent = t[k];
  });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    const active = b.getAttribute("data-lang-btn") === lang;
    b.classList.toggle("bg-[#0038FF]", active);
    b.classList.toggle("text-white", active);
    b.classList.toggle("text-zinc-400", !active);
  });
  localStorage.setItem("site_lang", lang);
}

window.initI18n = function(dict) {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.getAttribute("data-lang-btn"), dict));
  });
  const saved = localStorage.getItem("site_lang");
  if (saved && dict[saved]) applyLang(saved, dict);
};
