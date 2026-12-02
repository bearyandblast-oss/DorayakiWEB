# DorayakiMC

Sito statico multipagina: home, Survival, Store e SMP. Il portale staff include un login collegabile a Supabase; non sono state create credenziali iniziali né account fittizi.

## Pubblicazione

Configura GitHub Pages da **Settings → Pages**, selezionando branch `main` e cartella `/(root)`. Il dominio web personalizzato va aggiunto nelle impostazioni Pages e configurato secondo i record DNS indicati da GitHub.

L'indirizzo Minecraft visualizzato è `dorayakimc.xyz`. Verifica che dominio e record DNS Minecraft puntino al server corretto. Discord: `https://discord.gg/8acE6AhBw`.

## Login Admin/Staff (Supabase)

Il sito statico non può creare utenti o proteggere dati da solo. Il login usa Supabase Auth, mentre il ruolo viene letto da una tabella con Row Level Security. Per attivarlo:

1. Crea un progetto Supabase sotto il tuo account e configura **Authentication → URL Configuration** con il dominio del sito e l'URL `/staff/` tra i redirect consentiti.
2. In `staff/config.js`, inserisci il **Project URL** e la **anon/public key** mostrati in Supabase → Project Settings → API. Queste due impostazioni sono pubbliche per i client web, ma le policy RLS sono indispensabili. **Non inserire mai la `service_role` key, password o segreti nel repository.**
3. Esegui `database/staff-auth.sql` nel SQL Editor Supabase per creare la tabella ruoli e la policy di lettura del proprio ruolo.
4. In Supabase → Authentication → Users, invita o crea l'utente con l'email che vuoi usare come Admin. Imposta una password robusta tramite il flusso di invito/reset password; non pubblicarla in chat o nel codice.
5. Nel SQL Editor, aggiorna l'email segnaposto nello statement commentato in `database/staff-auth.sql`, esegui lo statement per assegnare il ruolo `admin` e poi accedi da `/staff/`.

L'app non offre registrazione aperta e non contiene account o password predefiniti. Gli altri account vanno creati/invitati dal proprietario e i ruoli assegnati soltanto lato Supabase. Senza configurazione Supabase, il portale mostra esplicitamente che è da configurare.

### Limiti attuali

Il login autentica e distingue il ruolo Admin/Staff, ma **non** implementa ancora gestione ordini, modifica contenuti, inviti staff o pagamenti. Queste funzionalità richiedono tabelle/API backend dedicate, policy RLS di scrittura attentamente limitate e webhook PayPal verificati. Non accettare pagamenti finché la verifica server-side non è pronta.
