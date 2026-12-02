import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

const form = document.querySelector('#login-form');
const setupMessage = document.querySelector('#setup-message');
const message = document.querySelector('#auth-message');
const dashboard = document.querySelector('#dashboard');
const configured = !SUPABASE_URL.includes('INSERISCI-') && !SUPABASE_ANON_KEY.includes('INSERISCI_');
let supabase;

function showMessage(text, kind = 'error') {
  message.textContent = text;
  message.dataset.kind = kind;
}

function showLogin() {
  form.hidden = false;
  dashboard.hidden = true;
  document.querySelector('#page-title').textContent = 'Accedi al pannello';
  document.querySelector('#page-intro').textContent = 'Area riservata allo staff autorizzato di DorayakiMC.';
}

async function showDashboard(user) {
  const { data: profile, error } = await supabase
    .from('staff_profiles')
    .select('role')
    .eq('user_id', user.id)
    .maybeSingle();

  if (error || !profile || !['admin', 'staff'].includes(profile.role)) {
    await supabase.auth.signOut();
    showLogin();
    showMessage('Account autenticato ma non autorizzato. Chiedi a un amministratore di assegnarti un ruolo.', 'error');
    return;
  }

  form.hidden = true;
  dashboard.hidden = false;
  document.querySelector('#page-title').textContent = 'Area riservata';
  document.querySelector('#page-intro').textContent = '';
  document.querySelector('#account-email').textContent = user.email || 'Account staff';
  document.querySelector('#account-role').textContent = profile.role === 'admin' ? 'ADMIN' : 'STAFF';
  document.querySelector('#dashboard-title').textContent = profile.role === 'admin' ? 'Pannello Admin' : 'Area Staff';
  document.querySelector('#admin-note').hidden = profile.role !== 'admin';
  showMessage('Accesso verificato.', 'success');
}

if (!configured) {
  setupMessage.hidden = false;
} else {
  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  form.hidden = false;
  const { data: { session } } = await supabase.auth.getSession();
  if (session?.user) await showDashboard(session.user);

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    showMessage('Verifica in corso…', 'success');
    const { data, error } = await supabase.auth.signInWithPassword({
      email: form.elements.email.value.trim(),
      password: form.elements.password.value
    });
    submit.disabled = false;
    if (error) {
      showMessage('Accesso non riuscito. Controlla email e password o contatta il proprietario del progetto.');
      return;
    }
    await showDashboard(data.user);
  });

  document.querySelector('#reset-password').addEventListener('click', async () => {
    const email = form.elements.email.value.trim();
    if (!email) {
      showMessage('Inserisci prima la tua email nel campo Email.');
      form.elements.email.focus();
      return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}${location.pathname}` });
    showMessage(error ? 'Non è stato possibile inviare l’email. Verifica la configurazione Auth del progetto.' : 'Se l’indirizzo è registrato, riceverai un link per reimpostare la password.', error ? 'error' : 'success');
  });

  document.querySelector('#sign-out').addEventListener('click', async () => {
    await supabase.auth.signOut();
    showLogin();
    showMessage('Sei uscito dal pannello.', 'success');
  });
}
