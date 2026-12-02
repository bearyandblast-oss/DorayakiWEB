# DorayakiMC

Sito statico multipagina dedicato alla community Minecraft DorayakiMC: Home, Survival, Store, SMP Coming Soon e portale staff.

## Design e immagini

Il visual è un design originale e giocoso per DorayakiMC, con palette blu, giallo dorayaki e accenti rossi, elementi cartoon e screenshot di gameplay Minecraft al posto delle foto generiche. Il sito è un progetto fan indipendente e non è affiliato o sponsorizzato da Mojang o Microsoft.

Le immagini di gioco sono pubblicate su Wikimedia Commons e accreditate in [credits.html](credits.html):
- [Minecraft - Jungle.jpg](https://commons.wikimedia.org/wiki/File:Minecraft_-_Jungle.jpg) — Xbox México, CC BY 3.0.
- [Minecraft - 1.14 villagers.jpg](https://commons.wikimedia.org/wiki/File:Minecraft_-_1.14_villagers.jpg) — Xbox México, CC BY 3.0.

La mascotte animata è una piccola sorpresa grafica originale del sito e compare brevemente in una posizione casuale ogni dieci minuti.

## Pubblicazione

Configura GitHub Pages da **Settings → Pages**, selezionando branch `main` e cartella `/(root)`. Il dominio web personalizzato va aggiunto nelle impostazioni Pages e configurato secondo i record DNS indicati da GitHub.

L'indirizzo Minecraft visualizzato è `dorayakimc.xyz`. Verifica che dominio e record DNS Minecraft puntino al server corretto. Discord: `https://discord.gg/8acE6AhBw`.

## Login Admin/Staff (Supabase)

Il sito statico non può creare utenti o proteggere dati da solo. Il login usa Supabase Auth, mentre il ruolo viene letto da una tabella con Row Level Security. Per attivarlo:

1. Crea un progetto Supabase e configura **Authentication → URL Configuration** con il dominio del sito e `/staff/` tra i redirect consentiti.
2. In `staff/config.js`, inserisci il **Project URL** e la **anon/public key** mostrati in Supabase → Project Settings → API. **Non inserire mai la `service_role` key, password o segreti nel repository.**
3. Esegui `database/staff-auth.sql` nel SQL Editor Supabase.
4. Crea/invita l'utente Admin da Supabase → Authentication → Users e imposta la sua password tramite il flusso sicuro di invito/reset.
5. Assegna il ruolo con lo statement SQL commentato nel file, sostituendo l'email segnaposto con quella dell'account creato.

Non esistono credenziali iniziali o account fittizi. Il pannello non implementa ancora gestione ordini, contenuti, staff o pagamenti: serve ulteriore backend sicuro e verifica server-side per PayPal.
