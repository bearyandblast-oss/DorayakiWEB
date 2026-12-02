# DorayakiMC

Sito multipagina per la community Minecraft DorayakiMC: Home, Survival, Store, SMP Coming Soon, Candidature e portale staff. La home ora mette in evidenza **DORAYAKIMC** in un font pixel/cartoon color corallo, con navigazione per tutte le pagine e link alle candidature.

Il sito usa un design originale da community Minecraft, screenshot di gioco da Wikimedia Commons (fonti e attribuzioni in [Crediti immagini](credits.html)) e un robot mascotte DorayakiMC originale. Non copia asset o codice proprietari di altri server e non usa immagini ufficiali Doraemon. Progetto fan indipendente, non affiliato a Mojang o Microsoft.

## Pagine e configurazione

- Home: `index.html`
- Modalità: `survival.html` e `smp.html` (Coming Soon)
- Rank Survival: `store.html`, Hero → Riso → Network; prezzi non ancora attivi
- Candidature staff: `applications.html`, con istruzioni per contattare il team su Discord
- Accesso staff: `/staff/`, da collegare a Supabase seguendo `database/staff-auth.sql`; non inserire credenziali nel repository
- Discord: `https://discord.gg/8acE6AhBw`
- Indirizzo Minecraft indicato: `dorayakimc.xyz`; verifica DNS/IP prima del lancio

Configura GitHub Pages da **Settings → Pages**, branch `main`, cartella `/(root)`. Gli acquisti e la gestione ordini non sono attivi; richiedono un backend e verifica server-side PayPal.
