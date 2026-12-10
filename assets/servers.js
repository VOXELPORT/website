// The public server list: servers whose owners turned on "Show on voxelport.in/servers", read live from each relay.
(function () {
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var list = $('#srv-list');
  if (!list) return;
  var relays = JSON.parse($('#srv-relays').textContent);
  var q = $('#srv-q'), region = $('#srv-region'), count = $('#srv-count');
  var all = [];

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function card(s) {
    var c = el('article', 'card srv');
    var top = el('div', 'srv-tags');
    top.appendChild(el('span', 'pill', s.region));
    if (s.version) top.appendChild(el('span', 'pill', s.version));
    if (s.mode) top.appendChild(el('span', 'pill', s.mode));
    if (s.bedrock) top.appendChild(el('span', 'pill', 'Java + Bedrock'));
    if (s.supporter) top.appendChild(el('span', 'pill', '♥ Supporter'));
    c.appendChild(top);
    c.appendChild(el('h3', null, s.title || 'Minecraft server'));
    if (s.description) c.appendChild(el('p', null, s.description));
    var max = s.max_players || 0, n = s.players || 0;
    var m = el('div', 'meter'); var fill = el('i'); fill.style.width = (max ? Math.min(100, (n / max) * 100) : 0) + '%'; m.appendChild(fill);
    c.appendChild(el('p', 'mono', n + (max ? ' / ' + max : '') + ' players online' + (s.uptime_minutes ? ' · up ' + up(s.uptime_minutes) : '')));
    c.appendChild(m);
    if (s.address) {
      var a = el('div', 'srv-addr');
      a.appendChild(el('code', null, s.address));
      var b = el('button', null, 'Copy'); b.type = 'button'; b.setAttribute('data-copy', s.address); b.setAttribute('aria-label', 'Copy address ' + s.address);
      a.appendChild(b);
      c.appendChild(a);
    }
    if (s.bedrock && s.bedrock_host) c.appendChild(el('p', 'mono', 'Bedrock: ' + s.bedrock_host + ' port ' + (s.bedrock_port || '')));
    return c;
  }
  function up(min) { return min < 60 ? min + ' min' : min < 1440 ? Math.floor(min / 60) + ' h' : Math.floor(min / 1440) + ' d'; }

  function render() {
    var words = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    var r = region.value;
    var shown = all.filter(function (s) {
      if (r && s.regionId !== r) return false;
      var hay = [s.title, s.description, s.version, s.mode, s.region].join(' ').toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    });
    list.innerHTML = '';
    if (!all.length) { list.appendChild($('#srv-empty').content.cloneNode(true)); count.textContent = 'No servers listed right now'; return; }
    if (!shown.length) { list.appendChild(el('p', 'muted', 'No server matches that search.')); }
    shown.forEach(function (s) { list.appendChild(card(s)); });
    count.textContent = shown.length + (shown.length === 1 ? ' server' : ' servers') + ' · ' + shown.reduce(function (a, s) { return a + (s.players || 0); }, 0) + ' players';
  }

  Promise.all(relays.map(function (rl) {
    return fetch(rl.base + '/api/servers', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : { servers: [] }; })
      .then(function (j) { return (j.servers || []).map(function (s) { s.region = rl.label; s.regionId = rl.id; return s; }); })
      .catch(function () { return []; });
  })).then(function (parts) {
    all = [].concat.apply([], parts).sort(function (a, b) { return (b.players || 0) - (a.players || 0) || (b.supporter ? 1 : 0) - (a.supporter ? 1 : 0); });
    render();
  });
  q.addEventListener('input', render);
  region.addEventListener('change', render);
})();
