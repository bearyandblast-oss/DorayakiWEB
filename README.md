# DorayakiMC

Sito statico multipagina per DorayakiMC: home, Survival, store e SMP in pagine distinte. Stile responsive e immagini fotografiche caricate da Unsplash.

## Pubblicazione su GitHub Pages

1. Apri **Settings → Pages**.
2. In **Build and deployment**, seleziona **Deploy from a branch** e `main` / `/(root)`.
3. Per il dominio web personalizzato, aggiungi il dominio in **Settings → Pages → Custom domain** e configura i record DNS indicati da GitHub. Non è stato aggiunto un file `CNAME` perché il dominio web esatto non è stato confermato.

La scritta e l'indirizzo Minecraft attuali sono `dorayakimc.xyz`, come richiesto. Prima del lancio, verifica che il dominio sia registrato e che il DNS Minecraft (record A/SRV) punti al server giusto. Questo è diverso dal dominio del sito web su GitHub Pages.

## Contenuti da confermare

- La pagina Store mostra i rank Survival nell'ordine richiesto: **Hero** (base), **Riso** (intermedio), **Network** (più alto). Prezzi e vantaggi restano da definire; gli acquisti non sono attivi.
- SMP è una pagina separata con stato **Coming Soon**.
- Invito Discord utilizzato: `https://discord.gg/8acE6AhBw`.
- Le fotografie sono caricate da Unsplash; per immagini Minecraft personalizzate, aggiungere immagini autorizzate al repository e aggiornare `styles.css`.

## PayPal e pannello staff

Il repository è un sito statico e GitHub Pages non esegue un backend. Per questo la pagina staff informa che l'area non è ancora attiva: **non esiste un login, account co-founder o pannello ordini sicuro**. Non inserire password o credenziali in file pubblici e non usare un login simulato lato browser.

Per rendere operative autenticazione staff, ruoli (co-founder/staff), modifica contenuti, gestione ordini e pagamenti PayPal verificati serve un backend/database con controlli di accesso e webhook PayPal. Non sono state inventate credenziali o attivati pagamenti con un'email segnaposto. Una volta scelto il backend e fornito l'account PayPal Business, si può implementare il pannello in sicurezza.
