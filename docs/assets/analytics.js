/*
 * Google Analytics 4 com Consent Mode v2 e banner de consentimento.
 *
 * Antes do aceite, o GA roda com analytics_storage negado: não grava
 * cookies e só envia pings anônimos. "Aceitar" libera os cookies de
 * análise; "Recusar" mantém negado. A escolha fica no localStorage e pode
 * ser revista por qualquer elemento com o atributo data-consent-open.
 */
(function () {
  "use strict";

  var GA_ID = "G-H6RZTXW5FE";
  var KEY = "lmde-consent";
  if (!/^G-[A-Z0-9]+$/.test(GA_ID)) return;
  // Só mede no site publicado: visitas locais (localhost) não entram nos relatórios.
  if (location.hostname !== "lm-deckenhancer.lucasfsanti.dev") return;

  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) { /* armazenamento bloqueado */ }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag("consent", "default", {
    analytics_storage: stored === "granted" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  gtag("set", "ads_data_redaction", true);
  gtag("js", new Date());
  gtag("config", GA_ID);

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);

  function save(choice) {
    try { localStorage.setItem(KEY, choice); } catch (e) { /* ignora */ }
    gtag("consent", "update", { analytics_storage: choice });
    if (choice === "denied") {
      // Apaga cookies _ga gravados por um aceite anterior.
      document.cookie.split(";").forEach(function (c) {
        var name = c.split("=")[0].trim();
        if (/^_ga/.test(name)) {
          document.cookie = name + "=; Max-Age=0; path=/";
          document.cookie = name + "=; Max-Age=0; path=/; domain=." + location.hostname.split(".").slice(-2).join(".");
          document.cookie = name + "=; Max-Age=0; path=/; domain=" + location.hostname;
        }
      });
    }
  }

  // Cliques nos botões de instalação, por navegador e posição na página.
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a.store[data-browser]");
    if (!a) return;
    gtag("event", "install_click", {
      browser: a.getAttribute("data-browser"),
      placement: a.closest(".final") ? "final" : "hero"
    });
  });

  var banner = null;

  function hide() {
    if (banner) { banner.remove(); banner = null; }
  }

  function show() {
    if (banner) return;
    if (!document.getElementById("lmde-consent-style")) {
      var st = document.createElement("style");
      st.id = "lmde-consent-style";
      st.textContent =
        ".lmde-consent{position:fixed;z-index:2147483000;left:1rem;right:1rem;bottom:1rem;max-width:640px;margin:0 auto;" +
        "background:#212529;color:#fff;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.3);padding:1rem 1.2rem;" +
        "font:15px/1.5 \"Open Sans\",\"Segoe UI\",system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:.8rem 1rem;align-items:center}" +
        ".lmde-consent p{margin:0;flex:1 1 300px}" +
        ".lmde-consent a{color:#ffb38a}" +
        ".lmde-consent-actions{display:flex;gap:.6rem}" +
        ".lmde-consent button{font:inherit;font-weight:700;border-radius:8px;padding:.45rem 1rem;cursor:pointer;border:2px solid #fff}" +
        ".lmde-consent .lmde-yes{background:#fff;color:#212529}" +
        ".lmde-consent .lmde-no{background:transparent;color:#fff}" +
        ".lmde-consent button:focus-visible{outline:3px solid #ff5a00;outline-offset:2px}";
      document.head.appendChild(st);
    }
    var base = document.querySelector('link[rel="canonical"]');
    var privacy = base ? new URL("/privacidade.html", base.href).href : "/privacidade.html";
    banner = document.createElement("div");
    banner.className = "lmde-consent";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Consentimento de cookies");
    banner.innerHTML =
      '<p>Usamos o Google Analytics para saber quantas pessoas visitam o site. Os cookies de análise só são gravados se você aceitar. ' +
      '<a href="' + privacy + '#site">Saiba mais</a>.</p>' +
      '<div class="lmde-consent-actions">' +
      '<button type="button" class="lmde-no">Recusar</button>' +
      '<button type="button" class="lmde-yes">Aceitar</button></div>';
    banner.querySelector(".lmde-yes").addEventListener("click", function () { save("granted"); hide(); });
    banner.querySelector(".lmde-no").addEventListener("click", function () { save("denied"); hide(); });
    document.body.appendChild(banner);
  }

  document.addEventListener("click", function (ev) {
    var t = ev.target.closest && ev.target.closest("[data-consent-open]");
    if (!t) return;
    ev.preventDefault();
    show();
  });

  function init() {
    var openers = document.querySelectorAll("[data-consent-open]");
    for (var i = 0; i < openers.length; i++) openers[i].hidden = false;
    if (stored !== "granted" && stored !== "denied") show();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
