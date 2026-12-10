// Runs in <head> before the page paints, so the chosen theme never flashes.
(function () {
  var t = null;
  try { t = localStorage.getItem('vp-theme'); } catch { /* storage blocked */ }
  if (t !== 'light' && t !== 'dark') t = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', t);
  document.documentElement.classList.add('js');
})();
