const LESSON = {
    id: "L33", date: "Lezione 35 — 19 Nov 2026",
    title: "Sviluppi di Taylor: funzioni elementari e calcolo di limiti",
    abstract: "Richiamo del Teorema di Taylor con resto di Peano, calcolo degli sviluppi di Maclaurin delle funzioni elementari (esponenziale, seno, coseno, funzioni iperboliche), riepilogo degli sviluppi notevoli e applicazione sistematica al calcolo di limiti in forma indeterminata.",

    sections: [
      {
        id: "s35-opiccolo",
        type: "note_box",
        title: "Promemoria — che cosa significa il simbolo o-piccolo",
        icon: "🔖",
        content: `<p>Tutti gli enunciati di questa lezione contengono il simbolo $o((x-x_0)^n)$: conviene fissarne subito il significato, perché senza di esso il teorema di Taylor e tutti gli sviluppi che seguono restano lettera morta.</p>
<p>Dire che una funzione $r(x)$ è $o((x-x_0)^n)$ per $x \\to x_0$ significa, <strong>per definizione</strong>, che il rapporto con la potenza di riferimento tende a zero:</p>
<p>$$\\lim_{x \\to x_0} \\frac{r(x)}{(x-x_0)^n} = 0$$</p>
<p>Nel caso dei centri in $x_0 = 0$ (gli sviluppi di Maclaurin, che useremo quasi sempre) la scrittura diventa semplicemente</p>
<p>$$r(x) = o(x^n) \\iff \\lim_{x \\to 0} \\frac{r(x)}{x^n} = 0$$</p>
<p>cioè <strong>$r(x)$ tende a zero più rapidamente di $x^n$</strong>.</p>
<p><strong>Esempio minimo.</strong> $x^3 = o(x^2)$ per $x \\to 0$, perché $\\dfrac{x^3}{x^2} = x \\to 0$. Invece $x^2$ <em>non</em> è $o(x^2)$, perché $\\dfrac{x^2}{x^2} = 1 \\not\\to 0$.</p>
<p>Con questa definizione in mano, il teorema di Taylor dirà: la differenza fra la funzione e il suo polinomio di Taylor tende a zero più rapidamente di $(x-x_0)^n$.</p>`,
        formulas: [
          { label: "Definizione di o-piccolo", latex: "r(x) = o((x-x_0)^n) \\iff \\lim_{x \\to x_0} \\frac{r(x)}{(x-x_0)^n} = 0" }
        ]
      },
      {
        id: "s35-teorema",
        type: "section",
        title: "Il Teorema di Taylor con resto di Peano",
        icon: "📐",
        content: `<p>Nella lezione precedente abbiamo introdotto il teorema fondamentale che permette di <strong>approssimare una funzione con un polinomio</strong>. Rivediamolo con cura.</p>
<p><strong>Teorema (di Taylor con resto di Peano).</strong> Sia $f: I \\to \\mathbb{R}$ una funzione definita su un intervallo $I$, e sia $x_0 \\in I$. Se $f$ è derivabile $n-1$ volte in $I$ ed è derivabile $n$ volte in $x_0$, allora esiste un <strong>unico</strong> polinomio $T_n(x)$ di grado minore o uguale a $n$ tale che</p>
<p>$$f(x) = T_n(x) + o((x-x_0)^n) \\qquad \\text{per } x \\to x_0$$</p>
<p>Questo polinomio, detto <strong>polinomio di Taylor di ordine $n$ centrato in $x_0$</strong>, è dato dalla formula</p>
<p>$$T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!} (x-x_0)^k$$</p>
<p>dove $f^{(k)}(x_0)$ indica la derivata $k$-esima di $f$ calcolata in $x_0$, con la convenzione $f^{(0)}(x_0) = f(x_0)$.</p>`,
        subsections: [
          {
            subtitle: "Terminologia: sviluppo e resto di Peano",
            content: `<p>L'espressione</p>
<p>$$f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!} (x-x_0)^k + o((x-x_0)^n)$$</p>
<p>è chiamata <strong>sviluppo di Taylor di ordine $n$</strong> della funzione $f$ centrato in $x_0$. Il termine $o((x-x_0)^n)$ è detto <strong>resto di Peano</strong>.</p>`
          },
          {
            subtitle: "L'unicità del polinomio",
            content: `<p>L'unicità del polinomio di Taylor è una proprietà cruciale. Se due polinomi di grado $\\le n$ approssimano la stessa funzione con un errore $o((x-x_0)^n)$, allora devono coincidere. Questo perché <strong>i coefficienti del polinomio sono univocamente determinati dalle derivate della funzione nel punto $x_0$</strong>.</p>`
          },
          {
            subtitle: "Sviluppo di Maclaurin (definizione)",
            content: `<p>Quando lo sviluppo di Taylor è centrato in $x_0 = 0$, prende il nome di <strong>sviluppo di Maclaurin</strong>. La formula diventa</p>
<p>$$f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(0)}{k!} x^k + o(x^n)$$</p>
<p>e il polinomio associato $T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(0)}{k!} x^k$ è detto <strong>polinomio di Maclaurin</strong>.</p>`
          },
          {
            subtitle: "Notazione",
            content: `<p>A volte, per specificare contemporaneamente il centro e l'ordine, si usa la notazione $T_{n, x_0}(x)$ per il polinomio di Taylor.</p>`
          }
        ],
        formulas: [
          { label: "Polinomio di Taylor di ordine n in x₀", latex: "T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!} (x-x_0)^k" },
          { label: "Sviluppo con resto di Peano", latex: "f(x) = T_n(x) + o((x-x_0)^n), \\quad x \\to x_0" },
          { label: "Polinomio di Maclaurin (x₀ = 0)", latex: "T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(0)}{k!} x^k" }
        ],
        extra_content: `<blockquote><strong>Nota del Prof.</strong> Abbiamo visto la dimostrazione del teorema per $n=2$. La dimostrazione per un $n$ generico si può trovare sul libro di testo. Chi vuole prendere un voto alto può studiarsela. Non è obbligatoria per l'esame, ma è un buon esercizio. L'idea è la stessa: si applica il teorema di de l'Hôpital $n$ volte.</blockquote>`
      },
      {
        id: "s35-dim-hopital",
        type: "integrazione_box",
        title: "Integrazione — non detto dal docente",
        icon: "🧩",
        content: `<p>Una precisazione tecnica sull'idea di dimostrazione appena richiamata. Con le sole ipotesi dell'enunciato ($f$ derivabile $n-1$ volte in tutto $I$, derivabile $n$ volte <em>soltanto nel punto</em> $x_0$), de l'Hôpital si può applicare <strong>$n-1$ volte</strong>: a ogni passo serve che numeratore e denominatore siano derivabili in un intorno di $x_0$, e questo è garantito fino all'ordine $n-1$.</p>
<p>L'ultima applicazione non è lecita, perché porterebbe a un rapporto contenente $f^{(n)}(x)$, che non è necessariamente definita in un intorno di $x_0$ né continua in $x_0$. Dopo le $n-1$ applicazioni si conclude invece usando direttamente <strong>la definizione di derivata di $f^{(n-1)}$ nel punto $x_0$</strong>, che per ipotesi esiste. La conclusione è la stessa; cambia solo l'ultimo passo.</p>`
      },
      {
        id: "s35-elementari",
        type: "section",
        title: "Sviluppi di Taylor delle funzioni elementari",
        icon: "🧮",
        content: `<p>Vediamo ora come si calcolano gli sviluppi di alcune funzioni fondamentali. Useremo quasi sempre sviluppi centrati in $x_0 = 0$, cioè sviluppi di Maclaurin.</p>`,
        subsections: [
          {
            subtitle: "Sviluppo di $e^x$",
            content: `<p>La funzione esponenziale ha una proprietà molto comoda: <strong>la sua derivata è sempre se stessa</strong>.</p>
<p>$$f^{(k)}(x) = e^x \\quad \\forall k \\in \\mathbb{N}$$</p>
<p>Calcolando le derivate nel centro $x_0 = 0$ otteniamo</p>
<p>$$f^{(k)}(0) = e^0 = 1 \\quad \\forall k \\in \\mathbb{N}$$</p>
<p>Sostituendo nella formula di Maclaurin:</p>
<p>$$e^x = \\sum_{k=0}^{n} \\frac{1}{k!} x^k + o(x^n) = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots + \\frac{x^n}{n!} + o(x^n)$$</p>
<p>Ad esempio, lo sviluppo all'ordine 4 è</p>
<p>$$e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + \\frac{x^4}{24} + o(x^4)$$</p>
<p>e il polinomio di Maclaurin di ordine 4 è $T_4(x) = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + \\frac{x^4}{24}$.</p>
<p>Se ci fermiamo all'ordine 1 otteniamo</p>
<p>$$e^x = 1 + x + o(x)$$</p>
<p>che non è altro che <strong>l'equazione della retta tangente</strong> al grafico di $e^x$ nel punto $(0,1)$. I termini successivi ($x^2/2$, $x^3/6$, ...) sono "nascosti" dentro il termine $o(x)$, poiché vanno a zero più velocemente di $x$.</p>`
          },
          {
            subtitle: "Sviluppo di $\\sin(x)$",
            content: `<p>Calcoliamo le derivate successive di $f(x) = \\sin(x)$ e il loro valore in $0$:</p>
<p>$$\\begin{aligned}
f(x) &= \\sin(x) & f(0) &= 0 \\\\
f'(x) &= \\cos(x) & f'(0) &= 1 \\\\
f''(x) &= -\\sin(x) & f''(0) &= 0 \\\\
f'''(x) &= -\\cos(x) & f'''(0) &= -1 \\\\
f^{(4)}(x) &= \\sin(x) & f^{(4)}(0) &= 0
\\end{aligned}$$</p>
<p>Le derivate si ripetono con un ciclo di periodo 4. Tutte le derivate di ordine <strong>pari</strong> si annullano in $x_0 = 0$, mentre quelle di ordine <strong>dispari</strong> valgono alternativamente $1$ e $-1$:</p>
<p>$$f^{(2k)}(0) = 0 \\quad \\forall k \\ge 0, \\qquad f^{(2k+1)}(0) = (-1)^k \\quad \\forall k \\ge 0$$</p>
<p>Nello sviluppo del seno compariranno dunque <strong>solo potenze dispari</strong> di $x$. Il termine generico è</p>
<p>$$\\frac{f^{(2k+1)}(0)}{(2k+1)!} x^{2k+1} = \\frac{(-1)^k}{(2k+1)!} x^{2k+1}$$</p>
<p>e lo sviluppo fino all'ordine $2n+1$ è</p>
<p>$$\\sin(x) = \\sum_{k=0}^{n} \\frac{(-1)^k}{(2k+1)!} x^{2k+1} + o(x^{2n+1}) = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\frac{x^7}{7!} + \\dots + \\frac{(-1)^n}{(2n+1)!} x^{2n+1} + o(x^{2n+1})$$</p>`
          },
          {
            subtitle: "Il resto del seno si può migliorare",
            content: `<p>Il termine di grado $2n+2$ nello sviluppo del seno ha <strong>coefficiente nullo</strong>, poiché la derivata di ordine $2n+2$ in $0$ è zero. Questo significa che l'errore commesso fermandoci al termine di grado $2n+1$ è in realtà più piccolo di quanto dichiarato:</p>
<p>$$\\sin(x) = \\sum_{k=0}^{n} \\frac{(-1)^k}{(2k+1)!} x^{2k+1} + o(x^{2n+2})$$</p>
<p>Ad esempio $\\sin(x) = x - \\frac{x^3}{6} + o(x^4)$: il polinomio di Taylor di ordine 3 e quello di ordine 4 del seno <strong>coincidono</strong>, perché il coefficiente del termine di grado 4 è nullo.</p>`
          },
          {
            subtitle: "Sviluppo di $\\cos(x)$",
            content: `<p>La funzione $f(x) = \\cos(x)$ è pari: ci aspettiamo uno sviluppo con sole potenze pari. Le derivate sono</p>
<p>$$\\begin{aligned}
f(x) &= \\cos(x) & f(0) &= 1 \\\\
f'(x) &= -\\sin(x) & f'(0) &= 0 \\\\
f''(x) &= -\\cos(x) & f''(0) &= -1 \\\\
f'''(x) &= \\sin(x) & f'''(0) &= 0 \\\\
f^{(4)}(x) &= \\cos(x) & f^{(4)}(0) &= 1
\\end{aligned}$$</p>
<p>Le derivate di ordine dispari sono nulle in $0$; quelle di ordine pari valgono $f^{(2k)}(0) = (-1)^k$. Lo sviluppo fino all'ordine $2n$ è</p>
<p>$$\\cos(x) = \\sum_{k=0}^{n} \\frac{(-1)^k}{(2k)!} x^{2k} + o(x^{2n})$$</p>
<p>e anche qui il resto può essere migliorato a $o(x^{2n+1})$, poiché il termine di grado $2n+1$ è nullo:</p>
<p>$$\\cos(x) = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\frac{x^6}{6!} + \\dots + \\frac{(-1)^n}{(2n)!} x^{2n} + o(x^{2n+1})$$</p>`
          },
          {
            subtitle: "Attenzione: grado del polinomio ≠ ordine dello sviluppo",
            content: `<p>Il grado del polinomio di Taylor <strong>non</strong> è necessariamente uguale all'ordine dello sviluppo. Per $\\sin(x)$ con ordine $n = 4$ il polinomio è $T_4(x) = x - \\frac{x^3}{6}$, che ha grado 3. Il teorema garantisce soltanto che il grado è <em>minore o uguale</em> a $n$.</p>`
          },
          {
            subtitle: "Sviluppi di $\\sinh(x)$ e $\\cosh(x)$",
            content: `<p>Le funzioni iperboliche hanno sviluppi molto simili a quelli trigonometrici, ma <strong>senza segni alterni</strong>. Ricordiamo che</p>
<p>$$\\sinh(x) = \\frac{e^x - e^{-x}}{2} \\ (\\text{dispari}), \\qquad \\cosh(x) = \\frac{e^x + e^{-x}}{2} \\ (\\text{pari})$$</p>
<p>e che le derivate si scambiano: $(\\sinh x)' = \\cosh x$, $(\\cosh x)' = \\sinh x$. Valutando in $x = 0$ si ha $\\sinh(0) = 0$ e $\\cosh(0) = 1$, quindi le derivate successive in $0$ seguono i pattern</p>
<p>per $\\sinh$: $0, 1, 0, 1, 0, 1, \\dots$ &nbsp;&nbsp; per $\\cosh$: $1, 0, 1, 0, 1, 0, \\dots$</p>
<p>Gli sviluppi sono quindi</p>
<p>$$\\sinh(x) = \\sum_{k=0}^{n} \\frac{x^{2k+1}}{(2k+1)!} + o(x^{2n+2}) = x + \\frac{x^3}{3!} + \\frac{x^5}{5!} + \\dots + \\frac{x^{2n+1}}{(2n+1)!} + o(x^{2n+2})$$</p>
<p>$$\\cosh(x) = \\sum_{k=0}^{n} \\frac{x^{2k}}{(2k)!} + o(x^{2n+1}) = 1 + \\frac{x^2}{2!} + \\frac{x^4}{4!} + \\dots + \\frac{x^{2n}}{(2n)!} + o(x^{2n+1})$$</p>
<p>Sono identici agli sviluppi di $\\sin(x)$ e $\\cos(x)$, ma con tutti i segni positivi.</p>`
          }
        ]
      },
      {
        id: "s35-parita",
        type: "note_box",
        title: "Parità e sviluppi di Taylor",
        icon: "⚖️",
        content: `<p>Osserviamo una proprietà strutturale molto utile:</p>
<ul>
<li>$\\sin(x)$ è <strong>dispari</strong> e il suo sviluppo di Maclaurin contiene solo potenze <strong>dispari</strong> di $x$;</li>
<li>in generale, se una funzione è dispari il suo sviluppo di Maclaurin conterrà solo potenze dispari;</li>
<li>analogamente, se una funzione è <strong>pari</strong> (come $\\cos(x)$), il suo sviluppo di Maclaurin conterrà solo potenze <strong>pari</strong>.</li>
</ul>
<p>Il motivo è che <strong>la derivata di una funzione dispari è pari e la derivata di una funzione pari è dispari</strong>. Poiché una funzione dispari definita in $0$ vale $0$ in $0$, se $f$ è dispari tutte le sue derivate di ordine pari sono funzioni dispari e dunque si annullano in $0$. Un ragionamento analogo vale per le funzioni pari.</p>
<p>Questa osservazione serve da <strong>controllo di coerenza</strong>: se sviluppando una funzione dispari vi ritrovate un termine in $x^2$, c'è un errore di calcolo.</p>`
      },
      {
        id: "s35-riepilogo",
        type: "section",
        title: "Riepilogo degli sviluppi di Taylor notevoli",
        icon: "📋",
        content: `<p>Riepiloghiamo gli sviluppi centrati in $x_0 = 0$ delle funzioni elementari più comuni. Sono gli strumenti fondamentali per il calcolo di limiti e per l'approssimazione di funzioni.</p>
<p><strong>Tutti gli sviluppi che seguono valgono per $x \\to 0$</strong>: sono uguaglianze fra la funzione e un polinomio più un resto infinitesimo, valide in un intorno di $0$ e <em>non</em> su tutta la retta reale.</p>`,
        subsections: [
          {
            subtitle: "Regole di calcolo sui resti",
            content: `<p>Dalla definizione $r(x) = o(x^n) \\iff \\lim_{x \\to 0} \\frac{r(x)}{x^n} = 0$ seguono subito tre regole che useremo continuamente negli esercizi:</p>
<ul>
<li>cambiare segno non altera l'ordine: $-o(x^n) = o(x^n)$;</li>
<li>la somma di due resti dello stesso ordine è ancora un resto di quell'ordine: $o(x^n) + o(x^n) = o(x^n)$;</li>
<li>un resto di ordine superiore è anche un resto di ordine inferiore: se $m \\gt n$ allora $o(x^m) = o(x^n)$ (l'implicazione <strong>non</strong> vale nel verso opposto).</li>
</ul>
<p>In particolare $o(x^n)$ è un <strong>simbolo di classe</strong>, non una funzione specifica: scritture come $-o(x^3) = o(x^3)$ vanno lette come appartenenze alla stessa classe di infinitesimi.</p>`
          },
          {
            subtitle: "Esponenziale",
            content: `<p>Per $x \\to 0$ e per ogni $n \\in \\mathbb{N}$:</p>
<p>$$e^x = \\sum_{k=0}^{n} \\frac{x^k}{k!} + o(x^n) = 1 + x + \\frac{x^2}{2!} + \\dots + \\frac{x^n}{n!} + o(x^n)$$</p>`
          },
          {
            subtitle: "Seno e coseno",
            content: `<p>Per $x \\to 0$ e per ogni $n \\in \\mathbb{N}$:</p>
<p>$$\\cos(x) = \\sum_{k=0}^{n} \\frac{(-1)^k}{(2k)!} x^{2k} + o(x^{2n+1})$$</p>
<p>$$\\sin(x) = \\sum_{k=0}^{n} \\frac{(-1)^k}{(2k+1)!} x^{2k+1} + o(x^{2n+2})$$</p>
<p>La struttura di questi due sviluppi riflette le simmetrie delle funzioni: $\\cos(x)$ è pari, quindi il suo sviluppo contiene solo potenze pari di $x$; $\\sin(x)$ è dispari, quindi contiene solo potenze dispari.</p>`
          },
          {
            subtitle: "Logaritmo",
            content: `<p>Per $x \\to 0$ e per ogni $n \\ge 1$:</p>
<p>$$\\ln(1+x) = \\sum_{k=1}^{n} \\frac{(-1)^{k+1}}{k} x^k + o(x^n) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots + \\frac{(-1)^{n+1}}{n} x^n + o(x^n)$$</p>
<p>A differenza di esponenziale, seno e coseno, lo sviluppo di $\\ln(1+x)$ <strong>non presenta fattoriali</strong> al denominatore e ha segni alterni.</p>
<p>La sommatoria parte da $k=1$, poiché per $k=0$ il denominatore non avrebbe senso. Coerentemente il termine costante è nullo (infatti $\\ln(1+0)=0$) e il primo termine dello sviluppo è $x$.</p>`
          },
          {
            subtitle: "Coefficiente binomiale generalizzato",
            content: `<p>Sia $\\alpha \\in \\mathbb{R}$. Si pone per convenzione $\\binom{\\alpha}{0} = 1$ e, per ogni intero $k \\ge 1$,</p>
<p>$$\\binom{\\alpha}{k} = \\frac{\\alpha(\\alpha-1)(\\alpha-2)\\cdots(\\alpha-k+1)}{k!}$$</p>
<p>dove il numeratore è il prodotto di <strong>esattamente $k$ fattori</strong>. La convenzione $\\binom{\\alpha}{0}=1$ corrisponde al prodotto vuoto al numeratore e serve a dare senso al termine di grado $0$ nella sommatoria dello sviluppo binomiale.</p>`
          },
          {
            subtitle: "Funzione potenza (serie binomiale)",
            content: `<p>Per ogni $\\alpha \\in \\mathbb{R}$, per $x \\to 0$ e per ogni $n \\in \\mathbb{N}$:</p>
<p>$$(1+x)^\\alpha = \\sum_{k=0}^{n} \\binom{\\alpha}{k} x^k + o(x^n) = 1 + \\alpha x + \\frac{\\alpha(\\alpha-1)}{2} x^2 + \\dots + \\binom{\\alpha}{n} x^n + o(x^n)$$</p>`
          },
          {
            subtitle: "Serie geometrica",
            content: `<p>Per $x \\to 0$ e per ogni $n \\in \\mathbb{N}$:</p>
<p>$$\\frac{1}{1+x} = (1+x)^{-1} = \\sum_{k=0}^{n} (-1)^k x^k + o(x^n) = 1 - x + x^2 - x^3 + \\dots + (-1)^n x^n + o(x^n)$$</p>
<p>$$\\frac{1}{1-x} = \\sum_{k=0}^{n} x^k + o(x^n) = 1 + x + x^2 + x^3 + \\dots + x^n + o(x^n)$$</p>
<p>Il primo sviluppo è un caso particolare dello sviluppo binomiale con $\\alpha = -1$: in tal caso infatti $\\binom{-1}{k} = (-1)^k$. Il secondo si ottiene dal primo sostituendo $x$ con $-x$ (operazione lecita, perché $-x \\to 0$ quando $x \\to 0$).</p>`
          },
          {
            subtitle: "Arcotangente",
            content: `<p>Per $x \\to 0$ e per ogni $n \\in \\mathbb{N}$:</p>
<p>$$\\arctan(x) = \\sum_{k=0}^{n} \\frac{(-1)^k}{2k+1} x^{2k+1} + o(x^{2n+2}) = x - \\frac{x^3}{3} + \\frac{x^5}{5} - \\dots + \\frac{(-1)^n}{2n+1} x^{2n+1} + o(x^{2n+2})$$</p>
<p>Anche $\\arctan(x)$ è dispari: il suo sviluppo contiene solo potenze dispari e, come per il logaritmo, <strong>non ha fattoriali</strong> al denominatore.</p>`
          },
          {
            subtitle: "Seno e coseno iperbolico",
            content: `<p>Per $x \\to 0$ e per ogni $n \\in \\mathbb{N}$:</p>
<p>$$\\sinh(x) = \\sum_{k=0}^{n} \\frac{x^{2k+1}}{(2k+1)!} + o(x^{2n+2}) = x + \\frac{x^3}{3!} + \\frac{x^5}{5!} + \\dots + \\frac{x^{2n+1}}{(2n+1)!} + o(x^{2n+2})$$</p>
<p>$$\\cosh(x) = \\sum_{k=0}^{n} \\frac{x^{2k}}{(2k)!} + o(x^{2n+1}) = 1 + \\frac{x^2}{2!} + \\frac{x^4}{4!} + \\dots + \\frac{x^{2n}}{(2n)!} + o(x^{2n+1})$$</p>
<p>Sono identici a quelli di $\\sin(x)$ e $\\cos(x)$ ma con tutti i segni positivi, perché le derivate successive non introducono segni negativi. Valgono anche qui le osservazioni sulla precisione del resto: le potenze mancanti sono nulle per ragioni di parità.</p>`
          },
          {
            subtitle: "Arcoseno",
            content: `<p>Per $x \\to 0$ e per ogni $n \\in \\mathbb{N}$:</p>
<p>$$\\arcsin(x) = x + \\frac{1}{6}x^3 + \\frac{3}{40}x^5 + \\dots + \\frac{(2n)!}{4^n (n!)^2 (2n+1)} x^{2n+1} + o(x^{2n+2})$$</p>`
          }
        ],
        extra_content: `<blockquote><strong>Nota del Prof.</strong> Lo sviluppo di $\\arcsin(x)$ è più complesso da memorizzare rispetto ai precedenti. Per questo sviluppo, specialmente in un contesto d'esame, è spesso più pratico calcolare i primi termini a mano usando la definizione di polinomio di Taylor (calcolando le derivate successive in $0$) piuttosto che memorizzare la formula generale.</blockquote>`,
        table_compare: {
          headers: ["Funzione", "Primi termini dello sviluppo in $0$", "Resto migliore"],
          rows: [
            ["$e^x$", "$1 + x + \\frac{x^2}{2!} + \\dots + \\frac{x^n}{n!}$", "$o(x^n)$"],
            ["$\\sin(x)$", "$x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots$", "$o(x^{2n+2})$"],
            ["$\\cos(x)$", "$1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots$", "$o(x^{2n+1})$"],
            ["$\\sinh(x)$", "$x + \\frac{x^3}{3!} + \\frac{x^5}{5!} + \\dots$", "$o(x^{2n+2})$"],
            ["$\\cosh(x)$", "$1 + \\frac{x^2}{2!} + \\frac{x^4}{4!} + \\dots$", "$o(x^{2n+1})$"],
            ["$\\ln(1+x)$", "$x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots$", "$o(x^n)$"],
            ["$\\arctan(x)$", "$x - \\frac{x^3}{3} + \\frac{x^5}{5} - \\dots$", "$o(x^{2n+2})$"],
            ["$(1+x)^\\alpha$", "$1 + \\alpha x + \\frac{\\alpha(\\alpha-1)}{2}x^2 + \\dots$", "$o(x^n)$"],
            ["$\\frac{1}{1-x}$", "$1 + x + x^2 + \\dots + x^n$", "$o(x^n)$"],
            ["$\\arcsin(x)$", "$x + \\frac{1}{6}x^3 + \\frac{3}{40}x^5 + \\dots$", "$o(x^{2n+2})$"]
          ]
        }
      },
      {
        id: "s35-resti",
        type: "alert_box",
        title: "Perché il resto si può scrivere in due modi (e quando non si può)",
        icon: "⚠️",
        content: `<p>Per il coseno, lo sviluppo con $n+1$ termini è certamente valido con resto $o(x^{2n})$, ma vale anche con il resto <strong>più preciso</strong> $o(x^{2n+1})$: il coefficiente di grado $2n+1$ è nullo (il coseno è pari), dunque il primo termine trascurato non nullo è di grado $2n+2$. Lo stesso accade per il seno, dove il termine di grado $2n+2$ è nullo e quindi il resto si può scrivere $o(x^{2n+2})$ invece del più debole $o(x^{2n+1})$:</p>
<p>$$\\cos(x) = \\sum_{k=0}^{n} \\frac{(-1)^k}{(2k)!} x^{2k} + o(x^{2n}), \\qquad \\sin(x) = \\sum_{k=0}^{n} \\frac{(-1)^k}{(2k+1)!} x^{2k+1} + o(x^{2n+1})$$</p>
<p><strong>Attenzione però:</strong> le due notazioni <strong>non sono equivalenti in generale</strong>. Dire $o(x^{2n+1})$ è un'informazione <em>più forte</em> di dire $o(x^{2n})$, e la differenza può essere determinante quando si divide il numeratore per una potenza di $x$ (come negli esercizi sui limiti). La scrittura più precisa è lecita <strong>solo</strong> grazie all'annullamento del coefficiente del primo termine trascurato (grado $2n+1$ per il coseno, grado $2n+2$ per il seno); per una funzione generica non lo è.</p>`
      },
      {
        id: "s35-limiti",
        type: "section",
        title: "Applicazione al calcolo di limiti: la strategia",
        icon: "🎯",
        content: `<p>Una delle applicazioni più potenti degli sviluppi di Taylor è la risoluzione di <strong>forme indeterminate</strong> nei limiti. La chiave è scegliere un ordine di sviluppo <strong>sufficientemente alto da risolvere le cancellazioni</strong> fra i termini principali.</p>
<p>Lo schema operativo che seguiremo in tutti gli esercizi è:</p>
<ol>
<li>guardare il denominatore (o il termine più semplice) per capire l'ordine di infinitesimo di riferimento;</li>
<li>sviluppare il numeratore a quell'ordine, raccogliendo tutti i resti in un unico $o$-piccolo;</li>
<li>se tutti i termini calcolati si cancellano, <strong>tornare indietro e sviluppare a ordine superiore</strong>;</li>
<li>semplificare la potenza di $x$ e usare $\\frac{o(x^n)}{x^n} \\to 0$.</li>
</ol>`
      },
      {
        id: "s35-es-svolto-1",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Limite con cancellazione di termini",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare il seguente limite:</p>
<p>$$\\lim_{x \\to 0} \\frac{x - \\sin(x)}{x^3}$$</p>`,
        steps: [
          `<strong>Tentativo 1: sviluppo al primo ordine.</strong> Proviamo con $\\sin(x) = x + o(x)$ per $x \\to 0$. Sostituendo:
<p>$$\\lim_{x \\to 0} \\frac{x - (x + o(x))}{x^3} = \\lim_{x \\to 0} \\frac{-o(x)}{x^3} = \\lim_{x \\to 0} \\frac{o(x)}{x^3}$$</p>
<p>Questa espressione è <strong>ancora una forma indeterminata</strong>. L'informazione contenuta in $o(x)$ dice soltanto che il numeratore è trascurabile rispetto a $x$, e ciò non basta per determinarne il comportamento rispetto a $x^3$. Dobbiamo sviluppare a un ordine superiore.</p>`,
          `<strong>Tentativo 2: sviluppo al terzo ordine.</strong> Poiché il denominatore è $x^3$, sviluppiamo il numeratore fino allo stesso ordine:
<p>$$\\sin(x) = x - \\frac{x^3}{3!} + o(x^3) = x - \\frac{x^3}{6} + o(x^3)$$</p>`,
          `<strong>Quale ordine si può dare al resto.</strong> Possiamo usare anche il resto più preciso $o(x^4)$, perché il termine di grado $4$ nello sviluppo del seno è nullo:
<p>$$\\sin(x) = x - \\frac{x^3}{6} + o(x^4)$$</p>
<p>Non è invece lecito scrivere $o(x^5)$ con lo stesso polinomio: il termine di grado $5$ <em>non</em> è nullo, vale $\\frac{x^5}{5!} = \\frac{x^5}{120}$. Per avere un resto $o(x^5)$ bisogna includerlo esplicitamente:</p>
<p>$$\\sin(x) = x - \\frac{x^3}{6} + \\frac{x^5}{120} + o(x^5)$$</p>
<p>Per questo limite, comunque, il resto $o(x^3)$ è già sufficiente.</p>`,
          `<strong>Sostituzione.</strong> Ricordando che $-o(x^3)$ è ancora un resto $o(x^3)$:
<p>$$\\lim_{x \\to 0} \\frac{x - \\left(x - \\frac{x^3}{6} + o(x^3)\\right)}{x^3} = \\lim_{x \\to 0} \\frac{x - x + \\frac{x^3}{6} - o(x^3)}{x^3} = \\lim_{x \\to 0} \\frac{\\frac{x^3}{6} + o(x^3)}{x^3}$$</p>`,
          `<strong>Raccolta del termine principale e conclusione.</strong>
<p>$$\\lim_{x \\to 0} \\frac{x^3 \\left(\\frac{1}{6} + \\frac{o(x^3)}{x^3}\\right)}{x^3} = \\lim_{x \\to 0} \\left(\\frac{1}{6} + \\frac{o(x^3)}{x^3}\\right) = \\frac{1}{6} + 0 = \\frac{1}{6}$$</p>
<p>dove si è usato $\\dfrac{o(x^3)}{x^3} \\to 0$ per definizione di $o$-piccolo.</p>`,
          `<strong>Risultato:</strong> il limite vale $\\frac{1}{6}$.
<p><em>Da ricordare:</em> la difficoltà principale in questi esercizi è capire a quale ordine fermarsi. Se ci si ferma troppo presto, le cancellazioni portano a una forma indeterminata. Bisogna proseguire fino a quando non si trova il <strong>primo termine non nullo dopo le semplificazioni</strong>.</p>`
        ]
      },
      {
        id: "s35-es-svolto-2",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Limite con più funzioni",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare il seguente limite:</p>
<p>$$\\lim_{x \\to 0} \\frac{\\sin(x) + x^2 \\cos(x) - x e^x}{x^3}$$</p>`,
        steps: [
          `<strong>Analisi preliminare e scelta dell'ordine.</strong> Il denominatore è $x^3$: dobbiamo sviluppare le funzioni al numeratore almeno fino al terzo ordine (per $x \\to 0$) per vedere se i termini si cancellano. Una stima rapida dà
<p>$$\\sin(x) = x - \\frac{x^3}{6} + o(x^3), \\quad x^2\\cos(x) = x^2 - \\frac{x^4}{2} + \\dots, \\quad xe^x = x + x^2 + \\frac{x^3}{2} + \\dots$$</p>
<ul>
<li>Termini in $x$: $x$ (da $\\sin x$) e $-x$ (da $-xe^x$): <strong>si cancellano</strong>.</li>
<li>Termini in $x^2$: $x^2$ (da $x^2\\cos x$) e $-x^2$ (da $-xe^x$): <strong>si cancellano</strong>.</li>
</ul>
<p>Questo suggerisce che il primo termine non nullo del numeratore sarà di ordine $x^3$. Procediamo con gli sviluppi fino a $o(x^3)$.</p>`,
          `<strong>Sviluppo delle funzioni</strong> (tutti per $x \\to 0$).
<p>$$\\sin(x) = x - \\frac{x^3}{6} + o(x^3)$$</p>
<p>$$\\cos(x) = 1 - \\frac{x^2}{2} + o(x^2) \\Rightarrow x^2\\cos(x) = x^2 - \\frac{x^4}{2} + o(x^4)$$</p>
<p>Poiché ci fermiamo a $x^3$, tutti i termini successivi a $x^2$ sono infinitesimi di ordine superiore a $x^3$ e confluiscono in $o(x^3)$ (ricordando $o(x^4) = o(x^3)$), quindi $x^2\\cos(x) = x^2 + o(x^3)$.</p>
<p>$$e^x = 1 + x + \\frac{x^2}{2} + o(x^2) \\Rightarrow xe^x = x + x^2 + \\frac{x^3}{2} + o(x^3)$$</p>`,
          `<strong>Sostituzione nel numeratore,</strong> raccogliendo in un unico $o(x^3)$ la somma dei tre resti (lecito, perché la somma di resti dello stesso ordine è un resto di quell'ordine e il cambio di segno non lo altera):
<p>$$\\left(x - \\frac{x^3}{6}\\right) + \\left(x^2\\right) - \\left(x + x^2 + \\frac{x^3}{2}\\right) + o(x^3)$$</p>
<p>Raggruppiamo per potenze di $x$:</p>
<p>$$(x-x) + (x^2-x^2) + \\left(-\\frac{x^3}{6} - \\frac{x^3}{2}\\right) + o(x^3)$$</p>`,
          `<strong>Calcolo del coefficiente residuo.</strong> I termini di primo e secondo grado si annullano come previsto. Rimane
<p>$$\\left(-\\frac{1}{6} - \\frac{3}{6}\\right)x^3 + o(x^3) = -\\frac{4}{6}x^3 + o(x^3) = -\\frac{2}{3}x^3 + o(x^3)$$</p>`,
          `<strong>Limite finale.</strong>
<p>$$\\lim_{x \\to 0} \\frac{-\\frac{2}{3}x^3 + o(x^3)}{x^3} = \\lim_{x \\to 0} \\left(-\\frac{2}{3} + \\frac{o(x^3)}{x^3}\\right) = -\\frac{2}{3}$$</p>`,
          `<strong>Risultato:</strong> il limite vale $-\\frac{2}{3}$.
<p><em>Da notare:</em> l'ordine $3$ era esattamente quello necessario. Fermarsi a $o(x^2)$ avrebbe lasciato una forma indeterminata, mentre spingersi oltre avrebbe prodotto termini inutili. <strong>L'analisi preliminare delle cancellazioni è il passo che determina l'ordine di sviluppo da adottare.</strong></p>`
        ]
      },
      {
        id: "s35-ordine-basso",
        type: "alert_box",
        title: "Cosa succede con uno sviluppo di ordine troppo basso?",
        icon: "🚨",
        content: `<p>Riprendiamo l'esercizio precedente in una forma leggermente semplificata:</p>
<p>$$\\lim_{x \\to 0} \\frac{\\sin(x) + x^2 - xe^x}{x^3}$$</p>
<p><em>Nota sulla sostituzione:</em> al posto di $x^2\\cos(x)$ compare ora $x^2$. I due limiti coincidono perché $x^2\\cos(x) = x^2 + o(x^3)$ per $x \\to 0$: la differenza fra i due numeratori è un $o(x^3)$ e quindi la differenza fra i due quozienti tende a zero. Le <strong>espressioni</strong>, però, non sono identiche: è bene esplicitare il passaggio.</p>
<p>Il punto cruciale: cosa sarebbe successo se ci fossimo fermati a un ordine di sviluppo inferiore, per esempio al secondo ordine ($o(x^2)$)?</p>
<p>Gli sviluppi al secondo ordine sono</p>
<p>$$\\sin(x) = x + o(x^2), \\qquad x^2 = x^2 \\ (\\text{già un polinomio}), \\qquad e^x = 1 + x + o(x) \\Rightarrow xe^x = x + x^2 + o(x^2)$$</p>
<p>Sostituendo nel numeratore:</p>
<p>$$(x + o(x^2)) + x^2 - (x + x^2 + o(x^2)) = (x-x) + (x^2-x^2) + o(x^2) = o(x^2)$$</p>
<p>Il limite sarebbe diventato</p>
<p>$$\\lim_{x \\to 0} \\frac{o(x^2)}{x^3}$$</p>
<p>che è <strong>ancora una forma indeterminata</strong> $\\frac{0}{0}$. L'informazione contenuta in $o(x^2)$ è troppo debole per essere confrontata con il denominatore $x^3$: <strong>non possiamo concludere nulla</strong>.</p>`,
        quote: {
          text: "Controllate il fatto che se mi fossi fermato prima con lo sviluppo, vedete che questi termini si cancellavano. E se si cancellano i termini, non potete più dire niente. Dovevo arrivare almeno all'ordine $x^3$ per studiare l'ordine $x^3$. Sviluppare troppo poco è un problema. Se nei vostri calcoli vi trovate un o-piccolo di qualcosa diviso $x$ alla qualcosa e non riuscite a confrontare, è perché forse, nel mentre avete fatto gli sviluppi, avete 'mangiato' dei termini che non dovevate mangiare, che dovevano essere conservati fino alla fine e poi messi insieme.",
          src: "Nota del Prof."
        },
        extra_content: `<p>Questo mostra che <strong>la scelta dell'ordine di sviluppo non è arbitraria</strong>, ma deve essere sufficientemente alta da risolvere le cancellazioni dei termini di ordine più basso.</p>`
      },
      {
        id: "s35-es-svolto-3",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Limite con arcoseno e logaritmo",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare il seguente limite:</p>
<p>$$\\lim_{x \\to 0} \\frac{\\sin^2(x) - \\ln(1+x^2)}{x^2 - x \\arcsin(x)}$$</p>
<p>Strategia generale: si analizza prima il <strong>denominatore</strong>, per determinare l'ordine di infinitesimo a cui sviluppare il numeratore.</p>`,
        steps: [
          `<strong>Sviluppo di $\\arcsin(x)$ dalle derivate.</strong> Il denominatore è $x^2 - x\\arcsin(x)$: ci serve lo sviluppo di $\\arcsin(x)$, che non essendo elementare ricaviamo calcolando le derivate in $x=0$. Sia $f(x) = \\arcsin(x)$:
<p>$$f(0) = \\arcsin(0) = 0$$</p>
<p>$$f'(x) = \\frac{1}{\\sqrt{1-x^2}} = (1-x^2)^{-1/2} \\Rightarrow f'(0) = 1$$</p>
<p>$$f''(x) = -\\frac{1}{2}(1-x^2)^{-3/2}(-2x) = x(1-x^2)^{-3/2} \\Rightarrow f''(0) = 0$$</p>`,
          `<em>Osservazione.</em> Il fatto che $f''(0) = 0$ non sorprende: $\\arcsin(x)$ è una <strong>funzione dispari</strong>, quindi il suo sviluppo di Maclaurin conterrà solo potenze dispari di $x$ e tutte le derivate di ordine pari calcolate in $0$ saranno nulle. Dobbiamo dunque procedere al terzo ordine.`,
          `<strong>Derivata terza.</strong> Con la regola del prodotto:
<p>$$f'''(x) = 1 \\cdot (1-x^2)^{-3/2} + x \\cdot \\left(-\\frac{3}{2}(1-x^2)^{-5/2}(-2x)\\right) = (1-x^2)^{-3/2} + 3x^2(1-x^2)^{-5/2}$$</p>
<p>Calcolata in $0$: $f'''(0) = (1-0)^{-3/2} + 0 = 1$. Quindi</p>
<p>$$\\arcsin(x) = f(0) + f'(0)x + \\frac{f''(0)}{2!}x^2 + \\frac{f'''(0)}{3!}x^3 + o(x^3) = x + \\frac{1}{6}x^3 + o(x^3)$$</p>`,
          `<strong>Sviluppo del denominatore.</strong>
<p>$$\\begin{aligned}
x^2 - x\\arcsin(x) &= x^2 - x\\left(x + \\frac{1}{6}x^3 + o(x^3)\\right) \\\\
&= x^2 - x^2 - \\frac{1}{6}x^4 - x \\cdot o(x^3) \\\\
&= -\\frac{1}{6}x^4 + o(x^4)
\\end{aligned}$$</p>
<p>Il denominatore è un infinitesimo <strong>di ordine 4</strong>, con parte principale $-\\frac{1}{6}x^4$. Di conseguenza dobbiamo sviluppare anche il numeratore fino all'ordine 4.</p>`,
          `<strong>Sviluppo di $\\sin^2(x)$.</strong> Per ottenere un $x^4$ dopo aver elevato al quadrato, dobbiamo arrestare lo sviluppo di $\\sin(x)$ al termine in $x^3$:
<p>$$\\sin(x) = x - \\frac{x^3}{3!} + o(x^4) = x - \\frac{x^3}{6} + o(x^4)$$</p>
<p>Eleviamo al quadrato:</p>
<p>$$\\begin{aligned}
\\sin^2(x) &= \\left(x - \\frac{x^3}{6} + o(x^4)\\right)^2 \\\\
&= x^2 - 2 \\cdot x \\cdot \\frac{x^3}{6} + \\left(\\frac{x^3}{6}\\right)^2 + \\dots \\\\
&= x^2 - \\frac{x^4}{3} + o(x^4)
\\end{aligned}$$</p>
<p>Tutti gli altri termini del prodotto (come $x \\cdot o(x^4)$ o $(x^3)^2$) sono $o(x^4)$ o di ordine superiore e vengono assorbiti nel resto.</p>`,
          `<strong>Sviluppo di $\\ln(1+x^2)$.</strong> Usiamo lo sviluppo notevole $\\ln(1+t) = t - \\frac{t^2}{2} + o(t^2)$ con $t = x^2$:
<p>$$\\ln(1+x^2) = x^2 - \\frac{(x^2)^2}{2} + o((x^2)^2) = x^2 - \\frac{x^4}{2} + o(x^4)$$</p>`,
          `<strong>Assemblaggio del numeratore.</strong>
<p>$$\\begin{aligned}
\\sin^2(x) - \\ln(1+x^2) &= \\left(x^2 - \\frac{x^4}{3} + o(x^4)\\right) - \\left(x^2 - \\frac{x^4}{2} + o(x^4)\\right) \\\\
&= (x^2 - x^2) + \\left(-\\frac{1}{3} + \\frac{1}{2}\\right)x^4 + o(x^4) \\\\
&= \\frac{-2+3}{6}\\,x^4 + o(x^4) = \\frac{1}{6}x^4 + o(x^4)
\\end{aligned}$$</p>`,
          `<strong>Calcolo del limite.</strong> Sostituiamo numeratore e denominatore:
<p>$$\\lim_{x \\to 0} \\frac{\\frac{1}{6}x^4 + o(x^4)}{-\\frac{1}{6}x^4 + o(x^4)}$$</p>
<p>Per il principio di sostituzione degli infinitesimi, il limite è uguale al rapporto fra le parti principali:</p>
<p>$$\\lim_{x \\to 0} \\frac{\\frac{1}{6}x^4}{-\\frac{1}{6}x^4} = -1$$</p>
<p><strong>Risultato: il limite vale $-1$.</strong></p>`
        ]
      },
      {
        id: "s35-chiusura",
        type: "note_box",
        title: "La morale degli esercizi: coerenza negli sviluppi",
        icon: "🧭",
        content: `<p>Questo esercizio ribadisce l'importanza di una <strong>strategia coerente</strong>. L'analisi preliminare del denominatore ci ha guidato nella scelta dell'ordine corretto (ordine 4), permettendoci di risolvere le cancellazioni ed evitare calcoli inutili o insufficienti.</p>`,
        quote: {
          text: "È la stessa idea che avevamo adesso, uguale identica, però con questa libertà in più che possiamo sviluppare gli oggetti più in profondità. Però va fatto in modo coerente.",
          src: "il professore"
        }
      },
      {
        id: "s35-esercizi-box",
        type: "integrazione_box",
        title: "Integrazione — non detto dal docente",
        icon: "🧩",
        content: `<p>Esercizi sui contenuti di questa lezione, generati dal verificatore e non svolti dal docente. Le soluzioni sono nel box sotto ogni traccia.</p>`
      },
      {
        id: "s35-teoria1",
        type: "esercizio",
        title: "Teoria 1 — Enunciato del Teorema di Taylor con resto di Peano",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Enuncia il Teorema di Taylor con resto di Peano, scrivendo esplicitamente le ipotesi, la formula del polinomio $T_n$ e il significato preciso del simbolo $o((x-x_0)^n)$.</p>`,
        solution: `<p><strong>Ipotesi.</strong> Sia $f: I \\to \\mathbb{R}$ con $I$ intervallo e $x_0 \\in I$; si supponga $f$ derivabile $n-1$ volte in $I$ e derivabile $n$ volte nel punto $x_0$.</p>
<p><strong>Tesi.</strong> Esiste un unico polinomio $T_n$ di grado $\\le n$ tale che $f(x) = T_n(x) + o((x-x_0)^n)$ per $x \\to x_0$, ed esso è</p>
<p>$$T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$$</p>
<p>con la convenzione $f^{(0)}(x_0) = f(x_0)$.</p>
<p><strong>Significato del resto.</strong> Il simbolo $o((x-x_0)^n)$ indica una funzione $R(x)$ tale che</p>
<p>$$\\lim_{x \\to x_0} \\frac{R(x)}{(x-x_0)^n} = 0$$</p>
<p>equivalentemente la tesi si riscrive come</p>
<p>$$\\lim_{x \\to x_0} \\frac{f(x) - T_n(x)}{(x-x_0)^n} = 0$$</p>
<p>Dunque l'errore commesso sostituendo $f$ con $T_n$ è un infinitesimo di ordine superiore a $(x-x_0)^n$.</p>
<p><strong>Caso $x_0 = 0$.</strong> Lo sviluppo si chiama di Maclaurin e diventa $f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(0)}{k!}x^k + o(x^n)$.</p>
<p><strong>Osservazione finale.</strong> Il grado di $T_n$ può essere strettamente minore di $n$: per $f(x) = \\sin x$ e $n = 4$ si ha $T_4(x) = x - \\frac{x^3}{6}$, di grado $3$.</p>`
      },
      {
        id: "s35-teoria2",
        type: "esercizio",
        title: "Teoria 2 — Regole di calcolo sugli o-piccoli",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Dare la definizione di $r(x) = o(x^n)$ per $x \\to 0$ e dedurne, con la sola definizione, le tre regole di calcolo usate nella lezione: $-o(x^n) = o(x^n)$, $o(x^n) + o(x^n) = o(x^n)$ e, se $m \\gt n$, $o(x^m) = o(x^n)$. Spiegare infine perché l'ultima implicazione non si può invertire.</p>`,
        solution: `<p><strong>Definizione.</strong> $r(x) = o(x^n)$ per $x \\to 0$ significa che $r$ è definita in un intorno di $0$ (eventualmente privato di $0$) e</p>
<p>$$\\lim_{x \\to 0} \\frac{r(x)}{x^n} = 0$$</p>
<p><strong>(i) Cambio di segno.</strong> Se $\\lim_{x \\to 0} \\frac{r(x)}{x^n} = 0$, allora $\\lim_{x \\to 0} \\frac{-r(x)}{x^n} = -0 = 0$, dunque $-r(x) = o(x^n)$: cambiare segno non altera l'ordine.</p>
<p><strong>(ii) Somma.</strong> Se $r_1(x) = o(x^n)$ e $r_2(x) = o(x^n)$, per l'algebra dei limiti</p>
<p>$$\\lim_{x \\to 0} \\frac{r_1(x)+r_2(x)}{x^n} = \\lim_{x \\to 0} \\frac{r_1(x)}{x^n} + \\lim_{x \\to 0} \\frac{r_2(x)}{x^n} = 0 + 0 = 0$$</p>
<p>quindi $r_1 + r_2 = o(x^n)$.</p>
<p><strong>(iii) Ordine superiore.</strong> Sia $m \\gt n$ e $r(x) = o(x^m)$. Per $x \\neq 0$ vale l'identità</p>
<p>$$\\frac{r(x)}{x^n} = \\frac{r(x)}{x^m} \\cdot x^{m-n}$$</p>
<p>il primo fattore tende a $0$ e il secondo tende a $0$ perché $m-n \\ge 1$; dunque il prodotto tende a $0$ e $r(x) = o(x^n)$.</p>
<p><strong>Non invertibilità.</strong> Si prenda $r(x) = x^{n+1}$ e $m = n+1$. Allora</p>
<p>$$\\frac{r(x)}{x^n} = \\frac{x^{n+1}}{x^n} = x \\to 0 \\quad \\Rightarrow \\quad r(x) = o(x^n)$$</p>
<p>mentre</p>
<p>$$\\frac{r(x)}{x^{n+1}} = \\frac{x^{n+1}}{x^{n+1}} = 1 \\not\\to 0 \\quad \\Rightarrow \\quad r(x) \\neq o(x^{n+1})$$</p>
<p>Dire $o(x^m)$ con $m$ più grande è dunque un'informazione <strong>strettamente più forte</strong>.</p>
<p>Infine, $o(x^n)$ non denota una funzione ma una <strong>classe di infinitesimi</strong>: le uguaglianze scritte sopra vanno lette come appartenenze a tale classe e non sono simmetriche.</p>`
      },
      {
        id: "s35-teoria3",
        type: "esercizio",
        title: "Teoria 3 — Perché l'ordine 2 non basta",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Si consideri il limite</p>
<p>$$\\lim_{x \\to 0} \\frac{\\sin(x) + x^2 - xe^x}{x^3}$$</p>
<p>Spiegare perché arrestando gli sviluppi all'ordine $2$ non si può concludere, individuare l'ordine minimo necessario e calcolare il limite.</p>`,
        solution: `<p><strong>1. Tentativo all'ordine 2.</strong> Si ha</p>
<p>$$\\sin(x) = x + o(x^2), \\qquad xe^x = x\\left(1 + x + o(x)\\right) = x + x^2 + o(x^2)$$</p>
<p>quindi il numeratore diventa</p>
<p>$$(x + o(x^2)) + x^2 - (x + x^2 + o(x^2)) = (x - x) + (x^2 - x^2) + o(x^2) = o(x^2)$$</p>
<p>Tutti i termini effettivamente calcolati si cancellano e resta solo il simbolo di resto. Il limite assume la forma</p>
<p>$$\\lim_{x \\to 0} \\frac{o(x^2)}{x^3}$$</p>
<p>che <strong>non è calcolabile</strong>: dire che una quantità è $o(x^2)$ significa soltanto che è trascurabile rispetto a $x^2$, e questo non dà alcuna informazione sul suo comportamento rispetto a $x^3$. Ad esempio $x^{5/2}$, $x^3$ e $x^4$ sono tutti $o(x^2)$, ma i rapporti con $x^3$ sono rispettivamente divergente, finito e nullo.</p>
<p><strong>2. Ordine minimo necessario.</strong> Il denominatore è di ordine $3$, quindi bisogna sviluppare il numeratore almeno fino a $o(x^3)$:</p>
<p>$$\\sin(x) = x - \\frac{x^3}{6} + o(x^3)$$</p>
<p>$$xe^x = x\\left(1 + x + \\frac{x^2}{2} + o(x^2)\\right) = x + x^2 + \\frac{x^3}{2} + o(x^3)$$</p>
<p><strong>3. Cancellazioni e calcolo finale.</strong></p>
<p>$$\\begin{aligned}
\\sin(x) + x^2 - xe^x &= \\left(x - \\frac{x^3}{6}\\right) + x^2 - \\left(x + x^2 + \\frac{x^3}{2}\\right) + o(x^3) \\\\
&= (x - x) + (x^2 - x^2) + \\left(-\\frac{1}{6} - \\frac{1}{2}\\right)x^3 + o(x^3) \\\\
&= -\\frac{2}{3}x^3 + o(x^3)
\\end{aligned}$$</p>
<p>da cui</p>
<p>$$\\lim_{x \\to 0} \\frac{-\\frac{2}{3}x^3 + o(x^3)}{x^3} = -\\frac{2}{3}$$</p>
<p><strong>Regola operativa.</strong> Bisogna sviluppare fino a ottenere <em>informazioni sufficienti per confrontare numeratore e denominatore</em>. In questo esercizio serve l'ordine $3$, perché i termini di ordine $1$ e $2$ si cancellano; in generale non è sempre necessario raggiungere l'ordine del denominatore: se il numeratore ha un termine principale di ordine inferiore a quello del denominatore, quel solo termine può già bastare (per esempio per concludere che il rapporto diverge).</p>`
      },
      {
        id: "s35-teoria4",
        type: "esercizio",
        title: "Teoria 4 — Parità della funzione e potenze dello sviluppo",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Sia $f$ definita su un intervallo simmetrico $(-a,a)$ e derivabile $n$ volte in $0$ (con $f$ derivabile $n-1$ volte in $(-a,a)$). Dimostra che se $f$ è pari il suo sviluppo di Maclaurin contiene solo potenze pari di $x$, e che se $f$ è dispari contiene solo potenze dispari.</p>`,
        solution: `<p><strong>Passo 1.</strong> La derivata di una funzione pari è dispari e la derivata di una funzione dispari è pari. Infatti se $f(-x) = f(x)$, derivando rispetto a $x$ si ottiene $-f'(-x) = f'(x)$, cioè $f'(-x) = -f'(x)$: $f'$ è dispari. Se $f(-x) = -f(x)$, derivando si ottiene $-f'(-x) = -f'(x)$, cioè $f'(-x) = f'(x)$: $f'$ è pari.</p>
<p><strong>Passo 2.</strong> Per induzione: se $f$ è pari allora $f^{(k)}$ è pari per $k$ pari e dispari per $k$ dispari; se $f$ è dispari allora $f^{(k)}$ è dispari per $k$ pari e pari per $k$ dispari.</p>
<p><strong>Passo 3.</strong> Una funzione $g$ dispari e definita in $0$ soddisfa $g(0) = -g(0)$, dunque $g(0) = 0$.</p>
<p><strong>Conclusione.</strong> Se $f$ è pari, per ogni $k$ dispari $f^{(k)}$ è dispari e quindi $f^{(k)}(0) = 0$: nello sviluppo $\\sum_{k=0}^{n} \\frac{f^{(k)}(0)}{k!}x^k$ sopravvivono solo i termini con $k$ pari. Se $f$ è dispari, per ogni $k$ pari $f^{(k)}$ è dispari e quindi $f^{(k)}(0) = 0$: restano solo le potenze dispari.</p>
<p><strong>Esempi coerenti.</strong> $\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} + o(x^5)$ (sole potenze pari), $\\sin x = x - \\frac{x^3}{3!} + o(x^4)$ (sole potenze dispari).</p>`
      },
      {
        id: "s35-scritto1",
        type: "esercizio",
        title: "Scritto 1 — Polinomio di Maclaurin di ordine 3 di ln(1+x)",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare, mediante le derivate successive, il polinomio di Maclaurin di ordine $3$ di $f(x) = \\ln(1+x)$ e scrivere il corrispondente sviluppo con resto di Peano, precisando il dominio di $f$.</p>`,
        solution: `<p><strong>Dominio.</strong> La funzione $f(x) = \\ln(1+x)$ è definita per $1+x \\gt 0$, cioè su $(-1, +\\infty)$, intervallo che contiene $x_0 = 0$; su di esso $f$ è derivabile infinite volte.</p>
<p><strong>Derivate.</strong></p>
<p>$$f(x) = \\ln(1+x) \\Rightarrow f(0) = \\ln 1 = 0$$</p>
<p>$$f'(x) = \\frac{1}{1+x} \\Rightarrow f'(0) = 1$$</p>
<p>$$f''(x) = -\\frac{1}{(1+x)^2} \\Rightarrow f''(0) = -1$$</p>
<p>$$f'''(x) = \\frac{2}{(1+x)^3} \\Rightarrow f'''(0) = 2$$</p>
<p><strong>Polinomio.</strong></p>
<p>$$T_3(x) = f(0) + f'(0)x + \\frac{f''(0)}{2!}x^2 + \\frac{f'''(0)}{3!}x^3 = x - \\frac{x^2}{2} + \\frac{2}{6}x^3 = x - \\frac{x^2}{2} + \\frac{x^3}{3}$$</p>
<p><strong>Sviluppo con resto di Peano.</strong></p>
<p>$$\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} + o(x^3) \\qquad (x \\to 0)$$</p>
<p><strong>Osservazione.</strong> $\\ln(1+x)$ non è né pari né dispari, coerentemente con la presenza sia di potenze pari sia di potenze dispari. Inoltre $T_1(x) = x$ è l'equazione della retta tangente al grafico nel punto $(0,0)$.</p>`
      },
      {
        id: "s35-scritto2",
        type: "esercizio",
        title: "Scritto 2 — Limite con l'esponenziale",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare, usando gli sviluppi di Taylor,</p>
<p>$$\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2}$$</p>`,
        solution: `<p>Il limite è una forma indeterminata $\\frac{0}{0}$, poiché $e^0 - 1 - 0 = 0$. Poiché il denominatore è $x^2$, sviluppiamo l'esponenziale fino al secondo ordine: per $x \\to 0$</p>
<p>$$e^x = 1 + x + \\frac{x^2}{2} + o(x^2)$$</p>
<p>Sostituendo al numeratore, i termini di grado $0$ e $1$ si cancellano:</p>
<p>$$e^x - 1 - x = \\left(1 + x + \\frac{x^2}{2} + o(x^2)\\right) - 1 - x = \\frac{x^2}{2} + o(x^2)$$</p>
<p>Dunque</p>
<p>$$\\frac{e^x - 1 - x}{x^2} = \\frac{\\frac{x^2}{2} + o(x^2)}{x^2} = \\frac{1}{2} + \\frac{o(x^2)}{x^2}$$</p>
<p>e poiché $\\frac{o(x^2)}{x^2} \\to 0$ per definizione di $o$-piccolo,</p>
<p>$$\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2} = \\frac{1}{2}$$</p>
<p><strong>Osservazione.</strong> L'ordine $2$ era quello necessario: con $e^x = 1 + x + o(x)$ si otteneva $\\frac{o(x)}{x^2}$, ancora indeterminato.</p>`
      },
      {
        id: "s35-scritto3",
        type: "esercizio",
        title: "Scritto 3 — Limite con arcoseno e seno",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare</p>
<p>$$\\lim_{x \\to 0} \\frac{\\arcsin(x) - \\sin(x)}{x^3}$$</p>`,
        solution: `<p>Il denominatore è un infinitesimo di ordine $3$, quindi sviluppiamo il numeratore fino a $o(x^3)$. Dalla lezione:</p>
<p>$$\\arcsin(x) = x + \\frac{x^3}{6} + o(x^3), \\qquad \\sin(x) = x - \\frac{x^3}{6} + o(x^3)$$</p>
<p>Dunque</p>
<p>$$\\begin{aligned}
\\arcsin(x) - \\sin(x) &= \\left(x + \\frac{x^3}{6}\\right) - \\left(x - \\frac{x^3}{6}\\right) + o(x^3) \\\\
&= (x - x) + \\left(\\frac{1}{6} + \\frac{1}{6}\\right)x^3 + o(x^3) = \\frac{x^3}{3} + o(x^3)
\\end{aligned}$$</p>
<p>I termini di primo grado si cancellano, ma la parte principale di ordine $3$ sopravvive: l'ordine di sviluppo scelto era dunque sufficiente. Perciò</p>
<p>$$\\lim_{x \\to 0} \\frac{\\frac{1}{3}x^3 + o(x^3)}{x^3} = \\frac{1}{3}$$</p>`
      },
      {
        id: "s35-scritto4",
        type: "esercizio",
        title: "Scritto 4 — Sviluppo di 1/(1−x) e verifica diretta del resto",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Sia $f(x) = \\dfrac{1}{1-x}$. Calcolare $f^{(k)}(0)$ per ogni $k \\in \\mathbb{N}$, scrivere il polinomio di Maclaurin $T_n$ di ordine $n$ e verificare direttamente che $f(x) - T_n(x) = o(x^n)$ per $x \\to 0$.</p>`,
        solution: `<p><strong>Dominio.</strong> La funzione è definita e derivabile infinite volte su $(-\\infty, 1)$, intervallo che contiene $x_0 = 0$ (il punto $x = 1$ è escluso perché annulla il denominatore).</p>
<p><strong>Derivate.</strong> Da $f(x) = (1-x)^{-1}$ si ottiene $f'(x) = (1-x)^{-2}$, $f''(x) = 2(1-x)^{-3}$, $f'''(x) = 6(1-x)^{-4}$ e, per induzione,</p>
<p>$$f^{(k)}(x) = \\frac{k!}{(1-x)^{k+1}} \\quad \\Rightarrow \\quad f^{(k)}(0) = k!$$</p>
<p>Infatti, se $f^{(k)}(x) = k!(1-x)^{-(k+1)}$, derivando si ottiene $f^{(k+1)}(x) = k!(k+1)(1-x)^{-(k+2)} = (k+1)!(1-x)^{-(k+2)}$.</p>
<p><strong>Polinomio di Maclaurin.</strong></p>
<p>$$T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(0)}{k!}x^k = \\sum_{k=0}^{n} \\frac{k!}{k!}x^k = \\sum_{k=0}^{n} x^k = 1 + x + x^2 + \\dots + x^n$$</p>
<p><strong>Verifica del resto.</strong> Per $x \\neq 1$ vale l'identità della somma geometrica $\\sum_{k=0}^{n} x^k = \\frac{1-x^{n+1}}{1-x}$, quindi</p>
<p>$$f(x) - T_n(x) = \\frac{1}{1-x} - \\frac{1-x^{n+1}}{1-x} = \\frac{x^{n+1}}{1-x}$$</p>
<p>da cui</p>
<p>$$\\lim_{x \\to 0} \\frac{f(x) - T_n(x)}{x^n} = \\lim_{x \\to 0} \\frac{x}{1-x} = 0$$</p>
<p>cioè $f(x) - T_n(x) = o(x^n)$ e</p>
<p>$$\\frac{1}{1-x} = 1 + x + x^2 + \\dots + x^n + o(x^n) \\qquad (x \\to 0)$$</p>
<p>Per l'unicità del polinomio di Taylor, questo è l'unico polinomio di grado $\\le n$ con tale proprietà.</p>`
      }
    ],

    oral_cards: [
      {
        type: "definizione",
        front: "Enuncia il Teorema di Taylor con resto di Peano (ipotesi e tesi).",
        back: "Sia $f: I \\to \\mathbb{R}$ con $I$ intervallo e $x_0 \\in I$. Se $f$ è derivabile $n-1$ volte in $I$ ed è derivabile $n$ volte in $x_0$, allora esiste un <strong>unico</strong> polinomio $T_n$ di grado $\\le n$ tale che $f(x) = T_n(x) + o((x-x_0)^n)$ per $x \\to x_0$, e vale $T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$ (con $f^{(0)}(x_0) = f(x_0)$)."
      },
      {
        type: "definizione",
        front: "Che cosa significa esattamente $r(x) = o(x^n)$ per $x \\to 0$?",
        back: "Significa, per definizione, che $\\lim_{x \\to 0} \\frac{r(x)}{x^n} = 0$, cioè che $r(x)$ tende a zero più rapidamente di $x^n$. Esempio: $x^3 = o(x^2)$ perché $\\frac{x^3}{x^2} = x \\to 0$. Attenzione: $o(x^n)$ è un simbolo di <strong>classe</strong>, non una funzione specifica."
      },
      {
        type: "formula",
        front: "Scrivi gli sviluppi di Maclaurin di $e^x$, $\\sin x$ e $\\cos x$ con il resto più preciso.",
        back: "$e^x = \\sum_{k=0}^{n} \\frac{x^k}{k!} + o(x^n)$; &nbsp; $\\sin(x) = \\sum_{k=0}^{n} \\frac{(-1)^k}{(2k+1)!}x^{2k+1} + o(x^{2n+2})$; &nbsp; $\\cos(x) = \\sum_{k=0}^{n} \\frac{(-1)^k}{(2k)!}x^{2k} + o(x^{2n+1})$."
      },
      {
        type: "domanda",
        front: "Perché per il seno si può scrivere il resto come $o(x^{2n+2})$ e non solo $o(x^{2n+1})$?",
        back: "Perché il coefficiente del termine di grado $2n+2$ è nullo (il seno è dispari, le derivate di ordine pari si annullano in $0$): il primo termine trascurato non nullo è di grado $2n+3$. La scrittura più precisa è lecita <strong>solo</strong> grazie a questo annullamento; per una funzione generica non lo è."
      },
      {
        type: "tranello",
        front: "Se $m \\gt n$, vale $o(x^m) = o(x^n)$. Vale anche il viceversa?",
        back: "No. L'implicazione va solo nel verso «ordine superiore ⟹ ordine inferiore». Controesempio: $r(x) = x^{n+1}$ è $o(x^n)$ perché $\\frac{x^{n+1}}{x^n} = x \\to 0$, ma non è $o(x^{n+1})$ perché $\\frac{x^{n+1}}{x^{n+1}} = 1 \\not\\to 0$. Dire $o(x^m)$ con $m$ più grande è un'informazione strettamente più forte."
      },
      {
        type: "domanda",
        front: "Il grado del polinomio di Taylor è sempre uguale all'ordine dello sviluppo?",
        back: "No: il teorema garantisce soltanto che il grado è <strong>minore o uguale</strong> a $n$. Per $\\sin(x)$ con $n=4$ si ha $T_4(x) = x - \\frac{x^3}{6}$, che ha grado $3$, perché il coefficiente di grado $4$ è nullo. Il polinomio di ordine 3 e quello di ordine 4 del seno coincidono."
      },
      {
        type: "dimostrazione",
        front: "Perché lo sviluppo di Maclaurin di una funzione dispari contiene solo potenze dispari?",
        back: "La derivata di una funzione dispari è pari e viceversa (si deriva l'identità $f(-x) = -f(x)$). Per induzione, se $f$ è dispari allora $f^{(k)}$ è dispari per ogni $k$ pari. Ma una funzione dispari definita in $0$ soddisfa $g(0) = -g(0)$, cioè $g(0) = 0$: quindi $f^{(k)}(0) = 0$ per $k$ pari e nello sviluppo sopravvivono solo le potenze dispari."
      },
      {
        type: "domanda",
        front: "Come si sceglie l'ordine a cui sviluppare per calcolare un limite?",
        back: "Si guarda l'ordine di infinitesimo del denominatore e si sviluppa il numeratore in modo da ottenere <strong>informazioni sufficienti per il confronto</strong>. Se tutti i termini calcolati si cancellano e resta solo un $o$-piccolo, l'ordine era troppo basso e bisogna sviluppare più in profondità. Il professore avverte: se vi ritrovate un o-piccolo diviso una potenza di $x$ e non riuscite a confrontare, probabilmente avete «mangiato» dei termini che andavano conservati."
      },
      {
        type: "tranello",
        front: "Nel limite $\\lim_{x\\to 0}\\frac{\\sin x + x^2 - xe^x}{x^3}$, cosa succede fermandosi a $o(x^2)$?",
        back: "Il numeratore diventa $(x + o(x^2)) + x^2 - (x + x^2 + o(x^2)) = o(x^2)$: tutti i termini calcolati si cancellano. Il limite assume la forma $\\lim_{x\\to 0}\\frac{o(x^2)}{x^3}$, <strong>ancora indeterminata</strong>: $o(x^2)$ non dice nulla sul confronto con $x^3$. Serve l'ordine $3$, e il limite vale $-\\frac{2}{3}$."
      },
      {
        type: "formula",
        front: "Calcola $\\lim_{x \\to 0} \\frac{x - \\sin x}{x^3}$ con gli sviluppi.",
        back: "Con $\\sin x = x - \\frac{x^3}{6} + o(x^3)$ il numeratore è $\\frac{x^3}{6} + o(x^3)$, quindi $\\lim_{x\\to 0}\\left(\\frac{1}{6} + \\frac{o(x^3)}{x^3}\\right) = \\frac{1}{6}$. Con lo sviluppo al primo ordine ($\\sin x = x + o(x)$) si otterrebbe $\\frac{o(x)}{x^3}$, indeterminato."
      },
      {
        type: "domanda",
        front: "Come si ricava lo sviluppo di $\\arcsin(x)$ al terzo ordine senza memorizzare la formula generale?",
        back: "Si calcolano le derivate in $0$: $f(0)=0$, $f'(x) = (1-x^2)^{-1/2}$ dà $f'(0)=1$, $f''(x) = x(1-x^2)^{-3/2}$ dà $f''(0)=0$, $f'''(x) = (1-x^2)^{-3/2} + 3x^2(1-x^2)^{-5/2}$ dà $f'''(0)=1$. Quindi $\\arcsin(x) = x + \\frac{1}{6}x^3 + o(x^3)$. Il professore consiglia proprio questa strada, perché la formula generale dell'arcoseno è scomoda da ricordare."
      },
      {
        type: "formula",
        front: "Quali sono le tre regole di calcolo sui resti usate costantemente negli esercizi?",
        back: "1) $-o(x^n) = o(x^n)$ (il segno non altera l'ordine); 2) $o(x^n) + o(x^n) = o(x^n)$ (somma di resti dello stesso ordine); 3) se $m \\gt n$ allora $o(x^m) = o(x^n)$ (un resto di ordine superiore è anche di ordine inferiore, non viceversa). Tutte seguono direttamente dalla definizione come limite del rapporto."
      }
    ]
};

