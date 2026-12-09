// Light or dark. Loaded at the top of every page, before the page is drawn, so it never flashes the wrong colours.
// The site follows the phone or computer's own setting until the visitor taps the switch in the top bar; their choice
// is then remembered on this device (localStorage) and wins from then on.
(function () {
  var root = document.documentElement;
  var system = window.matchMedia("(prefers-color-scheme: dark)");
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);

  function current() { return root.getAttribute("data-theme") || (system.matches ? "dark" : "light"); }
  function paint() {
    var dark = current() === "dark";
    var bar = document.querySelector('meta[name="theme-color"]');
    if (bar) bar.setAttribute("content", dark ? "#1b2130" : "#e0574a");
    var button = document.querySelector(".theme-toggle");
    if (button) {
      button.setAttribute("aria-pressed", dark ? "true" : "false");
      button.setAttribute("title", dark ? "Switch to light mode" : "Switch to dark mode");
    }
  }
  system.addEventListener("change", paint);
  document.addEventListener("DOMContentLoaded", function () {
    paint();
    var button = document.querySelector(".theme-toggle");
    if (!button) return;
    button.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      paint();
    });
  });
  paint();
})();
