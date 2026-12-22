// Christmas on voxelport.in from 10 December to 6 January, by the visitor's own date, so nothing has to be removed later.
// Every page: the logo gets a Santa hat, a string of lights hangs under the header and a little snow falls (with a stop button).
// The home page: its whole top becomes a drawn Christmas night (xmas-scene.js) whose windows light up one by one, one for each
// server that is online on VoxelPort right now.
(function () {
  var today = new Date();
  var month = today.getMonth();
  var day = today.getDate();
  if (!((month === 11 && day >= 10) || (month === 0 && day <= 6))) return;
  document.documentElement.classList.add('xmas');
  var sceneSrc = document.currentScript && document.currentScript.getAttribute('data-scene');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var stopped = false;
  try { stopped = localStorage.getItem('vp-snow') === 'off'; } catch { /* storage blocked */ }
  var RELAYS = ['https://relay.voxelport.in', 'https://eu.voxelport.in', 'https://la.voxelport.in'];

  function make(tag, className, text) {
    var el = document.createElement(tag);
    el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  function hats() {
    document.querySelectorAll('.brand svg.px, .sticker-px svg.px').forEach(function (logo) {
      var size = Math.round(Number(logo.getAttribute('width')) * 1.3); // the hat takes a little room around the logo
      var img = new Image(size, size);
      img.src = '/xmas/logo.svg';
      img.alt = '';
      img.className = 'px';
      logo.replaceWith(img);
    });
    document.querySelectorAll('link[rel="icon"]').forEach(function (link) { link.remove(); });
    var icon = document.createElement('link');
    icon.rel = 'icon';
    icon.type = 'image/svg+xml';
    icon.href = '/xmas/logo.svg';
    document.head.appendChild(icon);
  }

  function lights() {
    var header = document.querySelector('header.top');
    if (!header) return;
    var string = make('div', 'xmas-lights');
    string.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 90; i++) string.appendChild(document.createElement('i'));
    header.appendChild(string);
  }

  function snow() {
    if (still || stopped) return;
    var sky = make('div', 'snow');
    sky.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 16; i++) {
      var flake = document.createElement('i');
      flake.style.left = Math.random() * 100 + 'vw';
      flake.style.width = flake.style.height = (Math.random() < 0.3 ? 6 : 4) + 'px';
      flake.style.animationDuration = 8 + Math.random() * 9 + 's';
      flake.style.animationDelay = -Math.random() * 17 + 's';
      sky.appendChild(flake);
    }
    document.body.appendChild(sky);
    var stop = make('button', 'snow-stop', 'Stop the snow');
    stop.type = 'button';
    stop.addEventListener('click', function () {
      sky.remove();
      stop.remove();
      try { localStorage.setItem('vp-snow', 'off'); } catch { /* storage blocked */ }
    });
    document.body.appendChild(stop);
  }

  // How many servers are online on all relays, or null when none of them answered.
  function countServers() {
    var limit = window.AbortSignal && AbortSignal.timeout ? AbortSignal.timeout(4000) : undefined;
    return Promise.all(RELAYS.map(function (base) {
      return fetch(base + '/api/status', { cache: 'no-store', signal: limit })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { return j && j.online ? Number(j.tunnels) || 0 : null; })
        .catch(function () { return null; });
    })).then(function (counts) {
      var known = counts.filter(function (c) { return c !== null; });
      return known.length ? known.reduce(function (sum, c) { return sum + c; }, 0) : null;
    });
  }

  function night() {
    var hero = document.querySelector('.hero');
    if (!hero || !sceneSrc) return;
    var canvas = make('canvas', 'xmas-scene');
    canvas.setAttribute('aria-hidden', 'true');
    var caption = make('p', 'xmas-caption', 'Merry Christmas! Tap the tree.');
    var script = document.createElement('script');
    script.src = sceneSrc;
    script.onload = function () {
      hero.classList.add('hero-night');
      hero.insertBefore(canvas, hero.firstChild);
      hero.appendChild(caption);
      var scene = window.VPXmasScene(canvas, { lit: 0, rows: 210 });
      countServers().then(function (n) {
        scene.setLit(n === null ? Infinity : n);
        if (!n) return;
        var said = n + (n === 1 ? ' server is' : ' servers are') + ' online on VoxelPort right now';
        caption.textContent = 'Merry Christmas! ' + said + (n <= scene.slots ? ', one light each.' : '.') + ' Tap the tree.';
      });
    };
    document.head.appendChild(script);
  }

  document.addEventListener('DOMContentLoaded', function () {
    hats();
    lights();
    night();
    snow();
  });
})();
