/* ============================================================
   W3grads - light / dark theme controller
   ------------------------------------------------------------
   Loaded in <head> (not deferred) so the stored choice is applied
   before first paint, which avoids a flash of the wrong theme.
   Falls back to the phone's system setting when the user has not
   chosen explicitly.
   ============================================================ */
(function () {
  "use strict";

  var KEY = "w3grads-theme";
  var root = document.documentElement;

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; } // private mode
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* non-fatal */ }
  }
  function systemDark() {
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  function current() {
    var t = root.getAttribute("data-theme");
    return t === "light" || t === "dark" ? t : (systemDark() ? "dark" : "light");
  }

  /* 1) Apply the stored choice immediately, before the page paints. */
  var saved = stored();
  if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);

  function syncButtons() {
    var isDark = current() === "dark";
    var label = isDark ? "Switch to light theme" : "Switch to dark theme";
    var btns = document.querySelectorAll(".theme-toggle");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-label", label);
      btns[i].setAttribute("title", label);
      btns[i].setAttribute("aria-pressed", isDark ? "true" : "false");
    }
  }

  function init() {
    syncButtons();

    // Delegated so it works for every toggle on the page, including
    // markup rendered after load.
    document.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest(".theme-toggle") : null;
      if (!btn) return;
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      save(next);
      syncButtons();
    });

    // Follow the system theme while the user has not made a choice.
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function () { if (!stored()) syncButtons(); };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
