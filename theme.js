document.documentElement.setAttribute('data-theme', 'dark');
const btn = document.createElement('button');
btn.className = 'theme-toggle';
btn.textContent = '☀️ 淺色模式';
document.body.appendChild(btn);
btn.onclick = () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.documentElement.removeAttribute('data-theme');
    btn.textContent = '🌙 深色模式';
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    btn.textContent = '☀️ 淺色模式';
  }
};
