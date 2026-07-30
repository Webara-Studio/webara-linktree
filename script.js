const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
const icon = document.querySelector('.theme-icon');
const label = document.querySelector('.theme-label');
const savedTheme = localStorage.getItem('webara-link-theme');

function setTheme(theme) {
  const light = theme === 'light';
  root.classList.toggle('light', light);
  icon.textContent = light ? '☾' : '☼';
  label.textContent = light ? 'Dark mode' : 'Light mode';
  toggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  localStorage.setItem('webara-link-theme', theme);
}

setTheme(savedTheme || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
toggle.addEventListener('click', () => setTheme(root.classList.contains('light') ? 'dark' : 'light'));
document.querySelector('#year').textContent = new Date().getFullYear();
