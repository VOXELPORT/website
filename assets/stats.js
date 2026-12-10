// /stats: live numbers built only from data that is already public. The relays' status and server list, GitHub's download counts
// and the uptime monitor. The app itself sends no telemetry, so there are no install counts, users or countries here.
(function () {
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var box = $('#stats');
  if (!box) return;
  var relays = JSON.parse($('#stats-relays').textContent);
  var nf = new Intl.NumberFormat();
  var set = function (k, v) { var el = $('[data-k="' + k + '"]'); if (el) el.textContent = v; };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Count a number up or down to its new value and flash it, so a change is visible the moment it arrives.
  function tween(el, to, fmt) {
    if (!el) return;
    fmt = fmt || nf.format;
    var from = el._v;
    el._v = to;
    if (from === undefined || from === to || reduce) { el.textContent = fmt(to); return; }
    el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
    var t0 = performance.now(), dur = 700;
    cancelAnimationFrame(el._raf);
    (function step(now) {
      var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(p < 1 ? from + (to - from) * e : to);
      if (p < 1) el._raf = requestAnimationFrame(step);
    })(t0);
  }
  var num = function (k, v, fmt) { tween($('[data-k="' + k + '"]'), v, fmt); };
  var whole = function (n) { return nf.format(Math.round(n)); };
  var bytes = function (b) {
    var u = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']; var i = 0;
    while (b >= 1024 && i < u.length - 1) { b /= 1024; i += 1; }
    return (b >= 100 || i === 0 ? Math.round(b) : b.toFixed(1)) + ' ' + u[i];
  };

  function bars(target, counts, total) {
    var el = document.getElementById(target);
    if (!el) return;
    el.innerHTML = '';
    var rows = Object.keys(counts).map(function (k) { return [k, counts[k]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 8);
    if (!rows.length) { var p = document.createElement('p'); p.className = 'muted'; p.textContent = 'Nothing to show yet.'; el.appendChild(p); return; }
    var max = rows[0][1] || 1;
    rows.forEach(function (r) {
      var row = document.createElement('div'); row.className = 'hbar';
      var l = document.createElement('span'); l.textContent = r[0];
      var t = document.createElement('div'); t.className = 'hbar-track';
      var f = document.createElement('i'); f.style.width = Math.max(2, (r[1] / max) * 100) + '%'; t.appendChild(f);
      var n = document.createElement('b'); n.textContent = nf.format(r[1]) + (total ? ' · ' + Math.round((r[1] / total) * 100) + '%' : '');
      row.appendChild(l); row.appendChild(t); row.appendChild(n);
      el.appendChild(row);
    });
  }

  function live() {
    return Promise.all(relays.map(function (rl) {
      var get = function (p) { return fetch(rl.base + p, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); };
      return Promise.all([get('/api/status'), get('/api/servers')]).then(function (x) { return { rl: rl, s: x[0], list: (x[1] && x[1].servers) || [] }; });
    })).then(function (all) {
      var servers = 0, players = 0, conns = 0, data = 0, up = 0;
      var versions = {}, modes = {}, listed = 0, bedrock = 0;
      all.forEach(function (r) {
        var card = document.getElementById('region-' + r.rl.id);
        var ok = r.s && r.s.online !== false;
        if (ok) {
          up += 1; servers += r.s.tunnels || 0; players += r.s.players || 0;
          if (r.s.totals) { conns += r.s.totals.total_conns || 0; data += (r.s.totals.bytes_in || 0) + (r.s.totals.bytes_out || 0); }
        }
        if (card) {
          $('.dot', card).className = 'dot ' + (ok ? 'ok' : 'bad');
          ['servers', 'players'].forEach(function (f) {
            var el = $('[data-r="' + f + '"]', card);
            if (ok) tween(el, (f === 'servers' ? r.s.tunnels : r.s.players) || 0, whole);
            else { el._v = undefined; el.textContent = '—'; }
          });
          $('[data-r="state"]', card).textContent = ok ? 'Online' : 'Not answering';
        }
        r.list.forEach(function (s) {
          listed += 1; if (s.bedrock) bedrock += 1;
          var v = s.version || 'Unknown'; versions[v] = (versions[v] || 0) + 1;
          var m = s.mode || 'Unknown'; modes[m] = (modes[m] || 0) + 1;
        });
      });
      num('servers', servers, whole);
      num('players', players, whole);
      set('relays', up + ' / ' + relays.length);
      num('conns', conns, whole);
      num('data', data, bytes);
      set('listed', nf.format(listed));
      set('bedrock', listed ? Math.round((bedrock / listed) * 100) + '%' : '—');
      bars('versions', versions, listed);
      bars('modes', modes, listed);
      lastLive = Date.now();
      ago();
    });
  }

  // "Live · updated 3s ago", ticking every second, so it is plain the numbers are current.
  var lastLive = 0;
  function ago() {
    if (!lastLive) return;
    var s = Math.round((Date.now() - lastLive) / 1000);
    set('updated', s < 2 ? 'Live · updated just now' : 'Live · updated ' + s + 's ago');
  }

  function downloads() {
    return fetch('https://api.github.com/repos/VOXELPORT/VoxelPort-App/releases?per_page=100', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (rels) {
        var platform = { Windows: 0, macOS: 0 }, byVersion = {}, total = 0;
        rels.forEach(function (rel) {
          var v = (rel.tag_name || '').replace(/^v/, '');
          var major = /^2\./.test(v) ? v.replace(/-.*/, '') + (rel.prerelease ? ' beta' : '') : '1.x (old app)';
          rel.assets.forEach(function (a) {
            var n = a.name.toLowerCase();
            var plat = /\.dmg$/.test(n) ? 'macOS' : /setup.*\.exe$|\.exe$|\.msi$/.test(n) ? 'Windows' : null;
            if (!plat) return;
            platform[plat] += a.download_count; total += a.download_count;
            byVersion[major] = (byVersion[major] || 0) + a.download_count;
          });
        });
        num('downloads', total, whole);
        num('dl-win', platform.Windows, whole);
        num('dl-mac', platform.macOS, whole);
        bars('dl-versions', byVersion, total);
      })
      .catch(function () { set('downloads', '—'); var el = document.getElementById('dl-versions'); if (el) el.innerHTML = '<p class="muted">GitHub did not answer. Try again in a minute.</p>'; });
  }

  function uptime() {
    return fetch('/dl/uptime.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : Promise.reject(); }).then(function (u) {
      var relaysOnly = u.targets.filter(function (t) { return t.group === 'Relays'; });
      var avg = relaysOnly.reduce(function (a, t) { return a + (t.pct30 || 0); }, 0) / (relaysOnly.length || 1);
      set('uptime', avg.toFixed(2) + '%');
    }).catch(function () { set('uptime', '—'); });
  }

  // Relays every 5 s (their /api/status is cheap and uncached), uptime every minute, GitHub every 5 minutes
  // (unauthenticated, GitHub allows 60 calls an hour per visitor). A hidden tab pauses, and catches up the moment it is shown.
  var every = { live: 5000, uptime: 60000, downloads: 300000 };
  var run = { live: live, uptime: uptime, downloads: downloads };
  var last = {}, busy = {};
  function tick(force) {
    if (document.hidden) return;
    Object.keys(every).forEach(function (k) {
      if (busy[k] || (!force && last[k] && Date.now() - last[k] < every[k])) return;
      busy[k] = true; last[k] = Date.now();
      Promise.resolve(run[k]()).then(function () { busy[k] = false; }, function () { busy[k] = false; });
    });
  }
  tick(true);
  setInterval(function () { tick(false); ago(); }, 1000);
  document.addEventListener('visibilitychange', function () { tick(false); ago(); });
})();
