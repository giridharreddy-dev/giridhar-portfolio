// Runs before paint; no network requests or personal data storage.
try {
  var savedTheme = localStorage.getItem('portfolio-theme');
  document.documentElement.dataset.theme = savedTheme === 'light' ? 'light' : 'dark';
} catch (_) {
  document.documentElement.dataset.theme = 'dark';
}
