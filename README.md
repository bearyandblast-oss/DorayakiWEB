# DorayakiMC

Sito multipagina per la community Minecraft DorayakiMC, con pagine Home, Survival, Store e SMP. Il design è un layout originale da server Minecraft/community, con grafica cartoon blu e oro, dettagli giocosi e un piccolo robot mascotte originale ispirato al tema gadget/dorayaki. Non usa immagini ufficiali Doraemon.

Gli sfondi e le immagini dei riquadri sono screenshot di Minecraft da Wikimedia Commons. Fonti e attribuzioni CC BY 3.0 sono elencate nella pagina [Crediti immagini](credits.html). Il sito è un progetto fan indipendente non affiliato a Mojang o Microsoft.

La mascotte decorativa compare brevemente in una posizione casuale ogni 10 minuti. Gli screenshot di gioco usati sono:
- [Minecraft - Jungle.jpg](https://commons.wikimedia.org/wiki/File:Minecraft_-_Jungle.jpg), Xbox México, CC BY 3.0.
- [Minecraft - 1.14 villagers.jpg](https://commons.wikimedia.org/wiki/File:Minecraft_-_1.14_villagers.jpg), Xbox México, CC BY 3.0.

## Pubblicazione

Configura GitHub Pages da **Settings → Pages**, selezionando branch `main` e cartella `/(root)`. Il dominio web personalizzato va aggiunto nelle impostazioni Pages e configurato secondo i record DNS indicati da GitHub.

L'indirizzo Minecraft indicato è `dorayakimc.xyz`. Verifica che il dominio e i record DNS puntino al server corretto. Discord: `https://discord.gg/8acE6AhBw`.

## Store e area staff

I rank sono mostrati nell'ordine **Hero → Riso → Network**; i prezzi non sono ancora definiti e gli acquisti PayPal restano disattivati. La pagina `/staff/` richiede un backend Supabase configurato secondo `database/staff-auth.sql` e la guida precedente; non pubblicare password né chiavi segrete. La gestione ordini e la verifica dei pagamenti richiedono API server-side e webhook PayPal.
