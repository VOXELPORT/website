// The status page: live checks from this browser, plus the uptime history the monitor writes to /dl/uptime.json.
(function () {
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var grid = $('#svc-grid');
  if (!grid) return;
  var services = JSON.parse($('#svc-data').textContent);
  var banner = $('#status-banner');
  var refresh = $('#status-refresh');
  var LABEL = { ok: 'Operational', warn: 'Slow', bad: 'Down', wait: 'Checking' };

  function timed(url, opts) {
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 9000);
    var t0 = performance.now();
    return fetch(url, Object.assign({ cache: 'no-store', signal: ctrl && ctrl.signal }, opts || {}))
      .then(function (r) { clearTimeout(timer); return { r: r, ms: Math.round(performance.now() - t0) }; },
        function (e) { clearTimeout(timer); throw e; });
  }

  function paint(card, state, msg, ms) {
    var st = $('.svc-state', card);
    st.setAttribute('data-s', state);
    st.lastChild.textContent = LABEL[state];
    $('.dot', st).className = 'dot ' + (state === 'wait' ? '' : state);
    $('.msg', card).textContent = msg;
    $('[data-ms]', card).textContent = ms != null ? ms + ' ms' : '—';
    card.setAttribute('data-state', state);
  }

  function check(svc, card) {
    paint(card, 'wait', 'Checking…', null);
    if (svc.kind === 'relay') {
      return timed(svc.url).then(function (x) {
        if (!x.r.ok) throw new Error('HTTP ' + x.r.status);
        return x.r.json().then(function (j) {
          var ok = j.online !== false;
          var msg = ok ? (j.tunnels || 0) + ' servers public · ' + (j.players || 0) + ' players online' : 'The relay says it is offline';
          paint(card, ok ? (x.ms > 2500 ? 'warn' : 'ok') : 'bad', msg, x.ms);
        });
      }).catch(function () { paint(card, 'bad', 'No answer from this browser', null); });
    }
    if (svc.kind === 'json') {
      return timed(svc.url).then(function (x) {
        if (!x.r.ok) throw new Error('HTTP ' + x.r.status);
        return x.r.json().then(function (j) {
          var msg = svc.show === 'release' && j.tag_name ? 'Latest release ' + j.tag_name : 'Answering normally';
          paint(card, x.ms > 2500 ? 'warn' : 'ok', msg, x.ms);
        });
      }).catch(function () { paint(card, 'bad', 'No answer from this browser', null); });
    }
    // Reachability only: the answer itself is not readable from here (no CORS), but a reply proves the service is up.
    return timed(svc.url, { mode: 'no-cors' }).then(function (x) {
      paint(card, x.ms > 2500 ? 'warn' : 'ok', 'Reachable', x.ms);
    }).catch(function () { paint(card, 'bad', 'No answer from this browser', null); });
  }

  function overall() {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.svc'));
    var bad = cards.filter(function (c) { return c.getAttribute('data-state') === 'bad'; }).length;
    var warn = cards.filter(function (c) { return c.getAttribute('data-state') === 'warn'; }).length;
    var relaysDown = cards.filter(function (c) { return c.getAttribute('data-kind') === 'relay' && c.getAttribute('data-state') === 'bad'; }).length;
    var state = bad ? 'bad' : warn ? 'warn' : 'ok';
    var text = !bad && !warn ? 'All systems operational'
      : bad === cards.length ? 'This browser cannot reach VoxelPort'
        : relaysDown ? relaysDown + (relaysDown === 1 ? ' relay is' : ' relays are') + ' not answering'
          : bad ? bad + (bad === 1 ? ' service is' : ' services are') + ' not answering' : 'Some services are slow';
    banner.setAttribute('data-state', state);
    $('.dot', banner).className = 'dot ' + state;
    $('[data-banner-text]', banner).textContent = text;
    $('[data-checked]', banner).textContent = 'Checked from your browser at ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  function runAll() {
    refresh.disabled = true;
    var jobs = services.map(function (svc) { return check(svc, document.getElementById('svc-' + svc.id)); });
    Promise.all(jobs).then(function () { overall(); refresh.disabled = false; });
  }

  refresh.addEventListener('click', runAll);
  runAll();
  setInterval(function () { if (!document.hidden) runAll(); }, 60000);

  // History
  var hist = $('#uptime');
  fetch('/dl/uptime.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : Promise.reject(); }).then(function (u) {
    var today = new Date(u.updated || Date.now());
    var frag = document.createDocumentFragment();
    u.targets.forEach(function (t) {
      var row = document.createElement('div');
      row.className = 'uptime-row';
      var head = document.createElement('header');
      var h = document.createElement('h3');
      h.textContent = t.label + (t.note ? ' · ' + t.note : '');
      var p = document.createElement('span');
      p.className = 'pct';
      p.textContent = fmt(t.pct30) + ' last 30 days · ' + fmt(t.pct90) + ' last 90';
      head.appendChild(h); head.appendChild(p);
      var bars = document.createElement('div');
      bars.className = 'bars';
      bars.setAttribute('role', 'img');
      var byDay = {};
      (t.days || []).forEach(function (d) { byDay[d.d] = d; });
      var good = 0, known = 0;
      for (var i = 89; i >= 0; i -= 1) {
        var day = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - i));
        var key = day.toISOString().slice(0, 10);
        var d = byDay[key];
        var bar = document.createElement('i');
        if (d && d.t) {
          var r = d.u / d.t; known += 1; if (r >= 0.999) good += 1;
          bar.className = r >= 0.999 ? 'ok' : r >= 0.95 ? 'warn' : 'bad';
          bar.title = key + ': ' + (r * 100).toFixed(2) + '% up';
        } else bar.title = key + ': no data';
        bars.appendChild(bar);
      }
      bars.setAttribute('aria-label', t.label + ': ' + good + ' of ' + known + ' measured days fully up');
      var legend = document.createElement('div');
      legend.className = 'bars-legend';
      legend.innerHTML = '<span>90 days ago</span><span>today</span>';
      row.appendChild(head); row.appendChild(bars); row.appendChild(legend);
      frag.appendChild(row);
    });
    hist.innerHTML = '';
    hist.appendChild(frag);
    var since = $('#uptime-since');
    if (since && u.since) since.textContent = 'Measured every minute since ' + new Date(u.since).toLocaleDateString([], { day: 'numeric', month: 'long', year: 'numeric' }) + '. Last update ' + new Date(u.updated).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + '.';
  }).catch(function () {
    hist.innerHTML = '<p class="uptime-row muted">The uptime history could not be loaded right now.</p>';
  });
  function fmt(n) { return n == null ? '—' : (n >= 99.995 ? '100' : n.toFixed(2)) + '%'; }
})();
