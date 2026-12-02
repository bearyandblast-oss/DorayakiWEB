// Candidature is a first-class page link on every public page.
const nav = document.querySelector('.nav');
if (nav && !nav.querySelector('a[href="applications.html"]')) {
  const link = document.createElement('a');
  link.href = 'applications.html';
  link.textContent = 'Candidature';
  if (location.pathname.endsWith('/applications.html')) link.classList.add('active');
  nav.appendChild(link);
}

const menuButton = document.querySelector('.menu-toggle');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const expanded = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(expanded));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      const label = button.querySelector('b');
      if (label) {
        const original = label.textContent;
        label.textContent = 'COPIATO!';
        window.setTimeout(() => { label.textContent = original; }, 1800);
      }
    } catch {
      const toast = document.querySelector('.toast');
      if (toast) {
        toast.textContent = `Indirizzo server: ${button.dataset.copy}`;
        toast.classList.add('visible');
        window.setTimeout(() => toast.classList.remove('visible'), 2500);
      }
    }
  });
});

// Mascotte decorativa originale DorayakiMC: comparsa casuale, non è un'immagine ufficiale Doraemon.
if (!document.body.classList.contains('staff-body') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const mascot = document.createElement('div');
  mascot.className = 'dorayaki-bot';
  mascot.setAttribute('aria-hidden', 'true');
  mascot.innerHTML = '<span class="bot-antenna"></span><span class="bot-ear ear-a"></span><span class="bot-ear ear-b"></span><span class="bot-head"><i class="bot-eye eye-a"></i><i class="bot-eye eye-b"></i><i class="bot-blush blush-a"></i><i class="bot-blush blush-b"></i><i class="bot-mouth"></i></span><span class="bot-bell">✦</span><span class="bot-speech">CIAO!</span>';
  document.body.appendChild(mascot);
  const positions = [{top:'18%',left:'3%'},{top:'26%',right:'3%'},{bottom:'14%',left:'4%'},{bottom:'12%',right:'4%'},{top:'48%',left:'2%'},{top:'54%',right:'2%'}];
  window.setInterval(() => {
    const spot = positions[Math.floor(Math.random() * positions.length)];
    for (const side of ['top','right','bottom','left']) mascot.style[side] = spot[side] || 'auto';
    mascot.classList.add('is-visible');
    window.setTimeout(() => mascot.classList.remove('is-visible'), 6000);
  }, 10 * 60 * 1000);
}
