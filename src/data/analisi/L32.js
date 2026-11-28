const LESSON = {
    id: "L32", date: "Lezione 33 — 16 Nov 2026",
    title: "Il Teorema di De L'Hôpital e la Formula di Taylor",
    abstract: "Introduciamo il teorema di De L'Hôpital per le forme indeterminate $\\frac{0}{0}$ e $\\frac{\\infty}{\\infty}$: prima l'idea intuitiva via sviluppi al primo ordine, poi l'enunciato generale, le trappole e il confronto con gli sviluppi di Taylor. Lo usiamo quindi come strumento teorico per stimare il resto di Taylor e per dimostrare la formula di Taylor con resto di Peano al secondo ordine (la parabola osculatrice).",

    sections: [
      {
        id: "s32-perche-ora",
        type: "section",
        title: "Perché questo teorema solo adesso",
        icon: "🗣️",
        content: `<p>In questa lezione introduciamo un teorema che, sotto certe condizioni, permette di calcolare limiti di forme indeterminate del tipo $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$ in modo alternativo rispetto agli strumenti visti finora.</p>`,
        quote: {
          text: "Sembra una cosa utile, ma il motivo per cui non ve l'ho detto fino ad adesso è che è un teorema che, finché i limiti sono estremamente semplici, può aiutare. Dopodiché, finisce la sua utilità. Cioè, è più pieno di trappole che di vantaggi. Ve lo racconto perché ci serve per dimostrare il teorema di Taylor, però l'idea è un po' questa.",
          src: "Nota del Prof."
        },
        extra_content: `<p>Teniamo quindi a mente la gerarchia d'uso: <strong>gli sviluppi di Taylor restano lo strumento di prima scelta negli esercizi</strong>; De L'Hôpital serve per limiti molto semplici e, soprattutto, come <strong>strumento teorico</strong> per studiare il resto di Taylor.</p>`
      },

      {
        id: "s32-idea-intuitiva",
        type: "section",
        title: "Idea intuitiva del teorema",
        icon: "💡",
        content: `<p>Partiamo da un'osservazione per capire l'idea di fondo. Supponiamo di avere due funzioni $f$ e $g$ <strong>derivabili in un punto $x_0$</strong>, con $f(x_0) = 0$ e $g(x_0) = 0$. Ci chiediamo quale sia il valore del limite</p>
<p>$$\\lim_{x \\to x_0} \\frac{f(x)}{g(x)}$$</p>
<p>Poiché le funzioni derivabili sono anche continue, quando $x \\to x_0$ abbiamo $f(x) \\to f(x_0) = 0$ e $g(x) \\to g(x_0) = 0$: ci troviamo di fronte a una forma indeterminata del tipo $\\frac{0}{0}$.</p>`,
        subsections: [
          {
            subtitle: "Il conto con gli sviluppi al primo ordine",
            content: `<p>Essendo $f$ e $g$ derivabili in $x_0$, possiamo scriverne lo sviluppo asintotico al primo ordine:</p>
<p>$$f(x) = f(x_0) + f'(x_0)(x - x_0) + o(x - x_0)$$</p>
<p>$$g(x) = g(x_0) + g'(x_0)(x - x_0) + o(x - x_0)$$</p>
<p>Dato che per ipotesi $f(x_0) = 0$ e $g(x_0) = 0$, le espressioni si semplificano in</p>
<p>$$f(x) = f'(x_0)(x - x_0) + o(x - x_0), \\qquad g(x) = g'(x_0)(x - x_0) + o(x - x_0)$$</p>
<p>Sostituiamo nel limite:</p>
<p>$$\\lim_{x \\to x_0} \\frac{f'(x_0)(x - x_0) + o(x - x_0)}{g'(x_0)(x - x_0) + o(x - x_0)}$$</p>
<p>Mettiamo in evidenza il termine $(x - x_0)$ sia al numeratore che al denominatore:</p>
<p>$$\\lim_{x \\to x_0} \\frac{(x - x_0)\\left[ f'(x_0) + \\frac{o(x - x_0)}{x - x_0} \\right]}{(x - x_0)\\left[ g'(x_0) + \\frac{o(x - x_0)}{x - x_0} \\right]} = \\lim_{x \\to x_0} \\frac{(x - x_0)\\,[f'(x_0) + o(1)]}{(x - x_0)\\,[g'(x_0) + o(1)]} = \\frac{f'(x_0)}{g'(x_0)}$$</p>
<p>I termini $o(1)$ tendono a zero per $x \\to x_0$. Questo ragionamento intuitivo ci suggerisce che, in questo caso specifico e <strong>purché sia $g'(x_0) \\neq 0$</strong> (altrimenti la divisione per $g'(x_0) + o(1)$ non è lecita e il rapporto può non avere limite finito), il limite del rapporto tra le funzioni è uguale al rapporto tra le loro derivate calcolate nel punto.</p>`
          },
          {
            subtitle: "Lettura geometrica",
            content: `<p>Vale la pena tradurre il conto precedente in un'immagine mentale. Vicino a $x_0$ il grafico di $f$ è indistinguibile dalla sua retta tangente, che passa per il punto $(x_0, 0)$ e ha pendenza $f'(x_0)$; lo stesso vale per $g$, la cui tangente passa per lo <strong>stesso</strong> punto $(x_0, 0)$ con pendenza $g'(x_0)$.</p>
<p>Entrambi i grafici, dunque, "escono" dallo stesso punto dell'asse delle ascisse, e l'unica informazione che distingue il loro comportamento infinitesimo è <strong>la pendenza</strong>. Il rapporto $f(x)/g(x)$ è allora, a meno di errori trascurabili, il rapporto tra due quantità proporzionali a $(x-x_0)$: il fattore $(x-x_0)$ si cancella e sopravvive soltanto il rapporto delle pendenze $f'(x_0)/g'(x_0)$.</p>`
          }
        ],
        formulas: [
          { label: "Idea di fondo (caso derivabile in $x_0$)", latex: "\\lim_{x \\to x_0} \\frac{f(x)}{g(x)} = \\frac{f'(x_0)}{g'(x_0)}, \\qquad f(x_0)=g(x_0)=0,\\ g'(x_0) \\neq 0" }
        ],
        table_compare: {
          headers: ["$x$", "$f(x) = e^x - 1$", "$g(x) = \\sin(2x)$", "$f(x)/g(x)$"],
          rows: [
            ["0.1", "0.1051709", "0.1986693", "0.529368"],
            ["0.01", "0.0100502", "0.0199987", "0.502542"],
            ["0.001", "0.0010005", "0.0020000", "0.500250"]
          ]
        },
        extra_content: `<p><em>Verifica numerica dell'idea intuitiva (esempio illustrativo).</em> Con $f(x) = e^x - 1$ e $g(x) = \\sin(2x)$ si ha $f(0)=g(0)=0$, $f'(0) = 1$ e $g'(0) = 2$: la tabella mostra che il rapporto $f(x)/g(x)$ si avvicina al rapporto delle pendenze $f'(0)/g'(0) = 0.5$ man mano che $x$ si avvicina a $0$.</p>
<p><strong>Attenzione:</strong> questo risultato vale <strong>se il limite del rapporto delle derivate esiste</strong>. Se tale limite non esiste, non possiamo concludere nulla sul limite originale. L'argomentazione appena vista è inoltre un caso molto particolare, in cui le funzioni sono derivabili proprio nel punto $x_0$: il teorema di De L'Hôpital generalizza questa idea a un contesto più ampio.</p>`
      },

      {
        id: "s32-teorema",
        type: "section",
        title: "Il Teorema di De L'Hôpital",
        icon: "📐",
        content: `<p>Enunciamo ora il teorema in una forma più generale e rigorosa. La dimostrazione formale viene qui omessa.</p>
<p><strong>Teorema (di De L'Hôpital).</strong> Siano $f, g \\colon (a, b) \\to \\mathbb{R}$ due funzioni.</p>`,
        subsections: [
          {
            subtitle: "Ipotesi",
            content: `<p><strong>1.</strong> $f$ e $g$ sono derivabili in $(a, b)$. L'intervallo può essere illimitato (cioè $a = -\\infty$ oppure $b = +\\infty$).</p>
<p><strong>2.</strong> Si verifica una delle due condizioni per $x \\to a^+$:</p>
<p>&nbsp;&nbsp;• <strong>Forma $\\frac{0}{0}$:</strong> $\\displaystyle \\lim_{x \\to a^+} f(x) = 0$ e $\\displaystyle \\lim_{x \\to a^+} g(x) = 0$.</p>
<p>&nbsp;&nbsp;• <strong>Forma $\\frac{\\infty}{\\infty}$:</strong> $\\displaystyle \\lim_{x \\to a^+} f(x) = \\pm\\infty$ e $\\displaystyle \\lim_{x \\to a^+} g(x) = \\pm\\infty$.</p>
<p><strong>3.</strong> $g'(x) \\neq 0$ in un <strong>intorno destro</strong> di $a$ (contenuto in $(a,b)$) — l'intorno è destro perché il limite che ci interessa è per $x \\to a^+$.</p>
<p><strong>4.</strong> Esiste (finito o infinito) il limite del rapporto delle derivate:</p>
<p>$$\\lim_{x \\to a^+} \\frac{f'(x)}{g'(x)} = L \\in \\mathbb{R} \\cup \\{\\pm\\infty\\}$$</p>`
          },
          {
            subtitle: "Tesi",
            content: `<p>Allora esiste anche il limite del rapporto tra le funzioni, e vale</p>
<p>$$\\lim_{x \\to a^+} \\frac{f(x)}{g(x)} = L$$</p>`
          },
          {
            subtitle: "Osservazioni sull'enunciato",
            content: `<p>La dimostrazione rigorosa <strong>non</strong> si riduce al calcolo intuitivo della sezione precedente (che usava la derivabilità <em>nel</em> punto e il valore $f(x_0)=g(x_0)=0$): essa si basa sul <strong>teorema di Cauchy</strong>, cioè sulla versione "a due funzioni" del teorema di Lagrange. La dimostrazione completa verrà presentata nelle lezioni successive; qui ci interessa soprattutto saperlo usare e, più avanti, applicarlo allo studio del resto di Taylor.</p>
<p>Il teorema vale analogamente per $x \\to b^-$, oppure per $x \\to x_0$ con $x_0 \\in (a,b)$, considerando il limite da destra, da sinistra o bilatero. La condizione fondamentale è che, <strong>se</strong> esiste il limite del rapporto delle derivate, <strong>allora</strong> esso coincide con il limite del rapporto delle funzioni.</p>`
          }
        ],
        formulas: [
          { label: "Tesi di De L'Hôpital", latex: "\\lim_{x \\to a^+} \\frac{f(x)}{g(x)} = \\lim_{x \\to a^+} \\frac{f'(x)}{g'(x)} = L" }
        ]
      },

      {
        id: "s32-schema-operativo",
        type: "note_box",
        title: "Schema operativo: i quattro controlli",
        icon: "🧭",
        content: `<p>Prima di scrivere "per De L'Hôpital...", conviene percorrere questa lista di controlli. Il punto in cui si annidano gli errori più frequenti è il <strong>passo 4</strong>.</p>`,
        table_compare: {
          headers: ["Passo", "Che cosa verificare", "Se la verifica fallisce"],
          rows: [
            ["1", "Il rapporto $f/g$ è nella forma $\\frac{0}{0}$ oppure $\\frac{\\infty}{\\infty}$ per $x \\to x_0$?", "Il teorema non si applica: il limite va calcolato per sostituzione o con altri strumenti."],
            ["2", "$f$ e $g$ sono derivabili in un intorno di $x_0$ (eventualmente privato di $x_0$)?", "Il teorema non si applica."],
            ["3", "$g'(x) \\neq 0$ in quell'intorno?", "Il teorema non si applica."],
            ["4", "Esiste $\\displaystyle \\lim_{x \\to x_0} \\frac{f'(x)}{g'(x)}$?", "Non si può concludere nulla sul limite di partenza: serve un metodo alternativo (Taylor, carabinieri, ...)."],
            ["5", "Conclusione: $\\displaystyle \\lim_{x \\to x_0} \\frac{f(x)}{g(x)} = \\lim_{x \\to x_0} \\frac{f'(x)}{g'(x)}$", "—"]
          ]
        }
      },

      {
        id: "s32-esempi",
        type: "section",
        title: "Esempi di applicazione",
        icon: "✦",
        content: `<p>Due limiti notevoli già noti, riletti con il nuovo strumento.</p>`,
        subsections: [
          {
            subtitle: "Limite notevole $\\sin(x)/x$",
            content: `<p>$$\\lim_{x \\to 0} \\frac{\\sin(x)}{x}$$</p>
<p>Siamo in una forma indeterminata $\\frac{0}{0}$. Le funzioni sono derivabili e la derivata del denominatore ($1$) è non nulla. Verifichiamo se esiste il limite del rapporto delle derivate:</p>
<p>$$\\lim_{x \\to 0} \\frac{\\frac{d}{dx}(\\sin x)}{\\frac{d}{dx}(x)} = \\lim_{x \\to 0} \\frac{\\cos x}{1} = 1$$</p>
<p>Poiché il limite delle derivate esiste e vale $1$, per il teorema di De L'Hôpital anche il limite originale vale $1$.</p>`
          },
          {
            subtitle: "Limite notevole $\\log(x)/x$",
            content: `<p>$$\\lim_{x \\to +\\infty} \\frac{\\log(x)}{x}$$</p>
<p>Questa è una forma indeterminata $\\frac{\\infty}{\\infty}$. Applichiamo il teorema:</p>
<p>$$\\lim_{x \\to +\\infty} \\frac{\\frac{d}{dx}(\\log x)}{\\frac{d}{dx}(x)} = \\lim_{x \\to +\\infty} \\frac{1/x}{1} = 0$$</p>
<p>Dato che il limite del rapporto delle derivate esiste e vale $0$, concludiamo che</p>
<p>$$\\lim_{x \\to +\\infty} \\frac{\\log(x)}{x} = 0$$</p>`
          }
        ]
      },

      {
        id: "s32-trappola",
        type: "alert_box",
        title: "Errore comune: applicare il teorema senza le ipotesi",
        icon: "⚠️",
        content: `<p>Consideriamo il limite</p>
<p>$$\\lim_{x \\to +\\infty} \\frac{\\sin(x)}{x}$$</p>
<p>Questo limite vale $0$, come si può dimostrare con il teorema dei carabinieri (prodotto tra una funzione limitata, $\\sin(x)$, e una infinitesima, $1/x$).</p>
<p>Tuttavia <strong>non è una forma indeterminata</strong> ai sensi del teorema di De L'Hôpital, poiché il numeratore non tende né a $0$ né a $\\infty$. Se provassimo ad applicare il teorema (erroneamente):</p>
<p>$$\\lim_{x \\to +\\infty} \\frac{\\frac{d}{dx}(\\sin x)}{\\frac{d}{dx}(x)} = \\lim_{x \\to +\\infty} \\frac{\\cos x}{1}$$</p>
<p>Questo limite <strong>non esiste</strong>. L'errore sta nel concludere che, poiché il limite delle derivate non esiste, allora non esiste neanche il limite originale. <strong>Il teorema non afferma questo:</strong> garantisce l'uguaglianza solo <em>se</em> il limite delle derivate esiste.</p>`
      },

      {
        id: "s32-confronto",
        type: "section",
        title: "De L'Hôpital contro gli sviluppi di Taylor",
        icon: "⚖️",
        content: `<p>Il teorema è potente, ma la sua applicazione richiede cautela. Conviene confrontarlo con lo strumento che useremo di norma negli esercizi.</p>`,
        table_compare: {
          headers: ["Aspetto", "De L'Hôpital", "Sviluppi di Taylor"],
          rows: [
            ["Informazione prodotta", "Solo il valore del limite", "L'ordine di infinitesimo e il coefficiente principale"],
            ["Costo del calcolo", "Derivate successive di numeratore e denominatore (spesso sempre più complicate)", "Sviluppo troncato all'ordine necessario, poi confronto di potenze"],
            ["Verifiche richieste", "Forma indeterminata, derivabilità, $g' \\neq 0$, esistenza del limite di $f'/g'$", "Correttezza dell'ordine di troncamento"],
            ["Se il metodo \"fallisce\"", "Non si conclude nulla (il limite può comunque esistere)", "Basta spingere lo sviluppo a un ordine superiore"],
            ["Uso tipico", "Limiti molto semplici; strumento teorico (resto di Taylor)", "Strategia di prima scelta negli esercizi"]
          ]
        },
        extra_content: `<p>I due esercizi svolti che seguono mostrano i due approcci in azione sullo stesso limite.</p>`
      },

      {
        id: "s32-es-svolto-1",
        type: "esercizio_svolto",
        title: "Esercizio svolto — De L'Hôpital vs Sviluppi di Taylor",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare il limite</p>
<p>$$\\lim_{x \\to 0} \\frac{\\arctan(x^5)}{(\\arctan x)^5}$$</p>`,
        steps: [
          `<strong>Metodo 1: Sviluppi di Taylor (consigliato).</strong> Ricordando che $\\arctan(u) \\sim u$ per $u \\to 0$: al numeratore $\\arctan(x^5) \\sim x^5$ poiché $x^5 \\to 0$; al denominatore $(\\arctan x)^5 \\sim x^5$.`,
          `Il limite diventa $\\displaystyle \\lim_{x \\to 0} \\frac{x^5}{x^5} = 1$. Il calcolo è immediato.`,
          `<strong>Metodo 2: Teorema di De L'Hôpital.</strong> Siamo in una forma $\\frac{0}{0}$. Applichiamo il teorema: $$\\lim_{x \\to 0} \\frac{\\frac{d}{dx}\\big(\\arctan(x^5)\\big)}{\\frac{d}{dx}\\big((\\arctan x)^5\\big)} = \\lim_{x \\to 0} \\frac{\\frac{1}{1+(x^5)^2} \\cdot 5x^4}{5(\\arctan x)^4 \\cdot \\frac{1}{1+x^2}}$$`,
          `Riordinando i fattori: $$\\lim_{x \\to 0} \\frac{5x^4}{1+x^{10}} \\cdot \\frac{1+x^2}{5(\\arctan x)^4} = \\lim_{x \\to 0} \\left(\\frac{x}{\\arctan x}\\right)^4 \\cdot \\frac{1+x^2}{1+x^{10}}$$`,
          `Il termine $\\frac{1+x^2}{1+x^{10}} \\to 1$. Resta da calcolare $\\lim_{x \\to 0} \\left(\\frac{x}{\\arctan x}\\right)^4$: il limite della base è ancora una forma $\\frac{0}{0}$.`,
          `Applichiamo di nuovo De L'Hôpital a $\\frac{x}{\\arctan x}$: $$\\lim_{x \\to 0} \\frac{\\frac{d}{dx}(x)}{\\frac{d}{dx}(\\arctan x)} = \\lim_{x \\to 0} \\frac{1}{\\frac{1}{1+x^2}} = 1$$`,
          `Quindi il limite originale è $1^4 \\cdot 1 = 1$. Il risultato è corretto, ma il procedimento è stato <strong>molto più lungo e complesso</strong>.`
        ]
      },

      {
        id: "s32-es-svolto-2",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Applicazioni ripetute di De L'Hôpital",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare il limite</p>
<p>$$\\lim_{x \\to 0} \\frac{x - \\sin(x)}{x^3}$$</p>`,
        steps: [
          `<strong>Metodo 1: Teorema di De L'Hôpital.</strong> Siamo in una forma $\\frac{0}{0}$.`,
          `<strong>Prima applicazione:</strong> $\\displaystyle \\lim_{x \\to 0} \\frac{1 - \\cos(x)}{3x^2}$. Siamo ancora in una forma $\\frac{0}{0}$.`,
          `<strong>Seconda applicazione:</strong> $\\displaystyle \\lim_{x \\to 0} \\frac{\\sin(x)}{6x}$. Ancora $\\frac{0}{0}$.`,
          `<strong>Terza applicazione:</strong> $\\displaystyle \\lim_{x \\to 0} \\frac{\\cos(x)}{6} = \\frac{1}{6}$. Il risultato è $\\frac{1}{6}$.`,
          `<strong>Metodo 2: Sviluppi di Taylor (consigliato).</strong> Sviluppiamo $\\sin(x)$ almeno fino al terzo ordine: $\\sin(x) = x - \\frac{x^3}{6} + o(x^4)$.`,
          `Sostituiamo nel numeratore: $$x - \\sin(x) = x - \\left(x - \\frac{x^3}{6} + o(x^4)\\right) = \\frac{x^3}{6} - o(x^4) \\sim \\frac{x^3}{6}$$`,
          `Il limite diventa $\\displaystyle \\lim_{x \\to 0} \\frac{\\frac{x^3}{6}}{x^3} = \\frac{1}{6}$. Ancora una volta, gli sviluppi di Taylor si rivelano più efficienti.`
        ]
      },

      {
        id: "s32-resto-taylor",
        type: "section",
        title: "Applicazione agli sviluppi di Taylor: lo studio del resto",
        icon: "🔍",
        content: `<p>Il teorema di De L'Hôpital, sebbene spesso meno pratico degli sviluppi di Taylor per il calcolo dei limiti, è uno <strong>strumento teorico fondamentale</strong>. Lo useremo per ottenere una forma più precisa del resto nello sviluppo di Taylor.</p>
<p>Ricordiamo la formula di Taylor con resto di Peano:</p>
<p>$$f(x) = P_n(x) + o\\big((x-x_0)^n\\big)$$</p>
<p>dove $P_n(x) = \\sum_{k=0}^n \\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$ è il polinomio di Taylor di grado $n$. Il termine di resto, $R_n(x) = f(x) - P_n(x)$, è un $o\\big((x-x_0)^n\\big)$, il che significa</p>
<p>$$\\lim_{x \\to x_0} \\frac{R_n(x)}{(x-x_0)^n} = 0$$</p>
<p>Vogliamo ora studiare il comportamento del resto in modo <strong>più dettagliato</strong>, analizzando il limite</p>
<p>$$\\lim_{x \\to x_0} \\frac{R_n(x)}{(x-x_0)^{n+1}}$$</p>`,
        subsections: [
          {
            subtitle: "Le derivate del resto",
            content: `<p>Prima di applicare il teorema, scriviamo <em>esplicitamente</em> le derivate successive di $R_n$: sono queste a far funzionare la catena di applicazioni di De L'Hôpital, e tenerle sotto gli occhi evita di dover indovinare il pattern.</p>
<p>Derivando $j$ volte ($0 \\le j \\le n$) la relazione $R_n(x) = f(x) - P_n(x)$, e osservando che derivare $j$ volte il monomio $\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$ lo annulla se $k \\lt j$ e lo trasforma in $\\frac{f^{(k)}(x_0)}{(k-j)!}(x-x_0)^{k-j}$ se $k \\ge j$, otteniamo</p>
<p>$$R_n^{(j)}(x) = f^{(j)}(x) - \\sum_{k=j}^{n} \\frac{f^{(k)}(x_0)}{(k-j)!}(x-x_0)^{k-j}, \\qquad j = 0, 1, \\dots, n$$</p>
<p>In particolare, valutando in $x = x_0$ sopravvive solo il termine con $k = j$ (gli altri contengono una potenza positiva di $(x-x_0)$), e quindi</p>
<p>$$R_n^{(j)}(x_0) = f^{(j)}(x_0) - f^{(j)}(x_0) = 0, \\qquad j = 0, 1, \\dots, n$$</p>
<p>cioè <strong>il resto e le sue prime $n$ derivate si annullano in $x_0$</strong>:</p>
<p>$$R_n(x_0) = R_n'(x_0) = \\dots = R_n^{(n)}(x_0) = 0$$</p>
<p>Due casi particolari che useremo subito sono</p>
<p>$$R_n'(x) = f'(x) - \\sum_{k=1}^n \\frac{f^{(k)}(x_0)}{(k-1)!}(x-x_0)^{k-1}, \\qquad R_n^{(n)}(x) = f^{(n)}(x) - f^{(n)}(x_0)$$</p>
<p>(la seconda si ottiene ponendo $j = n$: la somma si riduce al solo termine $k = n$, che vale $f^{(n)}(x_0)$).</p>`
          },
          {
            subtitle: "La catena di applicazioni di De L'Hôpital",
            content: `<p>Il limite che vogliamo calcolare è una forma indeterminata $\\frac{0}{0}$, perché $R_n(x) \\to R_n(x_0) = 0$ e $(x-x_0)^{n+1} \\to 0$. Possiamo dunque applicare il teorema di De L'Hôpital ripetutamente, <strong>a condizione che $f$ sia derivabile $n+1$ volte in un intorno di $x_0$</strong>: solo così esistono le derivate $R_n^{(j)}$ con $j = 1, \\dots, n+1$ che compaiono nella catena.</p>
<p>Scriviamo allora la catena, esplicitando anche la terza applicazione e il passo generico:</p>
<p>$$\\lim_{x \\to x_0} \\frac{R_n(x)}{(x-x_0)^{n+1}} = \\lim_{x \\to x_0} \\frac{R_n'(x)}{(n+1)(x-x_0)^n} \\quad (\\text{1}^\\text{a}\\ \\text{appl.})$$</p>
<p>$$= \\lim_{x \\to x_0} \\frac{R_n''(x)}{(n+1)n(x-x_0)^{n-1}} \\quad (\\text{2}^\\text{a}\\ \\text{appl.})$$</p>
<p>$$= \\lim_{x \\to x_0} \\frac{R_n'''(x)}{(n+1)n(n-1)(x-x_0)^{n-2}} \\quad (\\text{3}^\\text{a}\\ \\text{appl.})$$</p>
<p>$$= \\lim_{x \\to x_0} \\frac{R_n^{(j)}(x)}{\\frac{(n+1)!}{(n+1-j)!}(x-x_0)^{n+1-j}} \\quad (j\\text{-esima appl.},\\ j \\le n+1)$$</p>
<p>$$= \\lim_{x \\to x_0} \\frac{R_n^{(n)}(x)}{(n+1)!\\,(x-x_0)} \\quad (n\\text{-esima appl.}) \\;=\\; \\lim_{x \\to x_0} \\frac{R_n^{(n+1)}(x)}{(n+1)!} \\quad ((n+1)\\text{-esima appl.})$$</p>
<p>Si noti la coerenza dei coefficienti: per $j = n$ il fattore è $\\frac{(n+1)!}{1!} = (n+1)!$ e l'esponente residuo è $1$; per $j = n+1$ il fattore è ancora $(n+1)!$ (si deriva $(n+1)!\\,(x-x_0)$ ottenendo $(n+1)!$) e il denominatore è costante.</p>`
          },
          {
            subtitle: "Il risultato: stima asintotica del resto",
            content: `<p>Ora calcoliamo $R_n^{(n+1)}(x)$. Avevamo trovato che la derivata $n$-esima del resto è $R_n^{(n)}(x) = f^{(n)}(x) - f^{(n)}(x_0)$. Derivando un'altra volta, e osservando che $f^{(n)}(x_0)$ è una costante, otteniamo</p>
<p>$$R_n^{(n+1)}(x) = f^{(n+1)}(x)$$</p>
<p>Sostituendo nel limite:</p>
<p>$$\\lim_{x \\to x_0} \\frac{R_n(x)}{(x-x_0)^{n+1}} = \\lim_{x \\to x_0} \\frac{f^{(n+1)}(x)}{(n+1)!}$$</p>
<p>Se la derivata $(n+1)$-esima $f^{(n+1)}$ è <strong>continua</strong> in $x_0$, allora il limite vale $\\frac{f^{(n+1)}(x_0)}{(n+1)!}$. Questo significa che, se $f^{(n+1)}(x_0) \\neq 0$:</p>
<p>$$\\frac{R_n(x)}{(x-x_0)^{n+1}} \\to \\frac{f^{(n+1)}(x_0)}{(n+1)!} \\quad \\Rightarrow \\quad R_n(x) \\sim \\frac{f^{(n+1)}(x_0)}{(n+1)!}(x-x_0)^{n+1}$$</p>
<p>Abbiamo quindi trovato il <strong>primo termine non nullo dello sviluppo del resto</strong>, che corrisponde al termine successivo della serie di Taylor. Questo risultato è il punto di partenza per la dimostrazione del Teorema di Taylor con il resto di Lagrange, che affronteremo nella prossima lezione.</p>`
          }
        ],
        formulas: [
          { label: "Derivate del resto nulle in $x_0$", latex: "R_n(x_0) = R_n'(x_0) = \\dots = R_n^{(n)}(x_0) = 0" },
          { label: "Passo generico della catena", latex: "\\lim_{x \\to x_0} \\frac{R_n(x)}{(x-x_0)^{n+1}} = \\lim_{x \\to x_0} \\frac{R_n^{(j)}(x)}{\\dfrac{(n+1)!}{(n+1-j)!}(x-x_0)^{n+1-j}}, \\qquad 1 \\le j \\le n+1" },
          { label: "Stima asintotica del resto", latex: "R_n(x) \\sim \\frac{f^{(n+1)}(x_0)}{(n+1)!}(x-x_0)^{n+1}" }
        ]
      },

      {
        id: "s32-pattern",
        type: "note_box",
        title: "Perché il pattern si ripete identico",
        icon: "🔁",
        content: `<p>Ogni applicazione del teorema produce sempre lo stesso tipo di trasformazione, e per questo i passaggi intermedi sono tutti uguali tra loro:</p>
<p>• al <strong>numeratore</strong> si deriva un'altra volta il resto, passando da $R_n^{(j)}$ a $R_n^{(j+1)}$;</p>
<p>• al <strong>denominatore</strong> si deriva una potenza: il grado scende di uno e compare un fattore moltiplicativo pari all'esponente precedente. Da $(n+1)(x-x_0)^n$ si passa a $(n+1)n(x-x_0)^{n-1}$, poi a $(n+1)n(n-1)(x-x_0)^{n-2}$, e così via;</p>
<p>• finché $j \\le n$ si ha $R_n^{(j)}(x_0) = 0$ e $(x-x_0)^{n+1-j} \\to 0$: siamo ancora in una forma $\\frac{0}{0}$ e le ipotesi del teorema sono di nuovo soddisfatte (la derivata del denominatore non si annulla per $x \\neq x_0$).</p>
<p>Dopo $j$ applicazioni, il coefficiente accumulato al denominatore è il prodotto $(n+1)n(n-1)\\cdots(n+2-j) = \\frac{(n+1)!}{(n+1-j)!}$ e l'esponente residuo è $n+1-j$. Il procedimento <strong>si arresta a $j = n+1$</strong>, quando il denominatore diventa una costante e l'indeterminazione scompare.</p>`
      },

      {
        id: "s32-esempi-resto",
        type: "section",
        title: "Esempi: il resto di $e^x$ e lo sviluppo del seno",
        icon: "🧪",
        content: `<p>Due letture concrete della stima appena ottenuta.</p>`,
        subsections: [
          {
            subtitle: "Esempio illustrativo: il resto di $e^x$ all'ordine 2",
            content: `<p>Prendiamo $f(x) = e^x$, $x_0 = 0$ e $n = 2$. Il polinomio di Taylor è $P_2(x) = 1 + x + \\frac{x^2}{2}$ e la formula appena ricavata prevede</p>
<p>$$R_2(x) = e^x - 1 - x - \\frac{x^2}{2} \\sim \\frac{f^{(3)}(0)}{3!}x^3 = \\frac{x^3}{6}$$</p>
<p>Verifichiamolo numericamente in $x = 0.1$:</p>
<p>$$e^{0.1} = 1.1051709\\ldots, \\qquad P_2(0.1) = 1.105, \\qquad R_2(0.1) \\approx 1.71 \\cdot 10^{-4}$$</p>
<p>mentre $\\frac{(0.1)^3}{6} \\approx 1.67 \\cdot 10^{-4}$: i due valori coincidono a meno di una quantità dell'ordine di $x^4$, come previsto.</p>`
          },
          {
            subtitle: "Sviluppo del seno all'ordine 3",
            content: `<p>Come applicazione di questa idea, possiamo usare De L'Hôpital per trovare lo sviluppo del seno a un ordine superiore. Sappiamo che $\\sin(x) = x + o(x)$ e vogliamo trovare il termine successivo. Abbiamo visto che</p>
<p>$$\\lim_{x \\to 0} \\frac{x - \\sin(x)}{x^3} = \\frac{1}{6}$$</p>
<p>Questo implica che $x - \\sin(x) - \\frac{1}{6}x^3 = o(x^3)$. Riordinando i termini:</p>
<p>$$\\sin(x) = x - \\frac{1}{6}x^3 + o(x^3)$$</p>
<p>Abbiamo così ricavato lo sviluppo di Taylor del seno all'ordine 3, utilizzando un limite calcolato con De L'Hôpital.</p>`
          }
        ],
        table_compare: {
          headers: ["$x$", "$\\sin(x)$", "errore di $x$", "errore di $x - \\frac{x^3}{6}$"],
          rows: [
            ["0.5", "0.4794255", "$2.06 \\cdot 10^{-2}$", "$2.59 \\cdot 10^{-4}$"],
            ["0.2", "0.1986693", "$1.33 \\cdot 10^{-3}$", "$2.67 \\cdot 10^{-6}$"],
            ["0.1", "0.0998334", "$1.67 \\cdot 10^{-4}$", "$8.33 \\cdot 10^{-8}$"]
          ]
        },
        extra_content: `<p><em>Qualità delle approssimazioni di $\\sin(x)$ vicino a $0$ (esempio illustrativo).</em> L'errore dell'approssimazione lineare $x$ si comporta come $x^3/6$ (si divide per circa $125$ passando da $x=0.5$ a $x=0.1$), mentre l'errore dell'approssimazione cubica $x - x^3/6$ si comporta come $x^5/120$ (si divide per circa $3000$): <strong>ogni termine in più dello sviluppo fa guadagnare un ordine di infinitesimo al resto</strong>, esattamente come afferma la stima $R_n(x) \\sim \\frac{f^{(n+1)}(x_0)}{(n+1)!}(x-x_0)^{n+1}$.</p>`
      },

      {
        id: "s32-coefficienti",
        type: "section",
        title: "I coefficienti di un polinomio e le sue derivate",
        icon: "🔢",
        content: `<p>Dopo aver visto come De L'Hôpital entri nella stima del resto, <strong>cambiamo prospettiva</strong>: lasciamo da parte il resto e costruiamo la formula di Taylor partendo dai coefficienti di un polinomio generico.</p>
<p>Consideriamo un generico polinomio e vediamo come i suoi coefficienti siano legati alle derivate del polinomio stesso calcolate in un punto specifico, per semplicità in $x=0$.</p>`,
        subsections: [
          {
            subtitle: "Un esempio di quarto grado",
            content: `<p>Sia dato il polinomio</p>
<p>$$P(x) = 1 + 3x + 4x^2 + 5x^3 + \\sqrt{2}\\,x^4$$</p>
<p>I suoi coefficienti, che indichiamo con $a_k$, sono $a_0 = 1$, $a_1 = 3$, $a_2 = 4$, $a_3 = 5$, $a_4 = \\sqrt{2}$. Calcoliamo il valore del polinomio e delle sue derivate successive in $x=0$.</p>
<p><strong>1. Valore del polinomio in 0.</strong> Tutti i termini con la $x$ si annullano e rimane solo il termine noto: $P(0) = 1 = a_0$. Quindi $a_0$ è semplicemente il valore del polinomio in $0$.</p>
<p><strong>2. Derivata prima in 0.</strong> $P'(x) = 3 + 8x + 15x^2 + 4\\sqrt{2}\\,x^3$, da cui $P'(0) = 3 = a_1$.</p>
<p><strong>3. Derivata seconda in 0.</strong> $P''(x) = 8 + 30x + 12\\sqrt{2}\\,x^2$, da cui $P''(0) = 8 = 2 \\cdot 4 = 2 \\cdot a_2$, cioè $a_2 = \\dfrac{P''(0)}{2} = \\dfrac{P''(0)}{2!}$.</p>
<p><strong>4. Derivate successive.</strong> $P'''(x) = 30 + 24\\sqrt{2}\\,x$ e in $x=0$ vale $P'''(0) = 30 = 6 \\cdot 5 = (3 \\cdot 2 \\cdot 1)\\cdot a_3 = 3!\\,a_3$, da cui $a_3 = \\dfrac{P'''(0)}{3!}$. Infine $P^{(4)}(x) = 24\\sqrt{2}$, costante, e $P^{(4)}(0) = 24\\sqrt{2} = (4\\cdot3\\cdot2\\cdot1)\\cdot\\sqrt{2} = 4!\\,a_4$, da cui $a_4 = \\dfrac{P^{(4)}(0)}{4!}$.</p>`
          },
          {
            subtitle: "Formula generale per i coefficienti",
            content: `<p>L'esempio precedente suggerisce una relazione generale tra i coefficienti di un polinomio $P(x) = \\sum_{k=0}^n a_k x^k$ e le sue derivate calcolate in $x=0$:</p>
<p>$$a_k = \\frac{P^{(k)}(0)}{k!}, \\qquad k = 0, 1, \\dots, n$$</p>
<p>(con la convenzione $P^{(0)}(x) = P(x)$). Il motivo è trasparente: derivando $k$ volte il monomio $a_k x^k$ si ottiene la costante $k!\\,a_k$, mentre tutti i monomi di grado inferiore a $k$ si annullano e tutti quelli di grado superiore contengono ancora un fattore $x$, che svanisce nella valutazione in $0$.</p>
<p>Più in generale, se scriviamo il polinomio nelle potenze di $(x-x_0)$, cioè $P(x) = \\sum_{k=0}^n a_k (x-x_0)^k$, lo stesso conto dà</p>
<p>$$a_k = \\frac{P^{(k)}(x_0)}{k!}$$</p>
<p>Questa formula è il <strong>cuore del teorema di Taylor</strong>: ci dice come costruire un polinomio che "assomigli" a una funzione data, facendo in modo che le sue derivate in un punto coincidano con quelle della funzione.</p>`
          }
        ],
        formulas: [
          { label: "Coefficienti e derivate", latex: "a_k = \\frac{P^{(k)}(x_0)}{k!}" }
        ]
      },

      {
        id: "s32-taylor-peano-2",
        type: "section",
        title: "Formula di Taylor con resto di Peano al secondo ordine",
        icon: "📈",
        content: `<p>L'idea fondamentale del teorema di Taylor è approssimare una funzione $f(x)$, sufficientemente regolare, con un polinomio in un intorno di un punto $x_0$. Abbiamo già visto il caso più semplice: l'approssimazione al primo ordine, che corrisponde alla retta tangente,</p>
<p>$$f(x) = f(x_0) + f'(x_0)(x-x_0) + o(x-x_0), \\qquad x \\to x_0$$</p>
<p>Ora vogliamo migliorare questa approssimazione usando polinomi di grado superiore.</p>
<p>Invece di fermarci alla retta tangente, cerchiamo un polinomio di secondo grado, il cui grafico è una parabola: quella parabola che meglio "aderisce" al grafico di $f$ vicino a $x_0$. Vogliamo cioè scrivere</p>
<p>$$f(x) = T_2(x) + o\\big((x-x_0)^2\\big), \\qquad x \\to x_0$$</p>
<p>con $T_2(x) = a_0 + a_1(x-x_0) + a_2(x-x_0)^2$, e determinare $a_0, a_1, a_2$ in termini di $f$ e delle sue derivate in $x_0$.</p>`,
        subsections: [
          {
            subtitle: "Enunciato",
            content: `<p><strong>Teorema (Formula di Taylor al secondo ordine).</strong> Sia $f: (a,b) \\to \\mathbb{R}$ una funzione e sia $x_0 \\in (a,b)$. Se $f$ è derivabile in $(a,b)$ ed è derivabile due volte nel punto $x_0$ (cioè la funzione $f'$ è derivabile in $x_0$), allora per $x \\to x_0$ vale</p>
<p>$$f(x) = f(x_0) + f'(x_0)(x-x_0) + \\frac{f''(x_0)}{2!}(x-x_0)^2 + o\\big((x-x_0)^2\\big)$$</p>`
          },
          {
            subtitle: "Lettura delle ipotesi",
            content: `<p>Le ipotesi sono di due tipi diversi e conviene tenerle ben distinte:</p>
<p>• $f$ è derivabile <em>in tutto</em> l'intervallo $(a,b)$: quindi $f'(x)$ è definita in un intorno di $x_0$, e questo ci permetterà di <strong>applicare De L'Hôpital una volta</strong>;</p>
<p>• $f$ è derivabile due volte <em>soltanto nel punto</em> $x_0$: esiste cioè il limite</p>
<p>$$f''(x_0) = \\lim_{x \\to x_0} \\frac{f'(x) - f'(x_0)}{x - x_0}$$</p>
<p>ma <strong>non</strong> si sta assumendo che $f''(x)$ esista per $x \\neq x_0$. Di conseguenza non potremo applicare De L'Hôpital una seconda volta: la derivata seconda la useremo solo attraverso la sua <em>definizione</em> come limite di rapporto incrementale di $f'$.</p>`
          },
          {
            subtitle: "La parabola osculatrice",
            content: `<p>Il polinomio</p>
<p>$$T_2(x) = f(x_0) + f'(x_0)(x-x_0) + \\frac{f''(x_0)}{2}(x-x_0)^2$$</p>
<p>è chiamato <strong>polinomio di Taylor di secondo grado</strong> di $f$ centrato in $x_0$. Notiamo che i primi due termini, $f(x_0) + f'(x_0)(x-x_0)$, costituiscono l'equazione della retta tangente. Il termine quadratico aggiunge una correzione che tiene conto della "curvatura" della funzione in $x_0$, data dalla derivata seconda. Per questo motivo la parabola $y = T_2(x)$ viene detta <strong>parabola osculatrice</strong> del grafico di $f$ in $x_0$.</p>`
          }
        ],
        formulas: [
          { label: "Taylor–Peano al secondo ordine", latex: "f(x) = f(x_0) + f'(x_0)(x-x_0) + \\frac{f''(x_0)}{2!}(x-x_0)^2 + o\\big((x-x_0)^2\\big)" }
        ]
      },

      {
        id: "s32-dimostrazione",
        type: "section",
        title: "Dimostrazione: come si determinano $a_0$, $a_1$, $a_2$",
        icon: "✍️",
        content: `<p>Dobbiamo dimostrare che esiste un unico polinomio di grado al più due $T_2(x) = a_0 + a_1(x-x_0) + a_2(x-x_0)^2$ tale che $f(x) - T_2(x) = o\\big((x-x_0)^2\\big)$, e che i suoi coefficienti sono proprio quelli indicati nel teorema. Per definizione di "o piccolo", la condizione equivale a</p>
<p>$$\\lim_{x \\to x_0} \\frac{f(x) - \\big( a_0 + a_1(x-x_0) + a_2(x-x_0)^2 \\big)}{(x-x_0)^2} = 0$$</p>`,
        subsections: [
          {
            subtitle: "Passo 1: determinazione di $a_0$",
            content: `<p>Il denominatore tende a $0$. Affinché il limite possa essere finito (e in particolare uguale a $0$), anche il numeratore deve tendere a $0$. Calcoliamo il limite del numeratore per $x \\to x_0$, usando la continuità di $f$ (che segue dalla derivabilità):</p>
<p>$$\\lim_{x \\to x_0} \\big[ f(x) - a_0 - a_1(x-x_0) - a_2(x-x_0)^2 \\big] = f(x_0) - a_0$$</p>
<p>Perché questo limite sia $0$ dobbiamo imporre $a_0 = f(x_0)$.</p>`
          },
          {
            subtitle: "Passo 2: determinazione di $a_1$",
            content: `<p>Con la scelta $a_0 = f(x_0)$ il limite si presenta nella forma indeterminata $\\frac{0}{0}$. Poiché $f$ è derivabile in tutto $(a,b)$, numeratore e denominatore sono derivabili in un intorno di $x_0$ (con denominatore e sua derivata non nulli per $x \\neq x_0$): possiamo quindi applicare il teorema di De L'Hôpital.</p>
<p>Derivata del numeratore: $\\frac{d}{dx}\\big[ f(x) - f(x_0) - a_1(x-x_0) - a_2(x-x_0)^2 \\big] = f'(x) - a_1 - 2a_2(x-x_0)$.</p>
<p>Derivata del denominatore: $\\frac{d}{dx}\\big[(x-x_0)^2\\big] = 2(x-x_0)$.</p>
<p>Dobbiamo dunque studiare</p>
<p>$$\\lim_{x \\to x_0} \\frac{f'(x) - a_1 - 2a_2(x-x_0)}{2(x-x_0)}$$</p>
<p>Anche qui il denominatore tende a $0$, quindi affinché il limite esista finito il numeratore deve tendere a $0$:</p>
<p>$$\\lim_{x \\to x_0} \\big[ f'(x) - a_1 - 2a_2(x-x_0) \\big] = f'(x_0) - a_1$$</p>
<p>dove abbiamo usato che $f'$ è continua in $x_0$: infatti $f'$ è derivabile in $x_0$ per ipotesi, e la derivabilità in un punto implica la continuità in quel punto. Imponendo che il limite sia $0$ otteniamo $a_1 = f'(x_0)$.</p>`
          },
          {
            subtitle: "Passo 3: determinazione di $a_2$",
            content: `<p>A questo punto <strong>non</strong> applichiamo De L'Hôpital una seconda volta: per farlo dovremmo derivare $f'(x)$ in un intorno di $x_0$, cioè supporre che $f''$ esista vicino a $x_0$, mentre la nostra ipotesi garantisce l'esistenza di $f''$ solo <em>nel punto</em> $x_0$. Procediamo invece riconoscendo direttamente un rapporto incrementale. Con $a_0 = f(x_0)$ e $a_1 = f'(x_0)$ il limite da studiare è</p>
<p>$$\\lim_{x \\to x_0} \\frac{f'(x) - f'(x_0) - 2a_2(x-x_0)}{2(x-x_0)}$$</p>
<p>e possiamo riscriverlo, per $x \\neq x_0$, dividendo numeratore e denominatore per $(x-x_0)$:</p>
<p>$$\\frac{f'(x) - f'(x_0) - 2a_2(x-x_0)}{2(x-x_0)} = \\frac{1}{2}\\left[ \\frac{f'(x) - f'(x_0)}{x-x_0} - 2a_2 \\right]$$</p>
<p>Ora, per <em>definizione</em> di derivata seconda nel punto $x_0$ (cioè di derivata della funzione $f'$ in $x_0$),</p>
<p>$$\\lim_{x \\to x_0} \\frac{f'(x) - f'(x_0)}{x - x_0} = f''(x_0)$$</p>
<p>e tale limite esiste finito proprio in virtù dell'ipotesi del teorema. Dunque il limite vale $\\frac{1}{2}\\big[ f''(x_0) - 2a_2 \\big]$.</p>
<p>Noi vogliamo che il limite originale sia $0$; poiché per De L'Hôpital (applicato una sola volta) il limite originale coincide con quest'ultimo quando esso esiste, dobbiamo imporre</p>
<p>$$\\frac{1}{2}\\big[ f''(x_0) - 2a_2 \\big] = 0 \\quad \\Rightarrow \\quad f''(x_0) - 2a_2 = 0$$</p>
<p>da cui $a_2 = \\dfrac{f''(x_0)}{2} = \\dfrac{f''(x_0)}{2!}$.</p>`
          }
        ],
        extra_content: `<p>Abbiamo così determinato <strong>univocamente</strong> i tre coefficienti del polinomio $T_2(x)$ affinché la condizione di approssimazione sia soddisfatta:</p>
<p>$$a_0 = f(x_0), \\qquad a_1 = f'(x_0), \\qquad a_2 = \\frac{f''(x_0)}{2!}$$</p>
<p>Questo completa la dimostrazione.</p>`
      },

      {
        id: "s32-una-sola-hopital",
        type: "alert_box",
        title: "Perché una sola applicazione di De L'Hôpital",
        icon: "🚧",
        content: `<p>Il punto delicato della dimostrazione è il <strong>Passo 3</strong>. La tentazione naturale è quella di applicare De L'Hôpital una seconda volta, derivando il numeratore $f'(x) - f'(x_0) - 2a_2(x-x_0)$ e ottenendo $f''(x) - 2a_2$.</p>
<p>Questo passaggio, però, richiederebbe l'esistenza di $f''(x)$ per <strong>tutti</strong> gli $x$ in un intorno di $x_0$, ipotesi più forte di quella del teorema: con la sola derivabilità seconda nel punto $x_0$, la scrittura $\\lim_{x \\to x_0} f''(x)$ non ha nemmeno senso, perché $f''$ potrebbe non essere definita per $x \\neq x_0$.</p>
<p>La via corretta è quella seguita sopra: riconoscere nel rapporto $\\dfrac{f'(x) - f'(x_0)}{x - x_0}$ il rapporto incrementale di $f'$ in $x_0$, il cui limite è per definizione $f''(x_0)$.</p>`
      },

      {
        id: "s32-esempi-taylor2",
        type: "section",
        title: "Esempi illustrativi di sviluppo al secondo ordine",
        icon: "🧮",
        content: `<p>Vediamo la formula all'opera su tre funzioni elementari.</p>`,
        subsections: [
          {
            subtitle: "Sviluppo di $\\log(1+x)$",
            content: `<p>Applichiamo il teorema a $f(x) = \\log(1+x)$ con $x_0 = 0$. La funzione è derivabile quante volte vogliamo in un intorno di $0$, quindi le ipotesi sono certamente soddisfatte. Calcoliamo:</p>
<p>$$f(x) = \\log(1+x), \\qquad f'(x) = \\frac{1}{1+x}, \\qquad f''(x) = -\\frac{1}{(1+x)^2}$$</p>
<p>Valutando in $x_0 = 0$: $f(0) = 0$, $f'(0) = 1$, $f''(0) = -1$. La formula di Taylor al secondo ordine fornisce dunque</p>
<p>$$\\log(1+x) = 0 + 1 \\cdot x + \\frac{-1}{2!}x^2 + o(x^2) = x - \\frac{x^2}{2} + o(x^2), \\qquad x \\to 0$$</p>
<p>Numericamente, per $x = 0{,}1$: $T_2(0{,}1) = 0{,}1 - \\frac{(0{,}1)^2}{2} = 0{,}095$, mentre il valore esatto è $\\log(1{,}1) = 0{,}0953102\\ldots$. L'errore è dell'ordine di $3 \\cdot 10^{-4}$, molto più piccolo dell'errore che si commette con la sola retta tangente $T_1(x) = x$, che darebbe $0{,}1$ con un errore di circa $5 \\cdot 10^{-3}$: il termine quadratico ha migliorato l'approssimazione di circa un fattore $15$.</p>`
          },
          {
            subtitle: "Sviluppo di $e^x$ e di $\\cos x$",
            content: `<p>Con lo stesso procedimento, per $f(x) = e^x$ in $x_0 = 0$ si ha $f(0) = f'(0) = f''(0) = 1$, da cui</p>
<p>$$e^x = 1 + x + \\frac{x^2}{2} + o(x^2), \\qquad x \\to 0$$</p>
<p>Per $f(x) = \\cos x$ in $x_0 = 0$ si ha $f(0) = 1$, $f'(0) = -\\sin 0 = 0$, $f''(0) = -\\cos 0 = -1$, da cui</p>
<p>$$\\cos x = 1 - \\frac{x^2}{2} + o(x^2), \\qquad x \\to 0$$</p>
<p>Si noti come nel caso del coseno il termine lineare sia assente: la retta tangente in $0$ è orizzontale, e la prima informazione non banale sull'andamento della funzione è proprio quella portata dalla derivata seconda, che ci dice che il grafico si incurva verso il basso.</p>`
          }
        ]
      },

      {
        id: "s32-ordine-n",
        type: "note_box",
        title: "Verso l'ordine $n$: enunciato generale (anticipazione)",
        icon: "🔭",
        content: `<p>L'osservazione sui coefficienti di un polinomio, $a_k = P^{(k)}(x_0)/k!$, suggerisce in modo naturale come debba essere la generalizzazione del teorema appena dimostrato: se vogliamo approssimare $f$ con un polinomio di grado $n$ a meno di un resto trascurabile rispetto a $(x-x_0)^n$, i coefficienti devono essere quelli costruiti con le derivate successive di $f$ in $x_0$.</p>
<p>Se $f$ è derivabile $n-1$ volte in un intorno di $x_0$ ed è derivabile $n$ volte nel punto $x_0$, vale la <strong>formula di Taylor con resto di Peano di ordine $n$</strong>:</p>
<p>$$f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k + o\\big((x-x_0)^n\\big), \\qquad x \\to x_0$$</p>
<p>cioè, scritta per esteso,</p>
<p>$$f(x) = f(x_0) + f'(x_0)(x-x_0) + \\frac{f''(x_0)}{2!}(x-x_0)^2 + \\dots + \\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n + o\\big((x-x_0)^n\\big)$$</p>
<p>Il polinomio $T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$ si chiama <strong>polinomio di Taylor di ordine $n$</strong> di $f$ centrato in $x_0$ (quando $x_0 = 0$ si parla anche di <em>polinomio di Mac Laurin</em>). I casi $n=1$ e $n=2$ sono esattamente l'approssimazione con la retta tangente e il teorema dimostrato in questa lezione.</p>
<p>La dimostrazione completa nel caso generale, che si ottiene iterando il ragionamento svolto sopra (applicando De L'Hôpital $n-1$ volte e riconoscendo all'ultimo passo il rapporto incrementale di $f^{(n-1)}$ in $x_0$), verrà presentata nelle lezioni successive, insieme alle proprietà di unicità del polinomio di Taylor e agli sviluppi notevoli delle funzioni elementari.</p>`,
        formulas: [
          { label: "Taylor–Peano di ordine $n$", latex: "f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k + o\\big((x-x_0)^n\\big)" }
        ]
      },

      {
        id: "s32-integrazione-esercizi",
        type: "integrazione_box",
        title: "Integrazione — non detto dal docente",
        icon: "➕",
        content: `<p>Esercizi sui contenuti di questa lezione, generati dal verificatore e non svolti dal docente. Le soluzioni sono nel box sotto ogni traccia.</p>`
      },

      {
        id: "s32-ex-teoria-1",
        type: "esercizio",
        title: "Teoria 1",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Enunciare il teorema di De L'Hôpital nella forma $\\frac{0}{0}$ per $x \\to a^+$, elencando tutte le ipotesi, e spiegare quale ruolo gioca l'ipotesi $g'(x) \\neq 0$.</p>`,
        solution: `<p><strong>Enunciato.</strong> Siano $f, g \\colon (a,b) \\to \\mathbb{R}$ (con $a$ eventualmente $-\\infty$) tali che: (i) $f$ e $g$ sono derivabili in $(a,b)$; (ii) $\\lim_{x \\to a^+} f(x) = 0$ e $\\lim_{x \\to a^+} g(x) = 0$; (iii) $g'(x) \\neq 0$ in un <strong>intorno destro</strong> di $a$ contenuto in $(a,b)$; (iv) esiste, finito o infinito, $\\lim_{x \\to a^+} \\frac{f'(x)}{g'(x)} = L \\in \\mathbb{R} \\cup \\{\\pm\\infty\\}$. Allora esiste anche $\\lim_{x \\to a^+} \\frac{f(x)}{g(x)}$ e vale $L$.</p>
<p><strong>Ruolo dell'ipotesi $g'(x) \\neq 0$.</strong> <em>Primo:</em> rende ben definito il quoziente $\\frac{f'(x)}{g'(x)}$ di cui si richiede il limite. <em>Secondo:</em> garantisce che sia ben definito anche il quoziente di partenza $\\frac{f(x)}{g(x)}$. Infatti, se $g'$ non si annulla in un intervallo $(a, a+\\delta)$, per il teorema di Lagrange $g$ è strettamente monotona in tale intervallo; poiché $g(x) \\to 0$ per $x \\to a^+$, la monotonia stretta forza $g(x) \\neq 0$ per ogni $x \\in (a, a+\\delta)$. <em>Terzo:</em> è l'ipotesi che permette di applicare il teorema di Cauchy (la versione "a due funzioni" del teorema di Lagrange) su cui si basa la dimostrazione, in cui si scrive $\\frac{f(x) - f(y)}{g(x) - g(y)} = \\frac{f'(\\xi)}{g'(\\xi)}$: serve $g(x) - g(y) \\neq 0$.</p>
<p>Si noti infine che l'ipotesi (iv) è essenziale e non può essere indebolita: il teorema afferma soltanto l'implicazione "esiste $\\lim f'/g' \\Rightarrow$ esiste $\\lim f/g$ e coincide".</p>`
      },

      {
        id: "s32-ex-teoria-2",
        type: "esercizio",
        title: "Teoria 2",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Enuncia la formula di Taylor con resto di Peano al secondo ordine per una funzione $f$ nel punto $x_0$, precisando con cura le ipotesi, e spiega quale informazione aggiuntiva porta il termine quadratico rispetto all'approssimazione con la retta tangente.</p>`,
        solution: `<p><strong>Ipotesi:</strong> sia $f:(a,b)\\to\\mathbb{R}$ derivabile in tutto $(a,b)$ e derivabile due volte nel punto $x_0\\in(a,b)$, cioè la funzione $f'$ sia derivabile in $x_0$. <strong>Tesi:</strong> per $x\\to x_0$ vale</p>
<p>$$f(x)=f(x_0)+f'(x_0)(x-x_0)+\\frac{f''(x_0)}{2!}(x-x_0)^2+o\\big((x-x_0)^2\\big)$$</p>
<p>Le due ipotesi hanno ruoli diversi: la derivabilità prima in tutto l'intervallo garantisce che $f'$ esista in un intorno di $x_0$ e permette di applicare una volta il teorema di De L'Hôpital; della derivata seconda si usa invece soltanto l'esistenza del limite $f''(x_0)=\\lim_{x\\to x_0}\\frac{f'(x)-f'(x_0)}{x-x_0}$, e non si assume che $f''$ esista per $x\\ne x_0$.</p>
<p>Quanto all'informazione aggiuntiva: la retta tangente $T_1(x)=f(x_0)+f'(x_0)(x-x_0)$ approssima $f$ a meno di $o(x-x_0)$, mentre $T_2(x)=T_1(x)+\\frac{f''(x_0)}{2}(x-x_0)^2$ approssima $f$ a meno di $o\\big((x-x_0)^2\\big)$: l'errore è dunque infinitesimo di ordine superiore al secondo. Il termine quadratico descrive la <strong>concavità</strong> del grafico: se $f''(x_0) \\gt 0$ la parabola osculatrice (e quindi il grafico) si incurva verso l'alto, se $f''(x_0) \\lt 0$ verso il basso.</p>
<p><em>Esempio:</em> per $f(x)=\\cos x$ e $x_0=0$ si ha $T_1(x)=1$, che non dà alcuna informazione sull'andamento, mentre $T_2(x)=1-\\frac{x^2}{2}$ mostra il massimo e la concavità verso il basso.</p>`
      },

      {
        id: "s32-ex-teoria-3",
        type: "esercizio",
        title: "Teoria 3",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Mostrare con un esempio esplicito che, se $\\lim \\frac{f'(x)}{g'(x)}$ non esiste, non si può concludere che non esista $\\lim \\frac{f(x)}{g(x)}$. Precisare quale implicazione afferma il teorema di De L'Hôpital.</p>`,
        solution: `<p><strong>Esempio.</strong> Su $(1, +\\infty)$ poniamo $f(x) = x + \\sin x$ e $g(x) = x$, e consideriamo $x \\to +\\infty$. Si ha $f(x) \\to +\\infty$ e $g(x) \\to +\\infty$, dunque la forma è $\\frac{\\infty}{\\infty}$; inoltre $f$ e $g$ sono derivabili e $g'(x) = 1 \\neq 0$: le ipotesi (i), (ii), (iii) sono soddisfatte.</p>
<p>Il rapporto delle funzioni ha limite: $\\frac{f(x)}{g(x)} = 1 + \\frac{\\sin x}{x}$ e, poiché $\\left|\\frac{\\sin x}{x}\\right| \\le \\frac{1}{x} \\to 0$, si ottiene $\\lim_{x \\to +\\infty} \\frac{f(x)}{g(x)} = 1$.</p>
<p>Il rapporto delle derivate, invece, <strong>non</strong> ha limite: $\\frac{f'(x)}{g'(x)} = 1 + \\cos x$, che vale $2$ sulla successione $x_k = 2k\\pi$ e $0$ sulla successione $x_k = (2k+1)\\pi$; due successioni divergenti a $+\\infty$ danno limiti diversi, quindi $\\lim_{x \\to +\\infty} (1 + \\cos x)$ non esiste.</p>
<p><strong>Conclusione.</strong> Il teorema afferma solo l'implicazione: se esiste $\\lim \\frac{f'}{g'} = L$, allora esiste $\\lim \\frac{f}{g}$ e vale $L$. L'implicazione inversa è falsa: l'esempio mostra che il limite del rapporto delle funzioni può esistere anche quando quello del rapporto delle derivate non esiste. Quando l'ipotesi (iv) fallisce il teorema non dice nulla e bisogna ricorrere ad altri strumenti (sviluppi di Taylor, confronto, teorema dei carabinieri).</p>`
      },

      {
        id: "s32-ex-teoria-4",
        type: "esercizio",
        title: "Teoria 4",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Nella dimostrazione della formula di Taylor al secondo ordine il teorema di De L'Hôpital viene applicato una sola volta. Spiega perché non è lecito applicarlo una seconda volta e come si conclude allora la determinazione del coefficiente $a_2$.</p>`,
        solution: `<p>Dopo la prima applicazione di De L'Hôpital e le scelte $a_0=f(x_0)$, $a_1=f'(x_0)$, resta da studiare $\\lim_{x\\to x_0}\\frac{f'(x)-f'(x_0)-2a_2(x-x_0)}{2(x-x_0)}$, ancora della forma $\\frac{0}{0}$.</p>
<p>Applicare De L'Hôpital una seconda volta richiederebbe di derivare il numeratore, cioè richiederebbe l'esistenza di $f''(x)$ per ogni $x$ in un intorno di $x_0$ (e la derivabilità di $f'$ in tale intorno): ipotesi strettamente più forte di quella del teorema, che garantisce la derivabilità seconda solo <em>nel punto</em> $x_0$. In particolare la scrittura $\\lim_{x\\to x_0}f''(x)$ potrebbe non avere senso, perché $f''$ potrebbe non essere definita per $x\\ne x_0$.</p>
<p>Si procede allora riconoscendo un rapporto incrementale: per $x\\ne x_0$ si ha</p>
<p>$$\\frac{f'(x)-f'(x_0)-2a_2(x-x_0)}{2(x-x_0)}=\\frac{1}{2}\\left[\\frac{f'(x)-f'(x_0)}{x-x_0}-2a_2\\right]$$</p>
<p>e per definizione di derivata seconda nel punto $x_0$ il rapporto $\\frac{f'(x)-f'(x_0)}{x-x_0}$ tende a $f''(x_0)$. Dunque il limite vale $\\frac{1}{2}\\big[f''(x_0)-2a_2\\big]$; poiché esso esiste, per De L'Hôpital coincide con il limite originale, che vogliamo nullo. Imponendo $\\frac{1}{2}\\big[f''(x_0)-2a_2\\big]=0$ si ottiene $a_2=\\frac{f''(x_0)}{2}=\\frac{f''(x_0)}{2!}$.</p>`
      },

      {
        id: "s32-ex-scritto-1",
        type: "esercizio",
        title: "Scritto 1",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare $\\displaystyle \\lim_{x \\to 0} \\frac{e^{2x} - 1 - 2x}{x^2}$ con il teorema di De L'Hôpital, verificando a ogni passo le ipotesi, e controllare il risultato con lo sviluppo di Taylor.</p>`,
        solution: `<p><strong>Verifica della forma.</strong> Per $x \\to 0$ si ha $e^{2x} - 1 - 2x \\to 1 - 1 - 0 = 0$ e $x^2 \\to 0$: forma $\\frac{0}{0}$. Numeratore e denominatore sono derivabili su $\\mathbb{R}$ e $\\frac{d}{dx}(x^2) = 2x \\neq 0$ per $x \\neq 0$, cioè in un intorno di $0$ privato di $0$.</p>
<p><strong>Prima applicazione.</strong> $\\lim_{x \\to 0} \\frac{2e^{2x} - 2}{2x}$: ancora forma $\\frac{0}{0}$, con $\\frac{d}{dx}(2x) = 2 \\neq 0$.</p>
<p><strong>Seconda applicazione.</strong> $\\lim_{x \\to 0} \\frac{4e^{2x}}{2} = \\frac{4}{2} = 2$. Poiché quest'ultimo limite esiste, risalendo la catena si ottiene $\\lim_{x \\to 0} \\frac{2e^{2x}-2}{2x} = 2$ e quindi $\\lim_{x \\to 0} \\frac{e^{2x} - 1 - 2x}{x^2} = 2$.</p>
<p><strong>Controllo con Taylor.</strong> Da $e^{u} = 1 + u + \\frac{u^2}{2} + o(u^2)$ con $u = 2x \\to 0$ segue $e^{2x} = 1 + 2x + 2x^2 + o(x^2)$, dunque $e^{2x} - 1 - 2x = 2x^2 + o(x^2) \\sim 2x^2$ e $\\frac{e^{2x}-1-2x}{x^2} \\to 2$: i due metodi concordano.</p>`
      },

      {
        id: "s32-ex-scritto-2",
        type: "esercizio",
        title: "Scritto 2",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Determina il polinomio di Taylor di ordine $2$ di $f(x)=\\sqrt{1+x}$ centrato in $x_0=0$, scrivi lo sviluppo con resto di Peano e usalo per approssimare $\\sqrt{1{,}1}$, confrontando il risultato con il valore esatto $\\sqrt{1{,}1}=1{,}0488088\\ldots$</p>`,
        solution: `<p>La funzione $f(x)=(1+x)^{1/2}$ è derivabile infinite volte per $x \\gt -1$, quindi in particolare in un intorno di $0$: le ipotesi del teorema sono soddisfatte. Calcoliamo le derivate:</p>
<p>$$f'(x)=\\frac{1}{2}(1+x)^{-1/2}=\\frac{1}{2\\sqrt{1+x}}, \\qquad f''(x)=\\frac{1}{2}\\cdot\\left(-\\frac{1}{2}\\right)(1+x)^{-3/2}=-\\frac{1}{4\\sqrt{(1+x)^3}}$$</p>
<p>Valutando in $x_0=0$: $f(0)=1$, $f'(0)=\\frac{1}{2}$, $f''(0)=-\\frac{1}{4}$. Quindi</p>
<p>$$T_2(x)=1+\\frac{1}{2}x+\\frac{-1/4}{2!}x^2=1+\\frac{x}{2}-\\frac{x^2}{8}, \\qquad \\sqrt{1+x}=1+\\frac{x}{2}-\\frac{x^2}{8}+o(x^2) \\quad (x\\to 0)$$</p>
<p>Per $x=0{,}1$: $T_2(0{,}1)=1+0{,}05-\\frac{0{,}01}{8}=1{,}05-0{,}00125=1{,}04875$. L'errore è $|1{,}0488088-1{,}04875|\\simeq 5{,}9\\cdot 10^{-5}$, mentre la sola retta tangente $T_1(x)=1+\\frac{x}{2}$ darebbe $1{,}05$ con errore $\\simeq 1{,}2\\cdot 10^{-3}$: il termine quadratico migliora l'approssimazione di circa un fattore $20$.</p>`
      },

      {
        id: "s32-ex-scritto-3",
        type: "esercizio",
        title: "Scritto 3",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare $\\displaystyle \\lim_{x \\to 0^+} x \\log x$ riconducendolo a una forma indeterminata trattabile con De L'Hôpital. Discutere poi che cosa succede con la riscrittura $x \\log x = \\dfrac{x}{1/\\log x}$.</p>`,
        solution: `<p><strong>Riscrittura.</strong> Per $x \\to 0^+$ si ha $x \\to 0$ e $\\log x \\to -\\infty$: la forma è $0 \\cdot \\infty$, che non è tra quelle del teorema e va trasformata in un quoziente. Scriviamo $x \\log x = \\frac{\\log x}{1/x}$, con $f(x) = \\log x \\to -\\infty$ e $g(x) = \\frac{1}{x} \\to +\\infty$: forma $\\frac{\\infty}{\\infty}$. Su $(0,1)$ le due funzioni sono derivabili e $g'(x) = -\\frac{1}{x^2} \\neq 0$.</p>
<p><strong>Applicazione.</strong> $$\\lim_{x \\to 0^+} \\frac{f'(x)}{g'(x)} = \\lim_{x \\to 0^+} \\frac{1/x}{-1/x^2} = \\lim_{x \\to 0^+} (-x) = 0$$</p>
<p>Il limite del rapporto delle derivate esiste e vale $0$, dunque per il teorema di De L'Hôpital $\\lim_{x \\to 0^+} x \\log x = 0$.</p>
<p><strong>La riscrittura sbagliata.</strong> Anche $x \\log x = \\frac{x}{1/\\log x}$ è una forma $\\frac{0}{0}$ (per $x \\to 0^+$, $\\frac{1}{\\log x} \\to 0$) e le ipotesi di derivabilità sono soddisfatte su $(0,1)$, ma il rapporto delle derivate diventa</p>
<p>$$\\frac{1}{-\\frac{1}{x(\\log x)^2}} = -x(\\log x)^2$$</p>
<p>cioè un limite <em>più</em> difficile di quello di partenza (è di nuovo una forma $0 \\cdot \\infty$). <strong>Morale:</strong> De L'Hôpital non semplifica automaticamente il problema, e la scelta di come scrivere il quoziente è decisiva.</p>`
      },

      {
        id: "s32-ex-scritto-4",
        type: "esercizio",
        title: "Scritto 4",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Usando gli sviluppi di Taylor al secondo ordine in $x_0=0$, calcola $\\displaystyle \\lim_{x\\to 0}\\frac{e^x-\\cos x-x}{x^2}$.</p>`,
        solution: `<p>Dagli sviluppi al secondo ordine visti nella lezione, per $x\\to 0$ si ha $e^x=1+x+\\frac{x^2}{2}+o(x^2)$ e $\\cos x=1-\\frac{x^2}{2}+o(x^2)$. Sostituendo al numeratore:</p>
<p>$$e^x-\\cos x-x=\\left(1+x+\\frac{x^2}{2}+o(x^2)\\right)-\\left(1-\\frac{x^2}{2}+o(x^2)\\right)-x=\\frac{x^2}{2}+\\frac{x^2}{2}+o(x^2)=x^2+o(x^2)$$</p>
<p>dove si è usato che la somma di due $o(x^2)$ è ancora un $o(x^2)$. Dunque</p>
<p>$$\\frac{e^x-\\cos x-x}{x^2}=\\frac{x^2+o(x^2)}{x^2}=1+\\frac{o(x^2)}{x^2}\\to 1 \\qquad (x\\to 0)$$</p>
<p>poiché $\\frac{o(x^2)}{x^2}\\to 0$ per definizione di o piccolo. Il limite vale quindi $1$. (Si noti che i termini costanti e lineari si cancellano esattamente: ciò giustifica l'uso di sviluppi fermati al secondo ordine, che è proprio l'ordine del denominatore.)</p>`
      }
    ],

    oral_cards: [
      {
        type: "definizione",
        front: "Enuncia il teorema di De L'Hôpital nella forma $\\frac{0}{0}$ per $x \\to a^+$.",
        back: "Siano $f, g \\colon (a,b) \\to \\mathbb{R}$ con: (1) $f, g$ derivabili in $(a,b)$ (intervallo eventualmente illimitato); (2) $\\lim_{x \\to a^+} f(x) = \\lim_{x \\to a^+} g(x) = 0$; (3) $g'(x) \\neq 0$ in un intorno destro di $a$ contenuto in $(a,b)$; (4) esiste, finito o infinito, $\\lim_{x \\to a^+} \\frac{f'(x)}{g'(x)} = L$. Allora esiste anche $\\lim_{x \\to a^+} \\frac{f(x)}{g(x)}$ e vale $L$. Vale analogamente nella forma $\\frac{\\infty}{\\infty}$, per $x \\to b^-$ e per limiti bilateri."
      },
      {
        type: "tranello",
        front: "Il limite $\\lim_{x \\to +\\infty}\\frac{\\cos x}{1}$ non esiste. Posso concludere che $\\lim_{x \\to +\\infty}\\frac{\\sin x}{x}$ non esiste?",
        back: "No, doppio errore. Primo: $\\frac{\\sin x}{x}$ per $x \\to +\\infty$ <strong>non è una forma indeterminata</strong> ($\\sin x$ non tende né a $0$ né a $\\infty$), quindi De L'Hôpital non è nemmeno applicabile. Secondo: il teorema afferma solo l'implicazione «se esiste $\\lim f'/g'$ allora esiste $\\lim f/g$ e coincide»; se il limite delle derivate non esiste, il teorema non dice nulla. In realtà $\\lim_{x \\to +\\infty}\\frac{\\sin x}{x} = 0$ per i carabinieri."
      },
      {
        type: "domanda",
        front: "Qual è l'idea intuitiva da cui nasce De L'Hôpital, nel caso $f, g$ derivabili in $x_0$ con $f(x_0)=g(x_0)=0$?",
        back: "Si scrivono gli sviluppi al primo ordine: $f(x) = f'(x_0)(x-x_0)+o(x-x_0)$ e $g(x) = g'(x_0)(x-x_0)+o(x-x_0)$. Mettendo in evidenza $(x-x_0)$ si ottiene $\\frac{(x-x_0)[f'(x_0)+o(1)]}{(x-x_0)[g'(x_0)+o(1)]} \\to \\frac{f'(x_0)}{g'(x_0)}$, purché $g'(x_0) \\neq 0$. Geometricamente: i due grafici escono dallo stesso punto $(x_0,0)$ e l'unica informazione che li distingue è la pendenza, quindi sopravvive il rapporto delle pendenze."
      },
      {
        type: "domanda",
        front: "Perché il professore preferisce gli sviluppi di Taylor a De L'Hôpital negli esercizi?",
        back: "Perché Taylor dà l'ordine di infinitesimo e il coefficiente principale (non solo il valore del limite), costa meno (basta troncare all'ordine giusto invece di derivare ripetutamente), e se «fallisce» basta spingere lo sviluppo a un ordine superiore, mentre con De L'Hôpital, se il limite di $f'/g'$ non esiste, non si conclude nulla. Come dice il prof: De L'Hôpital «è più pieno di trappole che di vantaggi»; serve per limiti semplici e come strumento teorico per il resto di Taylor."
      },
      {
        type: "dimostrazione",
        front: "Come si usa De L'Hôpital per stimare il resto $R_n$ di Taylor? Che risultato si ottiene?",
        back: "Si parte da $\\lim_{x \\to x_0}\\frac{R_n(x)}{(x-x_0)^{n+1}}$ (forma $\\frac{0}{0}$ perché $R_n^{(j)}(x_0)=0$ per $j=0,\\dots,n$) e si applica De L'Hôpital $n+1$ volte, supponendo $f$ derivabile $n+1$ volte in un intorno di $x_0$. Dopo $j$ applicazioni il denominatore è $\\frac{(n+1)!}{(n+1-j)!}(x-x_0)^{n+1-j}$. Al passo $n+1$ si ha $R_n^{(n+1)}(x) = f^{(n+1)}(x)$, quindi il limite vale $\\frac{f^{(n+1)}(x_0)}{(n+1)!}$ se $f^{(n+1)}$ è continua in $x_0$. Dunque $R_n(x) \\sim \\frac{f^{(n+1)}(x_0)}{(n+1)!}(x-x_0)^{n+1}$ se $f^{(n+1)}(x_0) \\neq 0$."
      },
      {
        type: "formula",
        front: "Perché $R_n(x_0) = R_n'(x_0) = \\dots = R_n^{(n)}(x_0) = 0$?",
        back: "Derivando $j$ volte $R_n = f - P_n$ si ottiene $R_n^{(j)}(x) = f^{(j)}(x) - \\sum_{k=j}^{n}\\frac{f^{(k)}(x_0)}{(k-j)!}(x-x_0)^{k-j}$: i monomi con $k \\lt j$ si annullano, gli altri perdono $j$ gradi. In $x=x_0$ sopravvive solo il termine $k=j$, che vale $f^{(j)}(x_0)$, quindi $R_n^{(j)}(x_0) = f^{(j)}(x_0) - f^{(j)}(x_0) = 0$ per $j = 0,\\dots,n$. In particolare $R_n^{(n)}(x) = f^{(n)}(x) - f^{(n)}(x_0)$ e $R_n^{(n+1)}(x) = f^{(n+1)}(x)$."
      },
      {
        type: "domanda",
        front: "Che legame c'è tra i coefficienti di un polinomio e le sue derivate in un punto?",
        back: "Se $P(x) = \\sum_{k=0}^n a_k (x-x_0)^k$, allora $a_k = \\frac{P^{(k)}(x_0)}{k!}$. Motivo: derivando $k$ volte il monomio $a_k(x-x_0)^k$ si ottiene la costante $k!\\,a_k$; i monomi di grado inferiore si annullano, quelli di grado superiore conservano un fattore $(x-x_0)$ che svanisce valutando in $x_0$. Questa formula è il cuore del teorema di Taylor: dice come costruire un polinomio le cui derivate in $x_0$ coincidano con quelle di $f$."
      },
      {
        type: "definizione",
        front: "Enuncia la formula di Taylor con resto di Peano al secondo ordine, con le ipotesi precise.",
        back: "Sia $f:(a,b)\\to\\mathbb{R}$ derivabile in tutto $(a,b)$ e derivabile <strong>due volte nel punto</strong> $x_0 \\in (a,b)$ (cioè $f'$ derivabile in $x_0$). Allora per $x \\to x_0$: $$f(x) = f(x_0) + f'(x_0)(x-x_0) + \\frac{f''(x_0)}{2!}(x-x_0)^2 + o\\big((x-x_0)^2\\big)$$ Il polinomio $T_2$ si chiama polinomio di Taylor di secondo grado; la parabola $y=T_2(x)$ è la parabola osculatrice del grafico di $f$ in $x_0$."
      },
      {
        type: "dimostrazione",
        front: "Nella dimostrazione della formula di Taylor al secondo ordine, perché De L'Hôpital si applica una sola volta?",
        back: "Perché l'ipotesi garantisce l'esistenza di $f''$ solo <em>nel punto</em> $x_0$: derivare di nuovo il numeratore richiederebbe $f''(x)$ in tutto un intorno di $x_0$, e $\\lim_{x \\to x_0} f''(x)$ potrebbe non avere senso. Al Passo 3 si riconosce invece il rapporto incrementale: $\\frac{f'(x)-f'(x_0)-2a_2(x-x_0)}{2(x-x_0)} = \\frac{1}{2}\\left[\\frac{f'(x)-f'(x_0)}{x-x_0}-2a_2\\right] \\to \\frac{1}{2}[f''(x_0)-2a_2]$. Imponendo che sia $0$: $a_2 = \\frac{f''(x_0)}{2!}$."
      },
      {
        type: "formula",
        front: "Scrivi gli sviluppi al secondo ordine in $0$ di $e^x$, $\\cos x$, $\\log(1+x)$.",
        back: "$e^x = 1 + x + \\frac{x^2}{2} + o(x^2)$; $\\cos x = 1 - \\frac{x^2}{2} + o(x^2)$ (il termine lineare è assente: la tangente in $0$ è orizzontale e la prima informazione non banale viene da $f''(0)=-1$, concavità verso il basso); $\\log(1+x) = x - \\frac{x^2}{2} + o(x^2)$. Dalla lezione, inoltre: $\\sin x = x - \\frac{x^3}{6} + o(x^3)$, ricavato dal limite $\\lim_{x\\to0}\\frac{x-\\sin x}{x^3} = \\frac{1}{6}$."
      },
      {
        type: "tranello",
        front: "Come si tratta con De L'Hôpital una forma $0 \\cdot \\infty$, per esempio $\\lim_{x \\to 0^+} x\\log x$?",
        back: "La forma $0\\cdot\\infty$ non è tra quelle del teorema: va trasformata in un quoziente, ma <strong>la scelta della riscrittura è decisiva</strong>. Con $x\\log x = \\frac{\\log x}{1/x}$ (forma $\\frac{\\infty}{\\infty}$) il rapporto delle derivate è $\\frac{1/x}{-1/x^2} = -x \\to 0$, quindi il limite è $0$. Con la riscrittura $x\\log x = \\frac{x}{1/\\log x}$ il rapporto delle derivate diventa $-x(\\log x)^2$, cioè un limite <em>più</em> difficile di quello di partenza."
      },
      {
        type: "formula",
        front: "Enuncia la formula di Taylor con resto di Peano di ordine $n$ (anticipazione).",
        back: "Se $f$ è derivabile $n-1$ volte in un intorno di $x_0$ ed è derivabile $n$ volte in $x_0$, allora per $x \\to x_0$: $$f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k + o\\big((x-x_0)^n\\big)$$ Il polinomio $T_n(x) = \\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$ è il polinomio di Taylor di ordine $n$ (polinomio di Mac Laurin se $x_0=0$). I casi $n=1$ e $n=2$ sono la retta tangente e la parabola osculatrice; la dimostrazione generale itera De L'Hôpital $n-1$ volte e riconosce all'ultimo passo il rapporto incrementale di $f^{(n-1)}$ in $x_0$."
      }
    ]
};

