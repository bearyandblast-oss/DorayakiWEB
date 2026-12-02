const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menu && nav) {
  menu.addEventListener('click', () => {
    const expanded = nav.classList.toggle('is-open');
    menu.setAttribute('aria-expanded', String(expanded));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('is-open')));
}

document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const text = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      button.querySelector('b').textContent = 'COPIATO';
      window.setTimeout(() => { button.querySelector('b').textContent = 'COPIA'; }, 1800);
    } catch {
      const toast = document.querySelector('.toast');
      if (toast) { toast.textContent = `Indirizzo server: ${text}`; toast.classList.add('is-visible'); window.setTimeout(() => toast.classList.remove('is-visible'), 2600); }
    }
  });
});
