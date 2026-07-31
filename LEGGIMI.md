# Sito web — Dott.ssa Dolores Sciarra, Psicologa

Sito statico in HTML, CSS e JavaScript. Nessun framework, nessuna build, nessun
database: sono file che si aprono così come sono. Velocissimo, gratuito da
ospitare e modificabile con un semplice editor di testo.

Gli indirizzi canonici, la `sitemap.xml` e il `robots.txt` sono già impostati su
`https://pizzettii.github.io/sito-dolores-sciarra` — cambiali solo se in futuro
colleghi un dominio personale.

---

## 1. Contenuto della cartella

```
├── index.html                        Home
├── chi-sono.html                     Biografia
├── approccio.html                    Approccio cognitivo-comportamentale
├── aree-di-intervento.html           Aree di intervento
├── gioco-azzardo-e-dipendenze.html   Pagina di approfondimento principale
├── come-lavoro.html                  Modalità, tempi, costi, riservatezza
├── domande-frequenti.html            FAQ (con dati strutturati per Google)
├── contatti.html                     Modulo di contatto
├── privacy.html                      Informativa privacy e cookie
├── 404.html                          Pagina di errore
├── robots.txt                        Istruzioni per i motori di ricerca
├── sitemap.xml                       Mappa del sito
└── assets/
    ├── css/style.css                 Tutto il foglio di stile
    ├── js/main.js                    Menu mobile, animazioni, validazione form
    └── img/favicon.svg               Icona del sito
```

---

## 2. Pubblicare su GitHub Pages (account pizzettii)

Tre minuti, tutto dal browser.

1. Vai su <https://github.com/new>.
   - **Repository name:** `sito-dolores-sciarra`
   - **Visibility:** Public (obbligatorio per Pages sui piani gratuiti)
   - Non spuntare "Add a README file"
   - Clicca **Create repository**.
2. Nella pagina che si apre, clicca **uploading an existing file**
   (oppure vai su *Add file → Upload files*).
3. Scompatta l'archivio e trascina **il contenuto** della cartella nella
   finestra — non la cartella stessa: `index.html` deve finire alla radice del
   repository, non dentro una sottocartella. Trascina anche la cartella
   `assets` intera.
4. In fondo alla pagina clicca **Commit changes**.
5. Vai su **Settings → Pages**:
   - *Source:* `Deploy from a branch`
   - *Branch:* `main` — cartella `/ (root)` — **Save**
6. Dopo uno o due minuti il sito è online su:

   **<https://pizzettii.github.io/sito-dolores-sciarra/>**

   La stessa pagina Settings → Pages mostra l'indirizzo con un banner verde
   quando la pubblicazione è completata.

> **Attenzione al punto 3.** L'errore più comune è caricare la cartella
> `sito-dolores-sciarra` invece del suo contenuto: in quel caso l'indirizzo
> diventa `.../sito-dolores-sciarra/sito-dolores-sciarra/` e la home non si
> apre. Se succede, basta rifare l'upload correttamente.

### Alternativa più rapida: Netlify Drop

Se preferisci avere il link in due minuti senza creare repository, vai su
<https://app.netlify.com/drop> e trascina la cartella: ottieni subito un
indirizzo pubblico. Vantaggio in più: su Netlify **il modulo contatti funziona
da subito**, senza configurazioni, grazie all'attributo `data-netlify="true"`
già presente nel codice.

---

## 3. Far funzionare il modulo contatti

Un sito statico non può inviare email da solo: serve un servizio che riceva i
dati e li inoltri. **Su GitHub Pages questo servizio va aggiunto.** Allo stato
attuale il modulo valida i campi e mostra un messaggio di anteprima, ma non
invia nulla.

**Con Formspree (gratuito, due minuti):**

1. Registrati su <https://formspree.io> e crea un nuovo form.
2. Copia l'endpoint che ti viene fornito (formato `https://formspree.io/f/xxxxxxxx`).
3. In `contatti.html` cerca:
   ```html
   action="SOSTITUIRE-CON-ENDPOINT"
   ```
   e sostituisci con il tuo endpoint. Salva. Fatto.

Alternative equivalenti: Web3Forms, Getform, Basin.

> **Nota sui dati sanitari.** Il modulo raccoglie deliberatamente solo dati di
> contatto e invita a non inserire informazioni cliniche. Il fornitore scelto va
> comunque indicato nell'informativa privacy come responsabile del trattamento.

---

## 4. Da sostituire quando avrai i dati reali

Sono tutti segnaposto evidenti. Il modo più rapido è un "cerca e sostituisci"
su tutti i file `.html`.

| Segnaposto attuale | Da sostituire con | Dove |
|---|---|---|
| `scrivimi@esempio.it` | indirizzo email reale | footer, contatti, privacy |
| `+39 000 000 0000` e `+390000000000` | numero di telefono reale | footer, contatti |
| `n. 00000` | numero di iscrizione all'Ordine | footer |
| `00000000000` | partita IVA | footer |
| `SOSTITUIRE-CON-ENDPOINT` | endpoint del modulo (vedi §3) | `contatti.html` |
| segnaposto ritratto in `chi-sono.html` | fotografia professionale | `chi-sono.html` |
| onorario "da definire" in `come-lavoro.html` | tariffa per seduta | `come-lavoro.html` |

Nei file ci sono anche commenti HTML che iniziano con `SEGNAPOSTO:` — invisibili
ai visitatori — che indicano i punti da completare (indirizzo dello studio,
giorni di ricevimento).

---

## 5. Modificare i contenuti

I testi sono direttamente dentro i file `.html`, in chiaro. Con GitHub puoi
modificarli dal browser: apri il file nel repository, clicca l'icona della
matita, cambia il testo, clicca *Commit changes*. Il sito pubblico si aggiorna
da solo dopo circa un minuto.

Per lavori più lunghi conviene un editor di testo sul computer, per esempio
[Visual Studio Code](https://code.visualstudio.com) (gratuito).

Attenzione solo a due cose:

- I caratteri accentati sono scritti come entità HTML (`&egrave;` = è,
  `&agrave;` = à, `&ugrave;` = ù, `&ograve;` = ò, `&igrave;` = ì,
  `&eacute;` = é). Puoi anche scrivere direttamente le lettere accentate: i file
  sono in UTF-8 e le gestiscono senza problemi.
- Il menu di navigazione è ripetuto in ogni pagina: se aggiungi una voce, va
  aggiunta in tutti i file.

### Colori e caratteri

Sono definiti in cima a `assets/css/style.css`, nel blocco `:root`. Cambiando lì
un valore, cambia in tutto il sito:

```css
--accent:  #26635C;   /* verde-petrolio: bottoni, link, dettagli */
--ink:     #16262B;   /* colore del testo */
--paper:   #FCFBF9;   /* sfondo */
```

---

## 6. Note tecniche

**Accessibilità.** Struttura semantica con un solo `<h1>` per pagina e gerarchia
dei titoli senza salti; link "vai al contenuto"; corpo testo a 17px e nessun
testo sotto i 16px; contrasti verificati ben oltre la soglia WCAG AA (il testo
principale supera 12:1, l'accento sui fondi chiari resta sopra 6:1); focus
sempre visibile da tastiera; menu mobile con `aria-expanded`; errori del modulo
annunciati ai lettori di schermo tramite `aria-live`; animazioni disattivate
automaticamente con `prefers-reduced-motion`.

**SEO.** `title` e `meta description` unici per pagina, tag canonical, Open
Graph, `sitemap.xml` e `robots.txt`. Dati strutturati JSON-LD: `ProfessionalService`
in home e `FAQPage` nelle domande frequenti (quest'ultimo può far comparire le
domande direttamente nei risultati Google). Le parole chiave principali —
psicologa cognitivo-comportamentale Padova, gioco d'azzardo, dipendenze
comportamentali, psicologa online — sono inserite nei titoli e nei testi in
forma naturale.

Una volta online, conviene registrare il sito su
[Google Search Console](https://search.google.com/search-console) e inviare la
sitemap: accelera l'indicizzazione.

**Prestazioni.** Nessuna libreria esterna, nessuna immagine pesante, un solo
file CSS e uno JS. L'unica richiesta verso l'esterno è quella dei caratteri
Google Fonts.

**Se vuoi eliminare anche quella** (consigliabile in ottica GDPR): scarica i font
da <https://gwfh.mranftl.com>, mettili in `assets/fonts/`, togli i tre tag
`<link>` che puntano a `fonts.googleapis.com` in ogni pagina e aggiungi le regole
`@font-face` in cima al CSS. Il sito ha comunque font di riserva (Georgia e
Arial) e resta perfettamente leggibile anche senza.

**Test effettuati.** Layout verificato su tre fasce di viewport (mobile ~360px,
tablet ~768px, desktop ≥1000px): il menu passa a hamburger sotto i 1000px, le
griglie da tre colonne a due a una, il diagramma del ciclo si adatta in
larghezza. Controlli automatici superati su: link interni, gerarchia dei titoli,
validità del JSON-LD, bilanciamento dei tag, attributi `lang` e `alt`.
