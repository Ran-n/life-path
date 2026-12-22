/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:36.129384
+ Revised: 	2026/12/22 10:07:51.551873
*/

/*
 * Dark/light theme toggle, shared across pages.
 * Required markup: <button class="theme-btn" id="theme-toggle" type="button"></button>
 * The head of every page must also run the anti-flash snippet that sets
 * data-theme on <html> before the stylesheet loads (see index.html/numbers.html).
 * Needs storage.js loaded first. Pages call updateLabel(I18N.t) again whenever
 * the language changes, so the toggle's label follows it.
 */
(function (global) {
  var STORAGE_KEY = 'lifepath-theme';
  var OS_DARK = window.matchMedia('(prefers-color-scheme: dark)');

  // The visitor's own choice, or null until they make one.
  function storedTheme() {
    var value = SafeStorage.get(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  }

  // Until the visitor picks a theme, the page follows the system's, as breren.com does.
  function effectiveTheme() {
    return storedTheme() || (OS_DARK.matches ? 'dark' : 'light');
  }

  function applyTheme(theme) {
    var root = document.documentElement;
    root.classList.add('theme-switching');
    root.setAttribute('data-theme', theme);
    var btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = theme === 'light' ? '🌙' : '☀️';
    tagOutboundLinks(theme);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        root.classList.remove('theme-switching');
      });
    });
  }

  // Carries the current theme onto links back to breren.com via ?theme=,
  // since localStorage can't cross that origin boundary.
  function tagOutboundLinks(theme) {
    document.querySelectorAll('a.topbar-logo').forEach(function (a) {
      try {
        var url = new URL(a.href, location.href);
        url.searchParams.set('theme', theme);
        a.href = url.toString();
      } catch (e) {
        console.warn('Life Path: could not tag the link back to breren.com with the theme.', e);
      }
    });
  }

  function updateLabel(t) {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    var label = t(effectiveTheme() === 'light' ? 'themeToDark' : 'themeToLight');
    btn.setAttribute('aria-label', label);
    btn.title = label;
  }

  function setupThemeToggle(t) {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    applyTheme(effectiveTheme());
    updateLabel(t);
    btn.addEventListener('click', function () {
      var next = effectiveTheme() === 'light' ? 'dark' : 'light';
      SafeStorage.set(STORAGE_KEY, next);
      applyTheme(next);
      updateLabel(t);
    });
    OS_DARK.addEventListener('change', function () {
      if (storedTheme()) return;
      applyTheme(effectiveTheme());
      updateLabel(t);
    });
  }

  global.Theme = {
    effectiveTheme: effectiveTheme,
    applyTheme: applyTheme,
    setupThemeToggle: setupThemeToggle,
    updateLabel: updateLabel
  };
})(window);
