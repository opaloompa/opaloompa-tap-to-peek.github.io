const root = document.documentElement;
const toggle = document.getElementById('themeToggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const stored = localStorage.getItem('portfolio-theme');
if (stored === 'dark' || stored === 'light') root.dataset.theme = stored;
function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  toggle.setAttribute('aria-pressed', String(dark));
  themeMeta.content = dark ? '#141210' : '#f1ede6';
}
syncTheme();
toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('portfolio-theme', root.dataset.theme);
  syncTheme();
});
document.getElementById('year').textContent = new Date().getFullYear();
