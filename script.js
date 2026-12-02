const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const toast = document.querySelector('.toast');
document.querySelector('.copy-ip').addEventListener('click', async event => {
  const ip = event.currentTarget.dataset.ip;
  try {
    await navigator.clipboard.writeText(ip);
  } catch {
    const input = document.createElement('textarea');
    input.value = ip;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    input.remove();
  }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
});

const checkout = document.querySelector('#checkout');
const checkoutName = document.querySelector('#checkout-name');
const checkoutPrice = document.querySelector('#checkout-price');
let selectedRank = null;

document.querySelectorAll('.buy-button').forEach(button => {
  button.addEventListener('click', () => {
    selectedRank = { name: button.dataset.name, price: button.dataset.price };
    checkoutName.textContent = `Rank ${selectedRank.name}`;
    checkoutPrice.textContent = `${selectedRank.price.replace('.', ',')} €`;
    checkout.showModal();
  });
});

document.querySelector('.close-modal').addEventListener('click', () => checkout.close());

document.querySelector('#paypal-button').addEventListener('click', () => {
  const user = document.querySelector('#minecraft-user').value.trim();
  if (user.length < 3) {
    document.querySelector('#minecraft-user').focus();
    return;
  }

  // Configurazione richiesta: sostituisci l'email con quella PayPal business.
  const paypalEmail = 'LA_TUA_EMAIL_PAYPAL@example.com';
  if (paypalEmail.includes('LA_TUA_EMAIL')) {
    alert('Configura PAYPAL_EMAIL in script.js prima di ricevere pagamenti.');
    return;
  }

  const params = new URLSearchParams({
    cmd: '_xclick',
    business: paypalEmail,
    item_name: `DorayakiMC - Rank ${selectedRank.name} - ${user}`,
    amount: selectedRank.price,
    currency_code: 'EUR',
    return: location.href,
    cancel_return: location.href,
  });
  window.location.href = `https://www.paypal.com/cgi-bin/webscr?${params}`;
});

fetch('https://api.mcsrvstat.us/3/play.dorayakimc.it')
  .then(response => response.json())
  .then(data => {
    const status = document.querySelector('#status-text');
    const players = document.querySelector('#player-count');
    if (data.online) {
      status.textContent = 'Server online';
      players.textContent = `${data.players?.online ?? 0} giocatori online`;
    } else {
      status.textContent = 'Server offline';
      players.textContent = 'Riprova più tardi';
    }
  })
  .catch(() => {});
