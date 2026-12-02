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
      const label = button.querySelector('b');
      if (label) {
        label.textContent = 'COPIATO';
        window.setTimeout(() => { label.textContent = 'COPIA'; }, 1800);
      }
    } catch {
      const toast = document.querySelector('.toast');
      if (toast) {
        toast.textContent = `Indirizzo server: ${text}`;
        toast.classList.add('is-visible');
        window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
      }
    }
  });
});

// Cartoon refresh and a small original DorayakiMC mascot easter egg.
// The mascot appears at a random safe edge position every 10 minutes.
if (!document.body.classList.contains('staff-body')) {
  const cartoonStyles = document.createElement('link');
  cartoonStyles.rel = 'stylesheet';
  cartoonStyles.href = new URL('cartoon.css', document.currentScript?.src || location.href).href;
  document.head.appendChild(cartoonStyles);

  const mascot = document.createElement('div');
  mascot.className = 'dory-mascot';
  mascot.setAttribute('role', 'img');
  mascot.setAttribute('aria-label', 'La mascotte DorayakiMC è passata a salutarti!');
  mascot.innerHTML = '<span class="mascot-shadow"></span><span class="mascot-ear ear-left"></span><span class="mascot-ear ear-right"></span><span class="mascot-antenna"></span><span class="mascot-body"><span class="mascot-face"><i class="mascot-eye eye-left"></i><i class="mascot-eye eye-right"></i><i class="mascot-cheek cheek-left"></i><i class="mascot-cheek cheek-right"></i><i class="mascot-smile"></i></span><span class="mascot-badge">✦</span></span><span class="mascot-wave">CIAO!</span>';
  document.body.appendChild(mascot);

  const spots = [
    { top: '18%', left: '3%' }, { top: '26%', right: '3%' },
    { bottom: '14%', left: '4%' }, { bottom: '12%', right: '4%' },
    { top: '48%', left: '2%' }, { top: '54%', right: '2%' }
  ];
  const showMascot = () => {
    const spot = spots[Math.floor(Math.random() * spots.length)];
    mascot.style.top = spot.top || 'auto';
    mascot.style.right = spot.right || 'auto';
    mascot.style.bottom = spot.bottom || 'auto';
    mascot.style.left = spot.left || 'auto';
    mascot.classList.add('mascot-visible');
    window.setTimeout(() => mascot.classList.remove('mascot-visible'), 6500);
  };
  window.setInterval(showMascot, 10 * 60 * 1000);
}
