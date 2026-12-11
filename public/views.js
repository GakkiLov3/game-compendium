/* Per-page view counts, powered by GoatCounter.
 *
 * Set GC_HOST to your account name (the subdomain of your dashboard) and switch
 * on "Allow adding visitor counts on your website" in the site settings there.
 */

(function () {
  var GC_HOST = "gakkilov3.goatcounter.com";
  var BASE = "/game-compendium";

  // Count by content path, not by repository name: /game-compendium/maths/x/ and
  // /game-compendium/zh/maths/x/ both become /maths/x/. Renaming the repo or
  // changing the domain then never breaks the counter keys. The counts from the
  // old /cat-companion/ prefix stay in the dashboard as history; they were only
  // a couple of views, so the new scheme starts clean.
  function norm(path) {
    var p = path.replace(new RegExp("^" + BASE + "(?=/|$)"), "");
    p = p.replace(/^\/zh(?=\/|$)/, "");
    return p || "/";
  }

  // 1. Report the pageview. The path override has to be in place before
  //    count.js loads, otherwise it reads location.pathname itself.
  window.goatcounter = { path: norm };

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://gc.zgo.at/count.js";
  script.setAttribute("data-goatcounter", "https://" + GC_HOST + "/count");
  document.head.appendChild(script);

  // 2. Render the count below the article.
  var ready = window.document$ || {
    subscribe: function (fn) {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", fn);
      } else {
        fn();
      }
    },
  };

  ready.subscribe(function () {
    var content = document.querySelector(".sl-markdown-content");
    if (!content || document.querySelector(".cat-views")) return;

    var path = norm(location.pathname);
    var isZh = new RegExp("^" + BASE + "/zh(?=/|$)").test(location.pathname);

    var box = document.createElement("p");
    box.className = "cat-views";
    content.insertAdjacentElement("afterend", box);

    // The counter API answers 404 with {"count": "0"} for pages it has never
    // seen, so the body is parsed whatever the status is.
    fetch("https://" + GC_HOST + "/counter" + encodeURI(path) + ".json")
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        // GoatCounter formats the number for the account ("1,234" or "1 234"),
        // so the value is kept as printed and only the plural check parses it.
        var shown = String(data.count);
        var n = parseInt(shown.replace(/[^0-9]/g, ""), 10) || 0;
        box.textContent = isZh
          ? "本页已被浏览 " + shown + " 次"
          : "Viewed " + shown + (n === 1 ? " time" : " times");
      })
      .catch(function () {
        box.remove();
      });
  });
})();
