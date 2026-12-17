// Smooth-scroll only for an actual in-page link click, never on load/reload with
// a #hash already in the URL (that used to animate via CSS scroll-behavior: smooth).
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.addEventListener("click", function (e) {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return;
    var a = e.target.closest('a[href^="#"]');
    if (
      !a ||
      a.classList.contains("skip-link") ||
      a.hasAttribute("download") ||
      (a.target && a.target !== "_self")
    )
      return;
    var id = a.getAttribute("href").slice(1);
    var el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", "#" + id);
  });
})();

// Apply the saved theme before paint, then attach the toggle when its button exists.
(function () {
  var root = document.documentElement,
    key = "sleak-theme";
  function storageError(error) {
    if (error.name !== "SecurityError" && error.name !== "QuotaExceededError")
      throw error;
    console.warn("Sleak could not save the theme preference.", error);
  }
  try {
    var saved = localStorage.getItem(key);
    if (saved === "light" || saved === "dark")
      root.setAttribute("data-theme", saved);
  } catch (error) {
    storageError(error);
  }
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("tt");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var dark = matchMedia("(prefers-color-scheme: dark)").matches;
      var cur = root.getAttribute("data-theme") || (dark ? "dark" : "light");
      var next = cur === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem(key, next);
      } catch (error) {
        storageError(error);
      }
    });
  });
})();
