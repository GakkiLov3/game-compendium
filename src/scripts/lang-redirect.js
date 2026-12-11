/* Language redirect, inlined into <head> before the page paints.
 *
 * First visit: a Chinese-first browser goes to the /zh/ copy of the page.
 * The choice made in Starlight's language picker is remembered, and wins
 * over the browser language from then on.
 *
 * The base path lives in BASE below; keep it in sync with astro.config.mjs
 * (the same note is in AGENTS.md section 8).
 */
(function () {
  var BASE = "/game-compendium";
  var KEY = "gc-lang";

  function save(lang) {
    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {}
  }

  function toZh() {
    var rest = location.pathname.slice(BASE.length);
    location.replace(BASE + "/zh" + rest + location.search + location.hash);
  }

  // Starlight's picker is a <select> inside <starlight-lang-select>; remember
  // which option was chosen so the next visit does not override it.
  document.addEventListener("change", function (event) {
    var select = event.target;
    if (!select || select.tagName !== "SELECT") return;
    if (!select.closest || !select.closest("starlight-lang-select")) return;
    save(String(select.value).indexOf(BASE + "/zh") === 0 ? "zh" : "en");
  });

  if (location.pathname.indexOf(BASE + "/zh") === 0) return;

  var pref = null;
  try {
    pref = localStorage.getItem(KEY);
  } catch (e) {}

  if (pref === "zh") {
    toZh();
    return;
  }
  if (pref === "en") return;

  var langs =
    navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ""];

  if (String(langs[0] || "").toLowerCase().indexOf("zh") !== 0) return;

  toZh();
})();
