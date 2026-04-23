const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const themeButton = document.querySelector('.theme-toggle');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}

if (themeButton) {
  themeButton.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    themeButton.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  });
}
