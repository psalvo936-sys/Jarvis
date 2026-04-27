# J.A.R.V.I.S. Ultra iPad Console

Questa è una console “J.A.R.V.I.S.-style” per iPad: HUD futuristico, chat, voce italiana, registrazione/trascrizione opzionale, OpenAI API opzionale e ponte verso Comandi Rapidi.

## Cosa fa

- Interfaccia HUD futuristica con orb animato.
- Modalità Demo locale, senza API key.
- Modalità OpenAI API tramite Responses API.
- Voce browser iPad oppure OpenAI TTS.
- Registrazione microfono con trascrizione OpenAI, quando il browser la supporta.
- Fallback sicuro: usa il microfono della tastiera iPad nel campo testo.
- Generazione di azioni iPad come link `shortcuts://run-shortcut`.
- Memoria locale modificabile.
- Prompt italiano già pronto.
- Modalità studio/notarile prudente.

## Installazione rapida su iPad

1. Copia tutta la cartella su un hosting HTTPS: GitHub Pages, Netlify, Vercel, Cloudflare Pages, server personale o WebDAV servito via HTTPS.
2. Apri `index.html` con Safari su iPad.
3. Tocca Condividi → Aggiungi alla schermata Home.
4. Apri J.A.R.V.I.S. dalla schermata Home.
5. In modalità Demo funziona subito.
6. Per il cervello reale: cambia “Modalità cervello” in OpenAI API e inserisci API key o proxy.

> Nota: una PWA installabile funziona meglio da HTTPS. L'apertura come file locale può limitare microfono, service worker e salvataggi.

## Configurazione consigliata

- Modalità cervello: `OpenAI API`
- Modello: `gpt-5.5` se disponibile sul tuo account; altrimenti sostituisci con un modello che hai abilitato.
- Motore voce: `OpenAI TTS` per effetto più professionale.
- Voce OpenAI da provare: `onyx`, `ash`, `echo`, `verse`.
- Velocità: 0.84–0.92.
- Tono: 0.72–0.82.

## Limite reale di iPadOS

Una pagina web o una PWA non può controllare liberamente tutto iPadOS come nel film. Il modo più vicino è:

**J.A.R.V.I.S. Console → OpenAI → risposta/voce → link Shortcuts → Comandi Rapidi → app iPad**

Questa architettura permette di fare moltissime cose, ma le azioni sensibili richiedono conferme e permessi.

## Voce

Il profilo voce è originale e sicuro: maschile, italiano, basso, elegante, futuristico. Non clona attori, doppiatori o personaggi.

## Sicurezza API key

Inserire una API key nel browser è comodo ma non ideale. Per uso serio usa il file `openai_proxy_cloudflare_worker.js` o `openai_proxy_node.js`, così la chiave resta lato server.

## File inclusi

- `index.html` — console completa.
- `manifest.webmanifest` — configurazione PWA.
- `service-worker.js` — cache offline base.
- `SHORTCUTS_COMANDI.md` — ricette per Comandi Rapidi.
- `JARVIS_SYSTEM_PROMPT.md` — prompt centrale.
- `openai_proxy_cloudflare_worker.js` — proxy Cloudflare Worker.
- `openai_proxy_node.js` — proxy Node/Express.
- `COMANDI_ESEMPI.md` — comandi vocali pronti.
