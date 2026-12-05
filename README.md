# FeyNotes

Appunti di Ingegneria Informatica — Università di Roma Tor Vergata.

🌐 **[feynotes.eliacinti.dev](https://feynotes.eliacinti.dev)**

---

## Struttura

```
FeyNotes/
  index.html                 ← Homepage
  fisica1/index.html         ← Index Fisica 1
  css/
    base.css                 ← Design system (temi, layout, componenti)
    style.css                ← Stili lezione (sidebar, contenuto, flashcard)
  js/
    renderer.js              ← Render LESSON → HTML
    graphs.js                ← Grafici interattivi
  src/
    config.js                ← Configurazione corsi e metadati lezioni
    templates/
      lezione.html           ← Template unico per tutte le lezioni
    data/
      fisica/
        L01.js … L10.js      ← Dati di ogni lezione (oggetto LESSON)
  lezioni/                   ← OUTPUT generato da build.js
    L01/index.html
    L02/index.html
    ...
  build.js                   ← Build script
  sitemap.xml                ← Generato da build.js
  robots.txt
```

## Aggiungere una nuova lezione

### 1. Crea il file dati

```bash
touch src/data/fisica/L11.js
```

Incolla l'oggetto LESSON con la struttura standard:

```javascript
const LESSON = {
    id: "L11", date: "Lezione 11 — DD Mmm 2026",
    title: "Titolo della lezione",
    abstract: "Abstract breve.",
    sections: [ ... ],
    oral_cards: [ ... ]
};
```

### 2. Registra la lezione in config.js

Apri `src/config.js` e aggiungi alla lista `lessons` del corso:

```javascript
{ id: 'L11', num: 'Lezione 11', date: 'DD Mmm 2026', title: '...', abstract: '...', category: 'dinamica' },
```

### 3. Build

```bash
# Solo la nuova lezione
node build.js --lesson L11

# Oppure tutto il corso
node build.js --course fisica

# Oppure tutto
node build.js
```

### 4. Deploy

```bash
git add .
git commit -m "feat: add L11"
git push
ssh elia@eliacinti.dev "cd ~/website && git pull"
```

## Aggiungere un nuovo corso

### 1. Aggiungi il corso in `src/config.js`

```javascript
geometria: {
  id: 'geometria',
  theme: 'geometria',       // corrisponde a [data-theme="geometria"] in base.css
  name: 'Geometria',
  icon: '△',
  indexUrl: '/geometria/',
  professor: 'Trusiani / Di Gennaro',
  university: 'Università di Roma Tor Vergata',
  year: 'A.A. 2025/2026',
  nav: [ ... ],
  lessons: [ ... ],
},
```

### 2. Crea la cartella dati

```bash
mkdir -p src/data/geometria
```

### 3. Aggiungi il tema in `css/base.css`

```css
[data-theme="geometria"] {
  --accent: #ff8c42;
  --accent-dim: #d4702e;
  --accent-glow: rgba(255,140,66,0.12);
  --accent-glow-strong: rgba(255,140,66,0.25);
}
```

### 4. Build e deploy

```bash
node build.js --course geometria
```

## Note sulle lezioni senza appunti

Ogni corso può avere un campo opzionale `lessonNotes` in `src/config.js`, accanto
a `categories` e `lessons`. Le note compaiono sotto l'introduzione della pagina
del corso e spiegano i salti di numerazione senza creare pagine vuote.

```javascript
lessonNotes: [
  { number: 37, title: 'Esercitazione in aula', text: 'In aula sono stati svolti esercizi. Non sono disponibili registrazioni audio, foto o PDF della lezione.' },
],
```

`number` è il numero **mostrato agli studenti**, non il numero del file interno:
in Analisi 1, per esempio, il file `L32.js` è la Lezione 33. Titolo e spiegazione
sono testo semplice. Le note sono ordinate per numero e non vengono incluse nel
conteggio delle lezioni, nei collegamenti precedente/successiva o nella sitemap.
Quando viene pubblicata una lezione con lo stesso numero, la nota si nasconde
automaticamente. Non aggiungere motivazioni o argomenti non confermati.

Le assegnazioni ai moduli restano nel campo `category` delle lezioni: prima si
definisce il modulo in `categories`, poi si assegna l'identificatore alle lezioni.
Anche FeyNotes Studio legge queste categorie dallo stesso file.

## Cache busting

Dopo aver modificato `base.css` o `style.css`, incrementa `cssVersion` in `src/config.js` e rifai il build. Il numero di versione viene iniettato in tutti i link CSS e JS.

## Temi disponibili

| Corso | Theme | Accento |
|-------|-------|---------|
| Homepage | `home` | `#8b8b8b` (grigio) |
| Fisica 1 | `fisica` | `#e8d44d` (giallo) |
| Geometria | `geometria` | `#ff8c42` (arancione) |
| FdC | `controlli` | `#ff6b6b` (coral) |

## Tecnologie

- HTML/CSS/JS statico (nessun framework)
- KaTeX per le formule
- Node.js per il build (zero dipendenze)
- Nginx + Docker + Cloudflare
- Hetzner CX23

## Donazioni

Il pulsante **Dona** è presente nella home e nei due template condivisi. Le lezioni
mostrano anche una richiesta dopo gli appunti, prima delle flashcard. Tutti i link
portano alla pagina Ko-fi esistente; accesso e contenuti restano gratuiti.

`js/support.js` mostra un dialogo sopra il contenuto, anche per chi arriva
direttamente a una lezione. X, Esc, clic sullo sfondo e **Continua a studiare** lo
chiudono immediatamente. La chiusura o il clic su un link di donazione lo nasconde
per 30 giorni nello stesso browser, usando localStorage e sessionStorage come
ripiego. Se entrambi sono bloccati, la chiusura funziona comunque, ma non può
essere ricordata fra le pagine. Il dialogo non compare nella stampa. Non vengono
caricati widget o sistemi di tracciamento esterni; un clic non viene considerato
una donazione completata. Importo e frequenza si scelgono su Ko-fi.
