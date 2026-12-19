// Small things every page uses: menu, theme, copy buttons, the visitor's OS, the table of contents and guide search.
(function () {
  var root = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  var sceneToggle = $('.scene-toggle');
  if (sceneToggle) {
    var movie = $('video', sceneToggle.parentElement);
    var motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    function syncScene() {
      sceneToggle.textContent = movie.paused ? '▶' : 'Ⅱ';
      sceneToggle.setAttribute('aria-label', movie.paused ? 'Play landscape animation' : 'Pause landscape animation');
    }
    function playScene() {
      if (!movie.hasAttribute('src')) movie.src = movie.dataset.src;
      movie.play().catch(syncScene);
    }
    function applyMotionPreference() {
      if (motionPreference.matches) movie.pause();
      else playScene();
    }
    sceneToggle.addEventListener('click', function () {
      if (movie.paused) playScene();
      else movie.pause();
    });
    movie.addEventListener('playing', function () {
      movie.classList.add('ready');
      syncScene();
    });
    movie.addEventListener('pause', syncScene);
    movie.addEventListener('error', function () {
      movie.classList.remove('ready');
      sceneToggle.hidden = true;
    });
    if (movie.canPlayType('video/mp4')) {
      sceneToggle.hidden = false;
      motionPreference.addEventListener('change', applyMotionPreference);
      applyMotionPreference();
    }
  }

  // Keep the full-size screenshots accessible without JavaScript.
  var shot = $('[data-full-shot]');
  if (shot) {
    var choices = $$('.shot-picker a');
    var art = shot.closest('.hero-art');
    var frame = $('figure', art);
    var caption = $('figcaption', frame);
    var toggle = $('.shot-toggle', art);
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    var index = 0, timer, paused = reduced.matches, hovered = false, visible = false;
    var images = choices.map(function (choice, i) {
      var image = i ? new Image() : $('img', shot);
      if (i) {
        image.src = choice.href;
        image.alt = choice.dataset.alt;
        image.setAttribute('aria-hidden', 'true');
        shot.appendChild(image);
      }
      return image;
    });

    function showShot(next) {
      if (next === index) return;
      choices[index].removeAttribute('aria-current');
      images[index].setAttribute('aria-hidden', 'true');
      index = next;
      var choice = choices[index];
      choice.setAttribute('aria-current', 'true');
      images[index].removeAttribute('aria-hidden');
      shot.href = choice.href;
      caption.textContent = choice.dataset.caption;
      if (!reduced.matches && frame.animate) {
        frame.animate([
          { transform: 'rotate(2.2deg)' },
          { transform: 'rotate(-1deg) translateY(-5px)', offset: 0.4 },
          { transform: 'rotate(2.2deg)' }
        ], { duration: 720, easing: 'ease-in-out' });
        caption.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 450 });
      }
    }

    function scheduleShots() {
      clearTimeout(timer);
      toggle.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
      toggle.title = toggle.getAttribute('aria-label');
      toggle.textContent = paused ? '▶' : 'Ⅱ';
      caption.setAttribute('aria-live', paused ? 'polite' : 'off');
      if (paused || !visible || document.hidden || hovered || art.contains(document.activeElement) && document.activeElement !== toggle) return;
      timer = setTimeout(function () {
        var next = (index + 1) % choices.length;
        if (images[next].naturalWidth) showShot(next);
        scheduleShots();
      }, 5000);
    }

    choices.forEach(function (choice, i) {
      choice.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        paused = true;
        showShot(i);
        scheduleShots();
      });
    });
    toggle.hidden = false;
    toggle.addEventListener('click', function () { paused = !paused; scheduleShots(); });
    art.addEventListener('pointerenter', function (e) { hovered = e.pointerType === 'mouse'; scheduleShots(); });
    art.addEventListener('pointerleave', function () { hovered = false; scheduleShots(); });
    art.addEventListener('focusin', scheduleShots);
    art.addEventListener('focusout', function () { setTimeout(scheduleShots, 0); });
    document.addEventListener('visibilitychange', scheduleShots);
    reduced.addEventListener('change', function () { paused = reduced.matches; scheduleShots(); });
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      scheduleShots();
    }, { threshold: 0.25 }).observe(frame);
    scheduleShots();
  }

  // Menu (phones and tablets)
  var menuBtn = $('[data-menu-toggle]');
  var menu = $('#menu');
  if (menuBtn && menu) {
    var setMenu = function (open) {
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.hidden = !open;
      document.body.style.overflow = open ? 'hidden' : '';
    };
    menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 900 && !menu.hidden) setMenu(false); });
  }

  // Theme
  $$('[data-theme-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('vp-theme', next); } catch { /* storage blocked */ }
      var meta = $$('meta[name="theme-color"]');
      meta.forEach(function (m) { m.setAttribute('content', next === 'dark' ? '#15130f' : '#f3eee2'); m.removeAttribute('media'); });
    });
  });

  // Copy buttons: <button data-copy="text">
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-copy]');
    if (!b) return;
    var text = b.getAttribute('data-copy');
    var done = function () {
      var old = b.textContent;
      b.classList.add('done');
      b.textContent = 'Copied';
      setTimeout(function () { b.classList.remove('done'); b.textContent = old; }, 1600);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    else { fallback(text); done(); }
  });
  function fallback(text) {
    var t = document.createElement('textarea');
    t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); } catch { /* nothing more to try */ }
    document.body.removeChild(t);
  }

  // Which device is this? Phones and tablets cannot host, so they get told that instead of a download.
  var ua = navigator.userAgent || '';
  var os = 'other';
  if (/iPhone|iPod/.test(ua)) os = 'ios';
  else if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) os = 'ios';
  else if (/Android/.test(ua)) os = 'android';
  else if (/Windows/.test(ua)) os = 'windows';
  else if (/Macintosh|Mac OS X/.test(ua)) os = 'macos';
  else if (/Linux|CrOS/.test(ua)) os = 'linux';
  root.setAttribute('data-os', os);
  var labels = { windows: 'Download for Windows', linux: 'Get VoxelPort for Linux' };
  $$('[data-os-main]').forEach(function (a) {
    var href = a.getAttribute('data-' + os);
    if (href && labels[os]) {
      a.href = href;
      var l = $('.btn-label', a); if (l) l.textContent = labels[os];
      var s = $('small', a); if (s && a.getAttribute('data-' + os + '-note')) s.textContent = a.getAttribute('data-' + os + '-note');
    }
  });
  $$('[data-os-card]').forEach(function (c) { if (c.getAttribute('data-os-card') === os) c.setAttribute('data-recommended', ''); });

  // Table of contents: mark the section being read
  var toc = $$('.doc-toc a');
  if (toc.length && 'IntersectionObserver' in window) {
    var map = {};
    toc.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { toc.forEach(function (a) { a.classList.remove('on'); }); var a = map[en.target.id]; if (a) a.classList.add('on'); }
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    Object.keys(map).forEach(function (id) { var h = document.getElementById(id); if (h) io.observe(h); });
  }

  // Guide search on /guides
  var q = $('#guide-search');
  if (q) {
    var cards = $$('[data-guide]');
    var cats = $$('.cat');
    var empty = $('.empty-search');
    var run = function () {
      var words = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      var shown = 0;
      cards.forEach(function (c) {
        var hay = c.getAttribute('data-guide');
        var ok = words.every(function (w) { return hay.indexOf(w) !== -1; });
        c.hidden = !ok; if (ok) shown += 1;
      });
      cats.forEach(function (cat) { cat.hidden = !$$('[data-guide]', cat).some(function (c) { return !c.hidden; }); });
      if (empty) empty.style.display = shown ? 'none' : 'block';
    };
    q.addEventListener('input', run);
    var param = new URLSearchParams(location.search).get('q');
    if (param) { q.value = param; run(); }
  }

  // Gentle reveal on scroll
  var rev = $$('.reveal');
  if (rev.length && 'IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rev.forEach(function (el) { ro.observe(el); });
  } else rev.forEach(function (el) { el.classList.add('in'); });

  // Live numbers on the home page
  var live = $('[data-live]');
  if (live && window.fetch) {
    var bases = ['https://relay.voxelport.in', 'https://eu.voxelport.in', 'https://la.voxelport.in'];
    Promise.all(bases.map(function (b) {
      return fetch(b + '/api/status', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    })).then(function (all) {
      var up = 0, players = 0, tunnels = 0;
      all.forEach(function (s) { if (s && s.online !== false) { up += 1; players += s.players || 0; tunnels += s.tunnels || 0; } });
      var set = function (k, v) { var el = $('[data-live-' + k + ']', live); if (el) el.textContent = v; };
      set('relays', up + ' / ' + bases.length);
      set('servers', String(tunnels));
      set('players', String(players));
    });
  }
})();
