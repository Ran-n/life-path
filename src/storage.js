/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:58:34.399850
+ Revised: 	2026/12/22 10:07:51.600754
*/

/*
 * localStorage wrapper shared by every page. Browsers that block site
 * storage (strict privacy settings, some embedded views) throw on any
 * localStorage access; going through here means a blocked store only costs
 * the remembered settings, never the page itself. The first failure is
 * reported once on the console.
 */
(function (global) {
  var warned = false;

  function attempt(action, fallback) {
    try {
      return action();
    } catch (e) {
      if (!warned) {
        warned = true;
        console.warn('Life Path: browser storage is unavailable, so settings will not be remembered.', e);
      }
      return fallback;
    }
  }

  global.SafeStorage = {
    get: function (key) {
      return attempt(function () { return global.localStorage.getItem(key); }, null);
    },
    set: function (key, value) {
      attempt(function () { global.localStorage.setItem(key, value); });
    },
    remove: function (key) {
      attempt(function () { global.localStorage.removeItem(key); });
    }
  };
})(window);
