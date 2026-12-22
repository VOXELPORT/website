// Christmas decorations from 10 December to 6 January, by the visitor's own date: the logo gets a Santa hat, snow falls and there is
// a greeting. They switch themselves off, so nothing has to be removed afterwards. "Stop the snow" is remembered.
(function () {
  var today = new Date();
  var month = today.getMonth();
  var day = today.getDate();
  if (!((month === 11 && day >= 10) || (month === 0 && day <= 6))) return;
  document.documentElement.classList.add('xmas');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var stopped = false;
  try { stopped = localStorage.getItem('vp-snow') === 'off'; } catch { /* storage blocked */ }

  document.addEventListener('DOMContentLoaded', function () {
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

    var hello = document.createElement('p');
    hello.className = 'xmas-hello';
    hello.textContent = '❄ Merry Christmas and a happy new year from VoxelPort ❄';
    var header = document.querySelector('header.top');
    if (header) header.parentNode.insertBefore(hello, header);

    if (still || stopped) return;
    var sky = document.createElement('div');
    sky.className = 'snow';
    sky.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 36; i++) {
      var flake = document.createElement('i');
      flake.style.left = Math.random() * 100 + 'vw';
      flake.style.width = flake.style.height = (Math.random() < 0.3 ? 6 : 4) + 'px';
      flake.style.animationDuration = 7 + Math.random() * 9 + 's';
      flake.style.animationDelay = -Math.random() * 16 + 's';
      sky.appendChild(flake);
    }
    document.body.appendChild(sky);
    var stop = document.createElement('button');
    stop.type = 'button';
    stop.className = 'snow-stop';
    stop.textContent = 'Stop the snow';
    stop.addEventListener('click', function () {
      sky.remove();
      stop.remove();
      try { localStorage.setItem('vp-snow', 'off'); } catch { /* storage blocked */ }
    });
    document.body.appendChild(stop);
  });
})();
