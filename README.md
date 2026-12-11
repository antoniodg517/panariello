# Panariello — Falegnameria Sartoriale

Sito single page di Panariello, fatto con React + Vite e pubblicato su Vercel.

- Sito online: https://panariello.vercel.app
- Sezioni della pagina: `src/App.jsx`
- Testi, contatti, orari, elenco dei lavori: `src/data.js`
- Stile: `src/styles.css`
- Foto dei lavori: `public/foto/` (ogni foto in due misure, `-800.webp` e `-1600.webp`)
- Logo e favicon: `public/brand/` · loghi dei marchi: `public/marchi/`
- Form preventivo: `api/preventivo.js` (funzione Vercel)
- Informativa privacy: `public/privacy.html`

## Avvio in locale

Serve Node.js 20.19 o successivo (consigliato 22 o 24).

```bash
npm install
npm run dev
```

Il sito si apre su http://localhost:5173. Per controllare la build di produzione:

```bash
npm run build
npm run preview
```

## Come lavoriamo

Il sito va online da solo a ogni aggiornamento del ramo `main`. Il piano Vercel è
quello gratuito, quindi Vercel pubblica solo i commit del proprietario del progetto.

1. **Non fare push su `main`.** Crea un branch per ogni modifica:
   ```bash
   git checkout main
   git pull
   git checkout -b nome-della-modifica
   ```
2. Fai i tuoi commit e manda il branch su GitHub:
   ```bash
   git push -u origin nome-della-modifica
   ```
3. Apri una pull request verso `main` su GitHub.
4. Antonio la controlla e la unisce: a quel punto il sito si aggiorna.

Sulle pull request il controllo di Vercel risulterà bloccato: è normale con il piano
gratuito e non indica un errore nel codice. Prima di aprire la pull request,
verifica le modifiche in locale con `npm run dev`.

## Form "Richiedi un preventivo"

Il form manda i dati a `api/preventivo.js`, che li inoltra per email con
[Resend](https://resend.com), compreso l'eventuale PDF allegato (massimo 4 MB).

Su Vercel, in **Settings → Environment Variables**, servono:

| Variabile | A cosa serve |
| --- | --- |
| `RESEND_API_KEY` | chiave API di Resend (obbligatoria) |
| `PREVENTIVI_TO` | chi riceve le richieste, separati da virgola (predefinito `info@panariello.com`) |
| `PREVENTIVI_FROM` | mittente su un dominio verificato in Resend, es. `Sito Panariello <sito@panariello.com>` |

Senza `RESEND_API_KEY` il form non invia nulla e mostra al visitatore email e WhatsApp
come alternativa.

`npm run dev` avvia solo la pagina: per provare anche l'invio del form in locale usa
la CLI di Vercel, con le variabili in un file `.env.local` (già escluso da git):

```bash
vercel dev
```
