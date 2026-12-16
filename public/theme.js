// Runs before paint; no network requests or personal data storage.
(function () {
  var theme = 'dark';
  try {
    if (localStorage.getItem('portfolio-theme') === 'light') theme = 'light';
  } catch (_) {}
  document.documentElement.dataset.theme = theme;
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#f7f9fc' : '#0c1017');
})();
