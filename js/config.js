// Server base URL for the shared leaderboard (CONTRACT.md 7.6). Classic script, loaded before the modules.
// Empty = no server: the site behaves exactly as in phase 1. tools/build-site.mjs fills it in from server/api-url.txt.
window.ARCADE_API = '';

(function () {
  try {
    var host = location.hostname;
    if (host !== 'localhost' && host !== '127.0.0.1') return;
    var KEY = 'arcade:api';
    var ok = function (v) {
      try {
        var u = new URL(v);
        if (u.username || u.password || u.search || u.hash) return false;
        return u.protocol === 'https:' || (u.protocol === 'http:' && (u.hostname === 'localhost' || u.hostname === '127.0.0.1'));
      } catch (e) { return false; }
    };
    var params = new URLSearchParams(location.search);
    var ss = null;
    try { ss = window.sessionStorage; } catch (e) { ss = null; }
    if (params.has('api')) {
      var v = String(params.get('api') || '').trim().replace(/\/+$/, '');
      if (ss) { try { if (v && ok(v)) ss.setItem(KEY, v); else ss.removeItem(KEY); } catch (e) {} }
      if (v && ok(v)) window.ARCADE_API = v;
    } else if (ss) {
      var kept = ss.getItem(KEY);
      if (kept && ok(kept)) window.ARCADE_API = kept.replace(/\/+$/, '');
    }
    // Dev only: a fake server for tests (dev/fake-api.js is not in the deploy folder).
    if (params.get('fakeapi') === '1') document.write('<script src="dev/fake-api.js"><\/script>');
  } catch (e) { /* never break the page */ }
})();
