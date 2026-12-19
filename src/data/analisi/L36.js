const LESSON = {
    id: "L36", date: "Lezione 39 — 4 Dic 2026",
    title: "Integrabilità delle funzioni continue, Teorema della media e Teoremi Fondamentali del Calcolo",
    abstract: "Dal criterio di integrabilità alle classi di funzioni integrabili (C¹, continue, continue a tratti); valore medio integrale e teorema della media; funzione integrale, sua continuità e il Primo Teorema Fondamentale; primitive, Secondo Teorema Fondamentale, integrale indefinito e tavola delle primitive elementari.",

    sections: [
      {
        id: "s01-richiami-riemann",
        type: "section",
        title: "Richiami sull'integrabilità secondo Riemann",
        icon: "📐",
        content: `<p>Riprendiamo la definizione di integrabilità per una funzione limitata $f \\colon [a,b] \\to \\mathbb{R}$. Data una funzione limitata, suddividiamo l'intervallo $[a,b]$ mediante una <strong>partizione</strong> e consideriamo:</p>
        <ul>
          <li>le <strong>somme inferiori</strong> $s(D)$, cioè l'area dei plurirettangoli inscritti (quelli che stanno «sotto» il grafico);</li>
          <li>le <strong>somme superiori</strong> $S(D)$, cioè l'area dei plurirettangoli circoscritti (quelli che stanno «sopra»).</li>
        </ul>
        <p>Nella lezione precedente abbiamo enunciato il criterio che permette di decidere se una funzione è integrabile senza dover calcolare separatamente sup e inf delle somme.</p>`,
        subsections: [
          {
            subtitle: "Criterio di integrabilità di Riemann",
            content: `<p>Sia $f \\colon [a,b] \\to \\mathbb{R}$ una funzione <strong>limitata</strong>. Le seguenti affermazioni sono equivalenti:</p>
            <ol>
              <li>$f$ è integrabile secondo Riemann su $[a,b]$;</li>
              <li>esiste una successione di partizioni $\\{D_n\\}_{n \\in \\mathbb{N}}$ di $[a,b]$ tale che
              <p>$$\\lim_{n \\to +\\infty} \\bigl( S(D_n) - s(D_n) \\bigr) = 0,$$</p>
              dove $S(D_n)$ e $s(D_n)$ sono rispettivamente la somma superiore e la somma inferiore associate a $D_n$;</li>
              <li>per ogni $\\varepsilon \\gt 0$ esiste una partizione $D$ di $[a,b]$ tale che
              <p>$$S(D) - s(D) \\lt \\varepsilon.$$</p></li>
            </ol>
            <p>In pratica, questa proprietà può essere verificata usando la partizione <strong>equispaziata</strong>: è la scelta più comoda, perché tutte le basi dei rettangoli hanno la stessa lunghezza.</p>`
          },
          {
            subtitle: "Partizione equispaziata",
            content: `<p>Dato l'intervallo $[a,b]$, la partizione equispaziata $D_n$ in $n$ intervallini è l'insieme di punti $\\{x_0, x_1, \\dots, x_n\\}$ tale che</p>
            <p>$$a = x_0 \\lt x_1 \\lt x_2 \\lt \\dots \\lt x_n = b,$$</p>
            <p>in cui ogni punto dista dal precedente di una quantità costante:</p>
            <p>$$x_i - x_{i-1} = \\frac{b-a}{n}, \\qquad \\forall i = 1, \\dots, n.$$</p>
            <p>Esplicitamente i punti sono</p>
            <p>$$x_i = a + i \\, \\frac{b-a}{n}, \\qquad i = 0, 1, \\dots, n.$$</p>`
          }
        ],
        extra_content: `<p>La domanda naturale è: <strong>quali sono le funzioni integrabili secondo Riemann?</strong> Su quali classi di funzioni siamo certi di poter calcolare l'integrale definito?</p>`
      },

      {
        id: "s02-integrabilita-c1",
        type: "section",
        title: "Integrabilità delle funzioni di classe $C^1$",
        icon: "🧮",
        content: `<p>Un primo risultato importante garantisce l'integrabilità per le funzioni derivabili con derivata continua.</p>
        <p><strong>Teorema.</strong> Sia $f \\colon [a,b] \\to \\mathbb{R}$ una funzione di classe $C^1([a,b])$ (cioè derivabile con derivata prima $f'$ continua su $[a,b]$). Allora $f$ è integrabile secondo Riemann su $[a,b]$.</p>`,
        subsections: [
          {
            subtitle: "Dimostrazione — impostazione",
            content: `<p>Usiamo il criterio di integrabilità con la successione di partizioni equispaziate $D_n$ di $[a,b]$:</p>
            <p>$$D_n = \\{x_0, x_1, \\dots, x_n\\}, \\qquad x_i - x_{i-1} = \\frac{b-a}{n}, \\quad i = 1, \\dots, n.$$</p>
            <p>Vogliamo mostrare che</p>
            <p>$$\\lim_{n \\to +\\infty} \\bigl( S(D_n) - s(D_n) \\bigr) = 0.$$</p>
            <p>Fissiamo un generico intervallino $[x_{i-1}, x_i]$. Poiché $f$ è continua sull'intervallo chiuso e limitato $[x_{i-1}, x_i]$, per il <strong>teorema di Weierstrass</strong> ammette massimo e minimo assoluti: esistono $x_i^{(M)}, x_i^{(m)} \\in [x_{i-1}, x_i]$ tali che</p>
            <p>$$M_i = \\sup_{x \\in [x_{i-1},x_i]} f(x) = \\max_{x \\in [x_{i-1},x_i]} f(x) = f\\bigl(x_i^{(M)}\\bigr),$$</p>
            <p>$$m_i = \\inf_{x \\in [x_{i-1},x_i]} f(x) = \\min_{x \\in [x_{i-1},x_i]} f(x) = f\\bigl(x_i^{(m)}\\bigr).$$</p>`
          },
          {
            subtitle: "Caso degenere: $M_i = m_i$",
            content: `<p>In questo caso la funzione è costante sull'intervallino e la stima che vogliamo ottenere</p>
            <p>$$M_i - m_i = 0 \\le L \\, \\frac{b-a}{n}$$</p>
            <p>è immediata (qui $L \\ge 0$ è la costante definita poco sotto). <strong>Attenzione:</strong> proprio in questa situazione i due punti $x_i^{(m)}$ e $x_i^{(M)}$ possono essere scelti coincidenti, e il teorema di Lagrange non sarebbe applicabile a un «intervallo» ridotto a un solo punto. Per questo il caso va trattato separatamente.</p>`
          },
          {
            subtitle: "Caso non degenere: $M_i \\gt m_i$",
            content: `<p>Allora necessariamente $x_i^{(m)} \\ne x_i^{(M)}$: i punti di massimo e minimo sono distinti e possiamo considerare l'intervallo chiuso e non degenere che li ha come estremi (cioè $[x_i^{(m)}, x_i^{(M)}]$ oppure $[x_i^{(M)}, x_i^{(m)}]$, a seconda del loro ordine).</p>
            <p>Poiché $f$ è continua su tale intervallo e derivabile al suo interno, applichiamo il <strong>teorema del valor medio di Lagrange</strong>: esiste $c_i$ compreso strettamente tra $x_i^{(m)}$ e $x_i^{(M)}$ tale che</p>
            <p>$$f\\bigl(x_i^{(M)}\\bigr) - f\\bigl(x_i^{(m)}\\bigr) = f'(c_i) \\cdot \\bigl(x_i^{(M)} - x_i^{(m)}\\bigr).$$</p>
            <p>Passando ai moduli (o tenendo conto che $M_i \\ge m_i$):</p>
            <p>$$M_i - m_i = \\bigl| f\\bigl(x_i^{(M)}\\bigr) - f\\bigl(x_i^{(m)}\\bigr) \\bigr| = |f'(c_i)| \\cdot \\bigl| x_i^{(M)} - x_i^{(m)} \\bigr|.$$</p>`
          },
          {
            subtitle: "Le due maggiorazioni",
            content: `<p><strong>1) Controllo della derivata.</strong> Poiché $f \\in C^1([a,b])$, la derivata $f'$ è continua sul chiuso e limitato $[a,b]$; dunque anche $|f'|$ è continua e, per Weierstrass, ammette massimo. Poniamo</p>
            <p>$$L := \\max_{x \\in [a,b]} |f'(x)|,$$</p>
            <p>così che $|f'(c_i)| \\le L$ per ogni $i = 1, \\dots, n$.</p>
            <p><strong>2) Controllo della distanza.</strong> I punti $x_i^{(M)}$ e $x_i^{(m)}$ stanno entrambi nello stesso intervallino $[x_{i-1}, x_i]$, di ampiezza $\\frac{b-a}{n}$, quindi</p>
            <p>$$\\bigl| x_i^{(M)} - x_i^{(m)} \\bigr| \\le x_i - x_{i-1} = \\frac{b-a}{n}.$$</p>
            <p>In entrambi i casi (degenere e non degenere) e per ogni $i$ otteniamo dunque la stima chiave:</p>
            <p>$$M_i - m_i \\le L \\, \\frac{b-a}{n}.$$</p>`
          },
          {
            subtitle: "Conclusione: le somme si avvicinano",
            content: `<p>Ricordando che la base di ciascun rettangolo è $\\frac{b-a}{n}$:</p>
            <p>$$S(D_n) = \\sum_{i=1}^n M_i (x_i - x_{i-1}) = \\frac{b-a}{n} \\sum_{i=1}^n M_i,$$</p>
            <p>$$s(D_n) = \\sum_{i=1}^n m_i (x_i - x_{i-1}) = \\frac{b-a}{n} \\sum_{i=1}^n m_i.$$</p>
            <p>Quindi</p>
            <p>$$S(D_n) - s(D_n) = \\frac{b-a}{n} \\sum_{i=1}^n (M_i - m_i).$$</p>
            <p>Maggiorando ciascun termine con $L \\frac{b-a}{n}$:</p>
            <p>$$S(D_n) - s(D_n) \\le \\frac{b-a}{n} \\sum_{i=1}^n \\left( L \\, \\frac{b-a}{n} \\right) = L \\, \\frac{(b-a)^2}{n^2} \\cdot n = L \\, \\frac{(b-a)^2}{n}.$$</p>
            <p>Poiché $S(D_n) - s(D_n) \\ge 0$, per il teorema del confronto (dei due carabinieri)</p>
            <p>$$0 \\le S(D_n) - s(D_n) \\le L \\, \\frac{(b-a)^2}{n} \\overset{n \\to +\\infty}{\\longrightarrow} 0,$$</p>
            <p>e dunque $\\lim_{n \\to +\\infty} \\bigl( S(D_n) - s(D_n) \\bigr) = 0$. In virtù del criterio di integrabilità, $f$ è integrabile secondo Riemann su $[a,b]$. $\\blacksquare$</p>`
          }
        ],
        formulas: [
          { label: "Oscillazione su un intervallino", latex: "M_i - m_i \\le L \\, \\frac{b-a}{n}, \\qquad L = \\max_{[a,b]} |f'|" },
          { label: "Stima globale", latex: "0 \\le S(D_n) - s(D_n) \\le L \\, \\frac{(b-a)^2}{n}" }
        ],
        extra_content: `<p><strong>Intuizione geometrica del passaggio chiave.</strong> L'altezza massima e l'altezza minima dei rettangoli in ogni intervallino si avvicinano sempre di più man mano che l'ampiezza dell'intervallo si riduce. La differenza tra le due altezze è controllata dalla derivata prima (tramite la costante $L$) moltiplicata per l'ampiezza dell'intervallo: poiché la base va a zero come $\\frac{1}{n}$, la differenza complessiva delle aree tende a zero.</p>`
      },

      {
        id: "s03-funzioni-continue",
        type: "section",
        title: "Estensione alle funzioni continue e continue a tratti",
        icon: "📈",
        content: `<p>In realtà <strong>non serve che la funzione sia derivabile</strong> affinché sia integrabile: basta molto meno.</p>
        <p><strong>Teorema.</strong> Sia $f \\colon [a,b] \\to \\mathbb{R}$ una funzione limitata e continua in $[a,b]$, ad eccezione al più di un numero finito di punti. Allora $f$ è integrabile secondo Riemann su $[a,b]$.</p>`,
        subsections: [
          {
            subtitle: "Perché funziona: uniforme continuità",
            content: `<p>La dimostrazione dell'integrabilità per una generica funzione continua (non necessariamente derivabile) si basa sul fatto che una funzione continua su un intervallo chiuso e limitato è <strong>uniformemente continua</strong> (teorema di Heine-Cantor).</p>
            <p>L'uniforme continuità garantisce che, scegliendo la partizione sufficientemente fitta, l'oscillazione $M_i - m_i$ possa essere resa uniformemente piccola su <em>tutti</em> gli intervallini, senza dover fare affidamento sulla derivata e sul teorema di Lagrange. La dimostrazione completa verrà presentata nelle lezioni successive.</p>`
          }
        ],
        extra_content: `<p>Di conseguenza, una funzione limitata che presenta discontinuità di salto in un numero finito di punti è comunque integrabile: l'integrale complessivo sarà semplicemente la somma degli integrali calcolati sui singoli sottointervalli in cui la funzione è continua.</p>`
      },

      {
        id: "s04-valore-medio",
        type: "section",
        title: "Il valore medio integrale",
        icon: "⚖️",
        content: `<p>Finora abbiamo compreso <em>quali</em> funzioni sono integrabili, ma non abbiamo ancora uno strumento pratico per calcolare il valore dell'integrale senza passare attraverso il limite delle somme di Riemann. A questo servirà il Teorema Fondamentale del Calcolo Integrale.</p>
        <p>Prima di arrivarci, introduciamo un concetto fondamentale: che cos'è la <strong>media</strong> di una funzione?</p>
        <p>Nel caso <strong>discreto</strong>, dato un insieme finito di $N$ valori $\\{y_1, \\dots, y_N\\}$, la media aritmetica si ottiene sommando tutti i valori e dividendo per il loro numero:</p>
        <p>$$\\text{Media} = \\frac{1}{N} \\sum_{i=1}^N y_i.$$</p>
        <p>Nel caso <strong>continuo</strong>, l'operazione analoga alla sommatoria è l'integrale, e l'analogo del numero di punti è la lunghezza dell'intervallo $b-a$.</p>`,
        subsections: [
          {
            subtitle: "Definizione (valore medio integrale)",
            content: `<p>Sia $f \\colon [a,b] \\to \\mathbb{R}$ integrabile secondo Riemann, <strong>con $a \\lt b$</strong>. Si definisce <em>valore medio</em> (o media integrale) di $f$ su $[a,b]$ la quantità</p>
            <p>$$V_m(f) = \\frac{1}{b-a} \\int_a^b f(x) \\, dx.$$</p>
            <p>Spesso tale valore si indica anche con $\\overline{f}$ oppure con la notazione</p>
            <p>$$\\frac{1}{|[a,b]|} \\int_a^b f(x) \\, dx.$$</p>`
          },
          {
            subtitle: "Stima del valore medio",
            content: `<p><strong>Teorema.</strong> Sia $f \\colon [a,b] \\to \\mathbb{R}$ integrabile secondo Riemann con $a \\lt b$, e siano</p>
            <p>$$m := \\inf_{x \\in [a,b]} f(x), \\qquad M := \\sup_{x \\in [a,b]} f(x).$$</p>
            <p>Allora</p>
            <p>$$m(b-a) \\le \\int_a^b f(x) \\, dx \\le M(b-a),$$</p>
            <p>e di conseguenza</p>
            <p>$$m \\le V_m(f) = \\frac{1}{b-a} \\int_a^b f(x) \\, dx \\le M.$$</p>
            <p><em>Dimostrazione.</em> Per ogni $x \\in [a,b]$ si ha $m \\le f(x) \\le M$. Integrando membro a membro su $[a,b]$ (è la stima più grossolana che si possa fare) e usando la monotonia dell'integrale:</p>
            <p>$$m(b-a) = \\int_a^b m \\, dx \\le \\int_a^b f(x) \\, dx \\le \\int_a^b M \\, dx = M(b-a).$$</p>
            <p>Dividendo per la lunghezza positiva $b - a \\gt 0$ si ottiene $m \\le \\frac{1}{b-a}\\int_a^b f \\le M$. $\\blacksquare$</p>`
          }
        ],
        formulas: [
          { label: "Valore medio integrale ($a \\lt b$)", latex: "V_m(f) = \\frac{1}{b-a} \\int_a^b f(x)\\, dx" },
          { label: "Stima del valore medio", latex: "m \\le V_m(f) \\le M" }
        ],
        extra_content: `<p>Dunque il valore medio di una funzione è <strong>sempre compreso tra l'estremo inferiore e l'estremo superiore</strong> dei suoi valori sull'intervallo. Se la funzione è costante, il valore medio coincide con tale costante.</p>`
      },

      {
        id: "s05-teorema-media",
        type: "section",
        title: "Teorema della media integrale",
        icon: "🎯",
        content: `<p>Cosa accade se richiediamo l'ulteriore ipotesi che $f$ sia <strong>continua</strong>?</p>
        <p>Nel caso discreto la media <em>non</em> è necessariamente assunta dai dati: la media tra $1$ e $2$ è $1.5$, che non è né $1$ né $2$. Nel caso continuo, invece, una funzione continua assume <strong>tutti</strong> i valori compresi tra il suo minimo e il suo massimo. Pertanto il valore medio deve necessariamente essere assunto dalla funzione in almeno un punto dell'intervallo.</p>
        <p><strong>Teorema della media integrale.</strong> Sia $f \\colon [a,b] \\to \\mathbb{R}$ continua, con $a \\lt b$. Allora esiste almeno un punto $c \\in [a,b]$ tale che</p>
        <p>$$f(c) = \\frac{1}{b-a} \\int_a^b f(x)\\, dx, \\qquad \\text{ossia} \\qquad \\int_a^b f(x)\\, dx = f(c)\\,(b-a).$$</p>`,
        subsections: [
          {
            subtitle: "Dimostrazione",
            content: `<p>Essendo $f$ continua sul chiuso e limitato $[a,b]$, per il <strong>teorema di Weierstrass</strong> ammette minimo assoluto $m$ e massimo assoluto $M$:</p>
            <p>$$m = \\min_{x \\in [a,b]} f(x), \\qquad M = \\max_{x \\in [a,b]} f(x).$$</p>
            <p>Per la stima del valore medio dimostrata sopra, l'integrale di $f$ è compreso tra $m(b-a)$ e $M(b-a)$, quantità che nel caso $f \\ge 0$ si interpretano come l'area del rettangolo di altezza minima $m$ e di quello di altezza massima $M$:</p>
            <p>$$m(b-a) \\le \\int_a^b f(x)\\, dx \\le M(b-a) \\quad \\Rightarrow \\quad m \\le \\frac{1}{b-a}\\int_a^b f(x)\\, dx \\le M.$$</p>
            <p>Poniamo $\\lambda := \\frac{1}{b-a}\\int_a^b f(x)\\, dx$: abbiamo mostrato che $m \\le \\lambda \\le M$.</p>
            <p>Poiché $f$ è continua su $[a,b]$, per il <strong>teorema dei valori intermedi</strong> essa assume tutti i valori compresi tra $m$ e $M$. Essendo $\\lambda \\in [m, M]$, esiste almeno un $c \\in [a,b]$ con</p>
            <p>$$f(c) = \\lambda = \\frac{1}{b-a}\\int_a^b f(x)\\, dx,$$</p>
            <p>e moltiplicando per $b-a$ si ottiene la tesi. $\\blacksquare$</p>`
          },
          {
            subtitle: "Significato geometrico",
            content: `<p>Supponiamo dapprima $f \\ge 0$ su $[a,b]$, come nel grafico qui sotto. In questo caso l'integrale coincide con l'area della regione di piano sottesa al grafico di $f$, e il teorema afferma che tale area coincide esattamente con l'area di un <strong>rettangolo</strong> avente come base l'intervallo $[a,b]$ e come altezza il valore $f(c)$ assunto dalla funzione in un opportuno punto intermedio $c$.</p>
            <figure class="figura" data-id="analisi1_lez39a_g1"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <metadata>
  <rdf:RDF xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
   <cc:Work>
    <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:format>image/svg+xml</dc:format>
    <dc:creator>
     <cc:Agent>
      <dc:title>Matplotlib v3.11.2, https://matplotlib.org/</dc:title>
     </cc:Agent>
    </dc:creator>
   </cc:Work>
  </rdf:RDF>
 </metadata>
 <defs>
  <style type="text/css">*{stroke-linejoin: round; stroke-linecap: butt}</style>
 </defs>
 <g id="analisi1_lez39a_g1-figure_1">
  <g id="analisi1_lez39a_g1-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez39a_g1-axes_1">
   <g id="analisi1_lez39a_g1-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez39a_g1-FillBetweenPolyCollection_1">
    <defs>
     <path id="analisi1_lez39a_g1-m6e54f40735" d="M 44.8 -36 
L 44.8 -36 
L 47.662312 -41.439863 
L 50.524623 -46.824777 
L 53.386935 -52.154744 
L 56.249246 -57.429762 
L 59.111558 -62.649832 
L 61.973869 -67.814954 
L 64.836181 -72.925128 
L 67.698492 -77.980354 
L 70.560804 -82.980632 
L 73.423116 -87.925961 
L 76.285427 -92.816343 
L 79.147739 -97.651776 
L 82.01005 -102.432262 
L 84.872362 -107.157799 
L 87.734673 -111.828388 
L 90.596985 -116.444029 
L 93.459296 -121.004722 
L 96.321608 -125.510467 
L 99.18392 -129.961264 
L 102.046231 -134.357112 
L 104.908543 -138.698013 
L 107.770854 -142.983965 
L 110.633166 -147.214969 
L 113.495477 -151.391025 
L 116.357789 -155.512134 
L 119.220101 -159.578293 
L 122.082412 -163.589505 
L 124.944724 -167.545769 
L 127.807035 -171.447085 
L 130.669347 -175.293452 
L 133.531658 -179.084872 
L 136.39397 -182.821343 
L 139.256281 -186.502866 
L 142.118593 -190.129441 
L 144.980905 -193.701068 
L 147.843216 -197.217747 
L 150.705528 -200.679478 
L 153.567839 -204.08626 
L 156.430151 -207.438095 
L 159.292462 -210.734981 
L 162.154774 -213.97692 
L 165.017085 -217.16391 
L 167.879397 -220.295952 
L 170.741709 -223.373046 
L 173.60402 -226.395192 
L 176.466332 -229.36239 
L 179.328643 -232.27464 
L 182.190955 -235.131941 
L 185.053266 -237.934295 
L 187.915578 -240.6817 
L 190.777889 -243.374157 
L 193.640201 -246.011666 
L 196.502513 -248.594227 
L 199.364824 -251.12184 
L 202.227136 -253.594505 
L 205.089447 -256.012222 
L 207.951759 -258.374991 
L 210.81407 -260.682811 
L 213.676382 -262.935683 
L 216.538693 -265.133608 
L 219.401005 -267.276584 
L 222.263317 -269.364612 
L 225.125628 -271.397692 
L 227.98794 -273.375824 
L 230.850251 -275.299008 
L 233.712563 -277.167243 
L 236.574874 -278.980531 
L 239.437186 -280.73887 
L 242.299497 -282.442262 
L 245.161809 -284.090705 
L 248.024121 -285.6842 
L 250.886432 -287.222747 
L 253.748744 -288.706346 
L 256.611055 -290.134997 
L 259.473367 -291.508699 
L 262.335678 -292.827454 
L 265.19799 -294.09126 
L 268.060302 -295.300119 
L 270.922613 -296.454029 
L 273.784925 -297.552991 
L 276.647236 -298.597005 
L 279.509548 -299.586071 
L 282.371859 -300.520189 
L 285.234171 -301.399359 
L 288.096482 -302.22358 
L 290.958794 -302.992854 
L 293.821106 -303.707179 
L 296.683417 -304.366556 
L 299.545729 -304.970986 
L 302.40804 -305.520467 
L 305.270352 -306.015 
L 308.132663 -306.454584 
L 310.994975 -306.839221 
L 313.857286 -307.16891 
L 316.719598 -307.44365 
L 319.58191 -307.663443 
L 322.444221 -307.828287 
L 325.306533 -307.938183 
L 328.168844 -307.993131 
L 331.031156 -307.993131 
L 333.893467 -307.938183 
L 336.755779 -307.828287 
L 339.61809 -307.663443 
L 342.480402 -307.44365 
L 345.342714 -307.16891 
L 348.205025 -306.839221 
L 351.067337 -306.454584 
L 353.929648 -306.015 
L 356.79196 -305.520467 
L 359.654271 -304.970986 
L 362.516583 -304.366556 
L 365.378894 -303.707179 
L 368.241206 -302.992854 
L 371.103518 -302.22358 
L 373.965829 -301.399359 
L 376.828141 -300.520189 
L 379.690452 -299.586071 
L 382.552764 -298.597005 
L 385.415075 -297.552991 
L 388.277387 -296.454029 
L 391.139698 -295.300119 
L 394.00201 -294.09126 
L 396.864322 -292.827454 
L 399.726633 -291.508699 
L 402.588945 -290.134997 
L 405.451256 -288.706346 
L 408.313568 -287.222747 
L 411.175879 -285.6842 
L 414.038191 -284.090705 
L 416.900503 -282.442262 
L 419.762814 -280.73887 
L 422.625126 -278.980531 
L 425.487437 -277.167243 
L 428.349749 -275.299008 
L 431.21206 -273.375824 
L 434.074372 -271.397692 
L 436.936683 -269.364612 
L 439.798995 -267.276584 
L 442.661307 -265.133608 
L 445.523618 -262.935683 
L 448.38593 -260.682811 
L 451.248241 -258.374991 
L 454.110553 -256.012222 
L 456.972864 -253.594505 
L 459.835176 -251.12184 
L 462.697487 -248.594227 
L 465.559799 -246.011666 
L 468.422111 -243.374157 
L 471.284422 -240.6817 
L 474.146734 -237.934295 
L 477.009045 -235.131941 
L 479.871357 -232.27464 
L 482.733668 -229.36239 
L 485.59598 -226.395192 
L 488.458291 -223.373046 
L 491.320603 -220.295952 
L 494.182915 -217.16391 
L 497.045226 -213.97692 
L 499.907538 -210.734981 
L 502.769849 -207.438095 
L 505.632161 -204.08626 
L 508.494472 -200.679478 
L 511.356784 -197.217747 
L 514.219095 -193.701068 
L 517.081407 -190.129441 
L 519.943719 -186.502866 
L 522.80603 -182.821343 
L 525.668342 -179.084872 
L 528.530653 -175.293452 
L 531.392965 -171.447085 
L 534.255276 -167.545769 
L 537.117588 -163.589505 
L 539.979899 -159.578293 
L 542.842211 -155.512134 
L 545.704523 -151.391025 
L 548.566834 -147.214969 
L 551.429146 -142.983965 
L 554.291457 -138.698013 
L 557.153769 -134.357112 
L 560.01608 -129.961264 
L 562.878392 -125.510467 
L 565.740704 -121.004722 
L 568.603015 -116.444029 
L 571.465327 -111.828388 
L 574.327638 -107.157799 
L 577.18995 -102.432262 
L 580.052261 -97.651776 
L 582.914573 -92.816343 
L 585.776884 -87.925961 
L 588.639196 -82.980632 
L 591.501508 -77.980354 
L 594.363819 -72.925128 
L 597.226131 -67.814954 
L 600.088442 -62.649832 
L 602.950754 -57.429762 
L 605.813065 -52.154744 
L 608.675377 -46.824777 
L 611.537688 -41.439863 
L 614.4 -36 
L 614.4 -36 
L 614.4 -36 
L 611.537688 -36 
L 608.675377 -36 
L 605.813065 -36 
L 602.950754 -36 
L 600.088442 -36 
L 597.226131 -36 
L 594.363819 -36 
L 591.501508 -36 
L 588.639196 -36 
L 585.776884 -36 
L 582.914573 -36 
L 580.052261 -36 
L 577.18995 -36 
L 574.327638 -36 
L 571.465327 -36 
L 568.603015 -36 
L 565.740704 -36 
L 562.878392 -36 
L 560.01608 -36 
L 557.153769 -36 
L 554.291457 -36 
L 551.429146 -36 
L 548.566834 -36 
L 545.704523 -36 
L 542.842211 -36 
L 539.979899 -36 
L 537.117588 -36 
L 534.255276 -36 
L 531.392965 -36 
L 528.530653 -36 
L 525.668342 -36 
L 522.80603 -36 
L 519.943719 -36 
L 517.081407 -36 
L 514.219095 -36 
L 511.356784 -36 
L 508.494472 -36 
L 505.632161 -36 
L 502.769849 -36 
L 499.907538 -36 
L 497.045226 -36 
L 494.182915 -36 
L 491.320603 -36 
L 488.458291 -36 
L 485.59598 -36 
L 482.733668 -36 
L 479.871357 -36 
L 477.009045 -36 
L 474.146734 -36 
L 471.284422 -36 
L 468.422111 -36 
L 465.559799 -36 
L 462.697487 -36 
L 459.835176 -36 
L 456.972864 -36 
L 454.110553 -36 
L 451.248241 -36 
L 448.38593 -36 
L 445.523618 -36 
L 442.661307 -36 
L 439.798995 -36 
L 436.936683 -36 
L 434.074372 -36 
L 431.21206 -36 
L 428.349749 -36 
L 425.487437 -36 
L 422.625126 -36 
L 419.762814 -36 
L 416.900503 -36 
L 414.038191 -36 
L 411.175879 -36 
L 408.313568 -36 
L 405.451256 -36 
L 402.588945 -36 
L 399.726633 -36 
L 396.864322 -36 
L 394.00201 -36 
L 391.139698 -36 
L 388.277387 -36 
L 385.415075 -36 
L 382.552764 -36 
L 379.690452 -36 
L 376.828141 -36 
L 373.965829 -36 
L 371.103518 -36 
L 368.241206 -36 
L 365.378894 -36 
L 362.516583 -36 
L 359.654271 -36 
L 356.79196 -36 
L 353.929648 -36 
L 351.067337 -36 
L 348.205025 -36 
L 345.342714 -36 
L 342.480402 -36 
L 339.61809 -36 
L 336.755779 -36 
L 333.893467 -36 
L 331.031156 -36 
L 328.168844 -36 
L 325.306533 -36 
L 322.444221 -36 
L 319.58191 -36 
L 316.719598 -36 
L 313.857286 -36 
L 310.994975 -36 
L 308.132663 -36 
L 305.270352 -36 
L 302.40804 -36 
L 299.545729 -36 
L 296.683417 -36 
L 293.821106 -36 
L 290.958794 -36 
L 288.096482 -36 
L 285.234171 -36 
L 282.371859 -36 
L 279.509548 -36 
L 276.647236 -36 
L 273.784925 -36 
L 270.922613 -36 
L 268.060302 -36 
L 265.19799 -36 
L 262.335678 -36 
L 259.473367 -36 
L 256.611055 -36 
L 253.748744 -36 
L 250.886432 -36 
L 248.024121 -36 
L 245.161809 -36 
L 242.299497 -36 
L 239.437186 -36 
L 236.574874 -36 
L 233.712563 -36 
L 230.850251 -36 
L 227.98794 -36 
L 225.125628 -36 
L 222.263317 -36 
L 219.401005 -36 
L 216.538693 -36 
L 213.676382 -36 
L 210.81407 -36 
L 207.951759 -36 
L 205.089447 -36 
L 202.227136 -36 
L 199.364824 -36 
L 196.502513 -36 
L 193.640201 -36 
L 190.777889 -36 
L 187.915578 -36 
L 185.053266 -36 
L 182.190955 -36 
L 179.328643 -36 
L 176.466332 -36 
L 173.60402 -36 
L 170.741709 -36 
L 167.879397 -36 
L 165.017085 -36 
L 162.154774 -36 
L 159.292462 -36 
L 156.430151 -36 
L 153.567839 -36 
L 150.705528 -36 
L 147.843216 -36 
L 144.980905 -36 
L 142.118593 -36 
L 139.256281 -36 
L 136.39397 -36 
L 133.531658 -36 
L 130.669347 -36 
L 127.807035 -36 
L 124.944724 -36 
L 122.082412 -36 
L 119.220101 -36 
L 116.357789 -36 
L 113.495477 -36 
L 110.633166 -36 
L 107.770854 -36 
L 104.908543 -36 
L 102.046231 -36 
L 99.18392 -36 
L 96.321608 -36 
L 93.459296 -36 
L 90.596985 -36 
L 87.734673 -36 
L 84.872362 -36 
L 82.01005 -36 
L 79.147739 -36 
L 76.285427 -36 
L 73.423116 -36 
L 70.560804 -36 
L 67.698492 -36 
L 64.836181 -36 
L 61.973869 -36 
L 59.111558 -36 
L 56.249246 -36 
L 53.386935 -36 
L 50.524623 -36 
L 47.662312 -36 
L 44.8 -36 
z
"/>
    </defs>
    <g clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)">
     <use xlink:href="#analisi1_lez39a_g1-m6e54f40735" x="0" y="400" style="fill: #7c4dff; fill-opacity: 0.15"/>
    </g>
   </g>
   <g id="analisi1_lez39a_g1-matplotlib.axis_1">
    <g id="analisi1_lez39a_g1-xtick_1">
     <g id="analisi1_lez39a_g1-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_2">
      <defs>
       <path id="analisi1_lez39a_g1-md4a8bee7c5" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez39a_g1-md4a8bee7c5" x="44.8" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_1">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(41.300625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39a_g1-DejaVuSans-13" d="M 2034 4250 
Q 1547 4250 1301 3770 
Q 1056 3291 1056 2328 
Q 1056 1369 1301 889 
Q 1547 409 2034 409 
Q 2525 409 2770 889 
Q 3016 1369 3016 2328 
Q 3016 3291 2770 3770 
Q 2525 4250 2034 4250 
z
M 2034 4750 
Q 2819 4750 3233 4129 
Q 3647 3509 3647 2328 
Q 3647 1150 3233 529 
Q 2819 -91 2034 -91 
Q 1250 -91 836 529 
Q 422 1150 422 2328 
Q 422 3509 836 4129 
Q 1250 4750 2034 4750 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39a_g1-xtick_2">
     <g id="analisi1_lez39a_g1-line2d_3">
      <path d="M 165.128 364 
L 165.128 24 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez39a_g1-md4a8bee7c5" x="165.128" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_2">
      <!-- 0.84 -->
      <g style="fill: currentColor" transform="translate(152.881906 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39a_g1-DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez39a_g1-DejaVuSans-1b" d="M 2034 2216 
Q 1584 2216 1326 1975 
Q 1069 1734 1069 1313 
Q 1069 891 1326 650 
Q 1584 409 2034 409 
Q 2484 409 2743 651 
Q 3003 894 3003 1313 
Q 3003 1734 2745 1975 
Q 2488 2216 2034 2216 
z
M 1403 2484 
Q 997 2584 770 2862 
Q 544 3141 544 3541 
Q 544 4100 942 4425 
Q 1341 4750 2034 4750 
Q 2731 4750 3128 4425 
Q 3525 4100 3525 3541 
Q 3525 3141 3298 2862 
Q 3072 2584 2669 2484 
Q 3125 2378 3379 2068 
Q 3634 1759 3634 1313 
Q 3634 634 3220 271 
Q 2806 -91 2034 -91 
Q 1263 -91 848 271 
Q 434 634 434 1313 
Q 434 1759 690 2068 
Q 947 2378 1403 2484 
z
M 1172 3481 
Q 1172 3119 1398 2916 
Q 1625 2713 2034 2713 
Q 2441 2713 2670 2916 
Q 2900 3119 2900 3481 
Q 2900 3844 2670 4047 
Q 2441 4250 2034 4250 
Q 1625 4250 1398 4047 
Q 1172 3844 1172 3481 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez39a_g1-DejaVuSans-17" d="M 2419 4116 
L 825 1625 
L 2419 1625 
L 2419 4116 
z
M 2253 4666 
L 3047 4666 
L 3047 1625 
L 3713 1625 
L 3713 1100 
L 3047 1100 
L 3047 0 
L 2419 0 
L 2419 1100 
L 313 1100 
L 313 1709 
L 2253 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-13"/>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-1b" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-17" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39a_g1-xtick_3">
     <g id="analisi1_lez39a_g1-line2d_5">
      <path d="M 187.2 364 
L 187.2 24 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez39a_g1-md4a8bee7c5" x="187.2" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_3">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(183.700625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39a_g1-DejaVuSans-14" d="M 794 531 
L 1825 531 
L 1825 4091 
L 703 3866 
L 703 4441 
L 1819 4666 
L 2450 4666 
L 2450 531 
L 3481 531 
L 3481 0 
L 794 0 
L 794 531 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39a_g1-xtick_4">
     <g id="analisi1_lez39a_g1-line2d_7">
      <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez39a_g1-md4a8bee7c5" x="329.6" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_4">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(326.100625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39a_g1-DejaVuSans-15" d="M 1228 531 
L 3431 531 
L 3431 0 
L 469 0 
L 469 531 
Q 828 903 1448 1529 
Q 2069 2156 2228 2338 
Q 2531 2678 2651 2914 
Q 2772 3150 2772 3378 
Q 2772 3750 2511 3984 
Q 2250 4219 1831 4219 
Q 1534 4219 1204 4116 
Q 875 4013 500 3803 
L 500 4441 
Q 881 4594 1212 4672 
Q 1544 4750 1819 4750 
Q 2544 4750 2975 4387 
Q 3406 4025 3406 3419 
Q 3406 3131 3298 2873 
Q 3191 2616 2906 2266 
Q 2828 2175 2409 1742 
Q 1991 1309 1228 531 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39a_g1-xtick_5">
     <g id="analisi1_lez39a_g1-line2d_9">
      <path d="M 472 364 
L 472 24 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez39a_g1-md4a8bee7c5" x="472" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_5">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(468.500625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39a_g1-DejaVuSans-16" d="M 2597 2516 
Q 3050 2419 3304 2112 
Q 3559 1806 3559 1356 
Q 3559 666 3084 287 
Q 2609 -91 1734 -91 
Q 1441 -91 1130 -33 
Q 819 25 488 141 
L 488 750 
Q 750 597 1062 519 
Q 1375 441 1716 441 
Q 2309 441 2620 675 
Q 2931 909 2931 1356 
Q 2931 1769 2642 2001 
Q 2353 2234 1838 2234 
L 1294 2234 
L 1294 2753 
L 1863 2753 
Q 2328 2753 2575 2939 
Q 2822 3125 2822 3475 
Q 2822 3834 2567 4026 
Q 2313 4219 1838 4219 
Q 1578 4219 1281 4162 
Q 984 4106 628 3988 
L 628 4550 
Q 988 4650 1302 4700 
Q 1616 4750 1894 4750 
Q 2613 4750 3031 4423 
Q 3450 4097 3450 3541 
Q 3450 3153 3228 2886 
Q 3006 2619 2597 2516 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39a_g1-xtick_6">
     <g id="analisi1_lez39a_g1-line2d_11">
      <path d="M 494.072 364 
L 494.072 24 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez39a_g1-md4a8bee7c5" x="494.072" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_6">
      <!-- 3.15 -->
      <g style="fill: currentColor" transform="translate(481.825906 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39a_g1-DejaVuSans-18" d="M 691 4666 
L 3169 4666 
L 3169 4134 
L 1269 4134 
L 1269 2991 
Q 1406 3038 1543 3061 
Q 1681 3084 1819 3084 
Q 2600 3084 3056 2656 
Q 3513 2228 3513 1497 
Q 3513 744 3044 326 
Q 2575 -91 1722 -91 
Q 1428 -91 1123 -41 
Q 819 9 494 109 
L 494 744 
Q 775 591 1075 516 
Q 1375 441 1709 441 
Q 2250 441 2565 725 
Q 2881 1009 2881 1497 
Q 2881 1984 2565 2268 
Q 2250 2553 1709 2553 
Q 1456 2553 1204 2497 
Q 953 2441 691 2322 
L 691 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-16"/>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-14" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-18" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39a_g1-xtick_7">
     <g id="analisi1_lez39a_g1-line2d_13">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez39a_g1-md4a8bee7c5" x="614.4" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_7">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(610.900625 378.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez39a_g1-matplotlib.axis_2">
    <g id="analisi1_lez39a_g1-ytick_1">
     <g id="analisi1_lez39a_g1-line2d_15">
      <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_16">
      <defs>
       <path id="analisi1_lez39a_g1-mb5ac5fe8bf" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez39a_g1-mb5ac5fe8bf" x="44.8" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_8">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(31.30125 368.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39a_g1-ytick_2">
     <g id="analisi1_lez39a_g1-line2d_17">
      <path d="M 44.8 296 
L 614.4 296 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez39a_g1-mb5ac5fe8bf" x="44.8" y="296" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_9">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(31.30125 300.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39a_g1-ytick_3">
     <g id="analisi1_lez39a_g1-line2d_19">
      <path d="M 44.8 228 
L 614.4 228 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_20">
      <g>
       <use xlink:href="#analisi1_lez39a_g1-mb5ac5fe8bf" x="44.8" y="228" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_10">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(31.30125 232.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39a_g1-ytick_4">
     <g id="analisi1_lez39a_g1-line2d_21">
      <path d="M 44.8 182.644 
L 614.4 182.644 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_22">
      <g>
       <use xlink:href="#analisi1_lez39a_g1-mb5ac5fe8bf" x="44.8" y="182.644" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_11">
      <!-- 2.67 -->
      <g style="fill: currentColor" transform="translate(13.807813 186.822711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39a_g1-DejaVuSans-19" d="M 2113 2584 
Q 1688 2584 1439 2293 
Q 1191 2003 1191 1497 
Q 1191 994 1439 701 
Q 1688 409 2113 409 
Q 2538 409 2786 701 
Q 3034 994 3034 1497 
Q 3034 2003 2786 2293 
Q 2538 2584 2113 2584 
z
M 3366 4563 
L 3366 3988 
Q 3128 4100 2886 4159 
Q 2644 4219 2406 4219 
Q 1781 4219 1451 3797 
Q 1122 3375 1075 2522 
Q 1259 2794 1537 2939 
Q 1816 3084 2150 3084 
Q 2853 3084 3261 2657 
Q 3669 2231 3669 1497 
Q 3669 778 3244 343 
Q 2819 -91 2113 -91 
Q 1303 -91 875 529 
Q 447 1150 447 2328 
Q 447 3434 972 4092 
Q 1497 4750 2381 4750 
Q 2619 4750 2861 4703 
Q 3103 4656 3366 4563 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez39a_g1-DejaVuSans-1a" d="M 525 4666 
L 3525 4666 
L 3525 4397 
L 1831 0 
L 1172 0 
L 2766 4134 
L 525 4134 
L 525 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-15"/>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-19" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-1a" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39a_g1-ytick_5">
     <g id="analisi1_lez39a_g1-line2d_23">
      <path d="M 44.8 160 
L 614.4 160 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_24">
      <g>
       <use xlink:href="#analisi1_lez39a_g1-mb5ac5fe8bf" x="44.8" y="160" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_12">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(31.30125 164.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39a_g1-ytick_6">
     <g id="analisi1_lez39a_g1-line2d_25">
      <path d="M 44.8 92 
L 614.4 92 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_26">
      <g>
       <use xlink:href="#analisi1_lez39a_g1-mb5ac5fe8bf" x="44.8" y="92" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_13">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(31.30125 96.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39a_g1-ytick_7">
     <g id="analisi1_lez39a_g1-line2d_27">
      <path d="M 44.8 24 
L 614.4 24 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39a_g1-line2d_28">
      <g>
       <use xlink:href="#analisi1_lez39a_g1-mb5ac5fe8bf" x="44.8" y="24" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39a_g1-text_14">
      <!-- 5 -->
      <g style="fill: currentColor" transform="translate(31.30125 28.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-18"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez39a_g1-line2d_29">
    <defs>
     <path id="analisi1_lez39a_g1-m539c1222d6" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez39a_g1-m539c1222d6" x="614.4" y="364" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez39a_g1-line2d_30">
    <defs>
     <path id="analisi1_lez39a_g1-mac9a35cab5" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez39a_g1-mac9a35cab5" x="44.8" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez39a_g1-line2d_31">
    <path d="M 44.8 364 
L 53.351126 347.911597 
L 61.902252 332.313611 
L 69.978315 318.032486 
L 78.054379 304.188801 
L 86.130442 290.782555 
L 94.206505 277.813749 
L 102.282569 265.282384 
L 109.88357 253.887756 
L 117.48457 242.880618 
L 125.085571 232.260971 
L 132.686572 222.028813 
L 140.287573 212.184146 
L 147.413511 203.306689 
L 154.53945 194.769801 
L 161.665388 186.573479 
L 168.791326 178.717725 
L 175.917264 171.202538 
L 183.043203 164.027919 
L 189.694078 157.638875 
L 196.344954 151.546503 
L 202.99583 145.750803 
L 209.646706 140.251775 
L 216.297581 135.049419 
L 222.948457 130.143735 
L 229.12427 125.8541 
L 235.300083 121.820269 
L 241.475897 118.042241 
L 247.65171 114.520018 
L 253.827523 111.253598 
L 260.003336 108.242983 
L 266.179149 105.488171 
L 272.354962 102.989163 
L 278.530776 100.745959 
L 284.231526 98.902355 
L 289.932277 97.276713 
L 295.633028 95.869035 
L 301.333778 94.679319 
L 307.034529 93.707567 
L 312.735279 92.953778 
L 318.43603 92.417952 
L 324.136781 92.100089 
L 329.837531 92.000189 
L 335.538282 92.118253 
L 341.239033 92.454279 
L 346.939783 93.008269 
L 352.640534 93.780221 
L 358.341284 94.770137 
L 364.042035 95.978016 
L 369.742786 97.403858 
L 375.443536 99.047663 
L 381.144287 100.909432 
L 386.845038 102.989163 
L 393.020851 105.488171 
L 399.196664 108.242983 
L 405.372477 111.253598 
L 411.54829 114.520018 
L 417.724103 118.042241 
L 423.899917 121.820269 
L 430.07573 125.8541 
L 436.251543 130.143735 
L 442.427356 134.689175 
L 449.078232 139.87034 
L 455.729108 145.348177 
L 462.379983 151.122686 
L 469.030859 157.193867 
L 475.681735 163.56172 
L 482.332611 170.226245 
L 489.458549 177.696023 
L 496.584487 185.506368 
L 503.710425 193.65728 
L 510.836364 202.14876 
L 517.962302 210.980808 
L 525.08824 220.153422 
L 532.689241 230.312925 
L 540.290242 240.859919 
L 547.891243 251.794402 
L 555.492244 263.116375 
L 563.093244 274.825838 
L 571.169308 287.691717 
L 579.245371 300.995035 
L 587.321435 314.735794 
L 595.397498 328.913992 
L 603.473561 343.52963 
L 612.024687 359.481806 
L 614.4 364 
L 614.4 364 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez39a_g1-line2d_32">
    <path d="M 44.8 182.666667 
L 614.4 182.666667 
L 614.4 182.666667 
" clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)" style="fill: none; stroke-dasharray: 7.4,3.2; stroke-dashoffset: 0; stroke: #2f9e8f; stroke-width: 2"/>
   </g>
   <g id="analisi1_lez39a_g1-patch_3">
    <path d="M 44.8 364 
L 44.8 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez39a_g1-patch_4">
    <path d="M 44.8 364 
L 614.4 364 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez39a_g1-text_15">
    <g style="fill: currentColor" transform="translate(171.128 176.644) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez39a_g1-DejaVuSans-Oblique-46" d="M 3431 3366 
L 3316 2797 
Q 3109 2947 2876 3022 
Q 2644 3097 2394 3097 
Q 2119 3097 1870 3000 
Q 1622 2903 1453 2725 
Q 1184 2453 1037 2087 
Q 891 1722 891 1331 
Q 891 859 1127 628 
Q 1363 397 1844 397 
Q 2081 397 2348 469 
Q 2616 541 2906 684 
L 2797 116 
Q 2547 13 2283 -39 
Q 2019 -91 1741 -91 
Q 1044 -91 669 257 
Q 294 606 294 1253 
Q 294 1797 489 2255 
Q 684 2713 1069 3078 
Q 1331 3328 1684 3456 
Q 2038 3584 2456 3584 
Q 2700 3584 2940 3529 
Q 3181 3475 3431 3366 
z
" transform="scale(0.015625)"/>
     </defs>
     <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-Oblique-46"/>
     <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-14" transform="translate(54.980469 -14.999951) scale(0.7)"/>
    </g>
   </g>
   <g id="analisi1_lez39a_g1-text_16">
    <g style="fill: currentColor" transform="translate(500.072 176.644) scale(0.11 -0.11)">
     <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-Oblique-46"/>
     <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-15" transform="translate(54.980469 -14.999951) scale(0.7)"/>
    </g>
   </g>
   <g id="analisi1_lez39a_g1-line2d_33">
    <defs>
     <path id="analisi1_lez39a_g1-m7a550702da" d="M 0 2.75 
C 0.729309 2.75 1.428845 2.460243 1.944544 1.944544 
C 2.460243 1.428845 2.75 0.729309 2.75 0 
C 2.75 -0.729309 2.460243 -1.428845 1.944544 -1.944544 
C 1.428845 -2.460243 0.729309 -2.75 0 -2.75 
C -0.729309 -2.75 -1.428845 -2.460243 -1.944544 -1.944544 
C -2.460243 -1.428845 -2.75 -0.729309 -2.75 0 
C -2.75 0.729309 -2.460243 1.428845 -1.944544 1.944544 
C -1.428845 2.460243 -0.729309 2.75 0 2.75 
z
" style="stroke: #7c4dff"/>
    </defs>
    <g clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)">
     <use xlink:href="#analisi1_lez39a_g1-m7a550702da" x="165.128" y="182.644" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez39a_g1-line2d_34">
    <g clip-path="url(#analisi1_lez39a_g1-p6acb77d7a9)">
     <use xlink:href="#analisi1_lez39a_g1-m7a550702da" x="494.072" y="182.644" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez39a_g1-legend_1">
    <g id="analisi1_lez39a_g1-line2d_35">
     <path d="M 535.09 38.408281 
L 546.09 38.408281 
L 557.09 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez39a_g1-text_17">
     <!-- f(x) -->
     <g style="fill: currentColor" transform="translate(565.89 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez39a_g1-DejaVuSans-49" d="M 2375 4863 
L 2375 4384 
L 1825 4384 
Q 1516 4384 1395 4259 
Q 1275 4134 1275 3809 
L 1275 3500 
L 2222 3500 
L 2222 3053 
L 1275 3053 
L 1275 0 
L 697 0 
L 697 3053 
L 147 3053 
L 147 3500 
L 697 3500 
L 697 3744 
Q 697 4328 969 4595 
Q 1241 4863 1831 4863 
L 2375 4863 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez39a_g1-DejaVuSans-b" d="M 1984 4856 
Q 1566 4138 1362 3434 
Q 1159 2731 1159 2009 
Q 1159 1288 1364 580 
Q 1569 -128 1984 -844 
L 1484 -844 
Q 1016 -109 783 600 
Q 550 1309 550 2009 
Q 550 2706 781 3412 
Q 1013 4119 1484 4856 
L 1984 4856 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez39a_g1-DejaVuSans-5b" d="M 3513 3500 
L 2247 1797 
L 3578 0 
L 2900 0 
L 1881 1375 
L 863 0 
L 184 0 
L 1544 1831 
L 300 3500 
L 978 3500 
L 1906 2253 
L 2834 3500 
L 3513 3500 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez39a_g1-DejaVuSans-c" d="M 513 4856 
L 1013 4856 
Q 1481 4119 1714 3412 
Q 1947 2706 1947 2009 
Q 1947 1309 1714 600 
Q 1481 -109 1013 -844 
L 513 -844 
Q 928 -128 1133 580 
Q 1338 1288 1338 2009 
Q 1338 2731 1133 3434 
Q 928 4138 513 4856 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-49"/>
      <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-b" transform="translate(35.203125 0)"/>
      <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-5b" transform="translate(74.21875 0)"/>
      <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-c" transform="translate(133.40625 0)"/>
     </g>
    </g>
    <g id="analisi1_lez39a_g1-line2d_36">
     <path d="M 535.09 54.910859 
L 546.09 54.910859 
L 557.09 54.910859 
" style="fill: none; stroke-dasharray: 7.4,3.2; stroke-dashoffset: 0; stroke: #2f9e8f; stroke-width: 2"/>
    </g>
    <g id="analisi1_lez39a_g1-text_18">
     <g style="fill: currentColor" transform="translate(565.89 58.760859) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez39a_g1-DejaVuSans-Oblique-5c" d="M 1588 -325 
Q 1188 -997 936 -1164 
Q 684 -1331 294 -1331 
L -159 -1331 
L -63 -850 
L 269 -850 
Q 509 -850 678 -719 
Q 847 -588 1056 -206 
L 1234 128 
L 459 3500 
L 1069 3500 
L 1650 819 
L 3256 3500 
L 3859 3500 
L 1588 -325 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez39a_g1-DejaVuSans-20" d="M 678 2906 
L 4684 2906 
L 4684 2381 
L 678 2381 
L 678 2906 
z
M 678 1631 
L 4684 1631 
L 4684 1100 
L 678 1100 
L 678 1631 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez39a_g1-DejaVuSans-Oblique-49" d="M 3059 4863 
L 2969 4384 
L 2419 4384 
Q 2106 4384 1964 4261 
Q 1822 4138 1753 3809 
L 1691 3500 
L 2638 3500 
L 2553 3053 
L 1606 3053 
L 1013 0 
L 434 0 
L 1031 3053 
L 481 3053 
L 563 3500 
L 1113 3500 
L 1159 3744 
Q 1278 4363 1576 4613 
Q 1875 4863 2516 4863 
L 3059 4863 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-Oblique-5c" transform="translate(0 0.015625)"/>
      <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-20" transform="translate(78.662109 0.015625)"/>
      <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-Oblique-49" transform="translate(181.933594 0.015625)"/>
      <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-b" transform="translate(217.138672 0.015625)"/>
      <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-Oblique-46" transform="translate(256.152344 0.015625)"/>
      <use xlink:href="#analisi1_lez39a_g1-DejaVuSans-c" transform="translate(311.132812 0.015625)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez39a_g1-p6acb77d7a9">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>
            <p>Se invece $f$ assume anche valori negativi, questa lettura va corretta: l'integrale rappresenta un'<strong>area con segno</strong> (positiva dove $f \\gt 0$, negativa dove $f \\lt 0$), mentre l'area geometrica è per definizione non negativa. In generale, dunque, l'enunciato va letto così: $f(c)$ è il <strong>valore costante equivalente</strong> a $f$, cioè quell'unica costante che, sostituita a $f$, produce sullo stesso intervallo il medesimo integrale (la medesima area con segno).</p>`
          }
        ],
        formulas: [
          { label: "Teorema della media integrale", latex: "\\int_a^b f(x)\\, dx = f(c)\\,(b-a), \\quad c \\in [a,b]" }
        ]
      },

      {
        id: "s06-integrazione-parabola",
        type: "integrazione_box",
        title: "Integrazione — non detto dal docente: valore medio di una parabola",
        icon: "➕",
        content: `<p><em>Questo esempio non è stato svolto a lezione, ma serve a mostrare come si passa dall'enunciato del teorema al calcolo esplicito; è costruito sulla funzione rappresentata nel grafico precedente.</em></p>
        <p>Consideriamo</p>
        <p>$$f(x) = -(x-2)^2 + 4 = 4x - x^2, \\qquad x \\in [0,4].$$</p>
        <p>La funzione è un polinomio, dunque continua su $[0,4]$ (anzi di classe $C^1$): sono soddisfatte sia le ipotesi del criterio di integrabilità, sia quelle del teorema della media integrale. Inoltre $f(x) \\ge 0$ su $[0,4]$, quindi l'integrale si interpreta davvero come l'area della regione colorata nel grafico.</p>
        <p><strong>Passo 1 — il valore dell'integrale.</strong> Ammettendo noto (come sarà immediato con il Teorema Fondamentale) che</p>
        <p>$$\\int_0^4 \\bigl(4x - x^2\\bigr)\\, dx = \\left[ 2x^2 - \\frac{x^3}{3} \\right]_0^4 = 32 - \\frac{64}{3} = \\frac{32}{3},$$</p>
        <p>abbiamo il valore dell'area sottesa.</p>
        <p><strong>Passo 2 — il valore medio.</strong> Poiché $b - a = 4 - 0 = 4$,</p>
        <p>$$V_m(f) = \\frac{1}{b-a}\\int_a^b f(x)\\, dx = \\frac{1}{4}\\cdot\\frac{32}{3} = \\frac{8}{3} \\approx 2.67.$$</p>
        <p>È questa la quota della retta orizzontale tratteggiata nel grafico: il rettangolo di base $[0,4]$ e altezza $\\frac{8}{3}$ ha area $4 \\cdot \\frac{8}{3} = \\frac{32}{3}$, esattamente l'area sottesa al grafico.</p>
        <p><strong>Passo 3 — verifica della stima.</strong> Su $[0,4]$ si ha $m = \\min f = f(0) = f(4) = 0$ e $M = \\max f = f(2) = 4$. In effetti $0 \\le \\frac{8}{3} \\le 4$, in accordo con $m \\le V_m(f) \\le M$.</p>
        <p><strong>Passo 4 — ricerca dei punti $c$.</strong> Risolviamo $f(c) = V_m(f)$:</p>
        <p>$$-(c-2)^2 + 4 = \\frac{8}{3} \\iff (c-2)^2 = 4 - \\frac{8}{3} = \\frac{4}{3} \\iff c - 2 = \\pm\\frac{2}{\\sqrt{3}}.$$</p>
        <p>Si ottengono i due punti</p>
        <p>$$c_1 = 2 - \\frac{2}{\\sqrt{3}} \\approx 0.845, \\qquad c_2 = 2 + \\frac{2}{\\sqrt{3}} \\approx 3.155,$$</p>
        <p>entrambi appartenenti a $[0,4]$: sono proprio i punti evidenziati nel grafico. Si noti che il punto $c$ del teorema in generale <strong>non è unico</strong>: il teorema afferma solo che ne esiste almeno uno.</p>`
      },

      {
        id: "s07-motivazione",
        type: "section",
        title: "Motivazione: il legame tra derivazione e integrazione",
        icon: "🔗",
        content: `<p>Negli esempi elementari di calcolo delle aree abbiamo osservato una corrispondenza singolare. Consideriamo l'area sottesa da una funzione costante o da una retta, calcolata a partire da un punto fissato fino a un punto <strong>variabile</strong> $x$.</p>`,
        subsections: [
          {
            subtitle: "Esempio 1 — la funzione costante $f(t)=1$",
            content: `<p>Integrando $f(t) = 1$ a partire dal punto $1$ fino a $x$, con $x \\ge 1$, la regione sottesa è un rettangolo di altezza $1$ e base $[1,x]$: otteniamo quindi la lunghezza della base,</p>
            <p>$$\\int_1^x 1 \\, dt = x - 1 \\qquad (x \\ge 1).$$</p>
            <p>Derivando rispetto a $x$ questo oggetto:</p>
            <p>$$\\frac{d}{dx}(x-1) = 1.$$</p>
            <p>Ritroviamo esattamente la funzione integranda.</p>`
          },
          {
            subtitle: "Esempio 2 — la retta $y = t$",
            content: `<p>Vogliamo calcolare l'area sottesa dalla retta $y = t$ nell'intervallo tra $0$ e un punto variabile $x \\ge 0$ (usiamo la variabile muta $t$ nell'integrale per non confonderla con l'estremo di integrazione $x$).</p>
            <p>Per $x \\ge 0$ la regione triangolare compresa tra $0$ e $x$ sotto la retta ha base $x$ e altezza $x$, dunque</p>
            <p>$$\\int_0^x t \\, dt = \\frac{\\text{base} \\cdot \\text{altezza}}{2} = \\frac{x^2}{2} \\qquad (x \\ge 0).$$</p>
            <figure class="figura" data-id="analisi1_lez39b_g1"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <metadata>
  <rdf:RDF xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
   <cc:Work>
    <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:format>image/svg+xml</dc:format>
    <dc:creator>
     <cc:Agent>
      <dc:title>Matplotlib v3.11.2, https://matplotlib.org/</dc:title>
     </cc:Agent>
    </dc:creator>
   </cc:Work>
  </rdf:RDF>
 </metadata>
 <defs>
  <style type="text/css">*{stroke-linejoin: round; stroke-linecap: butt}</style>
 </defs>
 <g id="analisi1_lez39b_g1-figure_1">
  <g id="analisi1_lez39b_g1-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez39b_g1-axes_1">
   <g id="analisi1_lez39b_g1-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez39b_g1-FillBetweenPolyCollection_1">
    <defs>
     <path id="analisi1_lez39b_g1-ma8c4d11460" d="M 44.8 -36 
L 44.8 -36 
L 46.708208 -37.139028 
L 48.616415 -38.278057 
L 50.524623 -39.417085 
L 52.432831 -40.556114 
L 54.341039 -41.695142 
L 56.249246 -42.834171 
L 58.157454 -43.973199 
L 60.065662 -45.112228 
L 61.973869 -46.251256 
L 63.882077 -47.390285 
L 65.790285 -48.529313 
L 67.698492 -49.668342 
L 69.6067 -50.80737 
L 71.514908 -51.946399 
L 73.423116 -53.085427 
L 75.331323 -54.224456 
L 77.239531 -55.363484 
L 79.147739 -56.502513 
L 81.055946 -57.641541 
L 82.964154 -58.78057 
L 84.872362 -59.919598 
L 86.78057 -61.058626 
L 88.688777 -62.197655 
L 90.596985 -63.336683 
L 92.505193 -64.475712 
L 94.4134 -65.61474 
L 96.321608 -66.753769 
L 98.229816 -67.892797 
L 100.138023 -69.031826 
L 102.046231 -70.170854 
L 103.954439 -71.309883 
L 105.862647 -72.448911 
L 107.770854 -73.58794 
L 109.679062 -74.726968 
L 111.58727 -75.865997 
L 113.495477 -77.005025 
L 115.403685 -78.144054 
L 117.311893 -79.283082 
L 119.220101 -80.422111 
L 121.128308 -81.561139 
L 123.036516 -82.700168 
L 124.944724 -83.839196 
L 126.852931 -84.978224 
L 128.761139 -86.117253 
L 130.669347 -87.256281 
L 132.577554 -88.39531 
L 134.485762 -89.534338 
L 136.39397 -90.673367 
L 138.302178 -91.812395 
L 140.210385 -92.951424 
L 142.118593 -94.090452 
L 144.026801 -95.229481 
L 145.935008 -96.368509 
L 147.843216 -97.507538 
L 149.751424 -98.646566 
L 151.659631 -99.785595 
L 153.567839 -100.924623 
L 155.476047 -102.063652 
L 157.384255 -103.20268 
L 159.292462 -104.341709 
L 161.20067 -105.480737 
L 163.108878 -106.619765 
L 165.017085 -107.758794 
L 166.925293 -108.897822 
L 168.833501 -110.036851 
L 170.741709 -111.175879 
L 172.649916 -112.314908 
L 174.558124 -113.453936 
L 176.466332 -114.592965 
L 178.374539 -115.731993 
L 180.282747 -116.871022 
L 182.190955 -118.01005 
L 184.099162 -119.149079 
L 186.00737 -120.288107 
L 187.915578 -121.427136 
L 189.823786 -122.566164 
L 191.731993 -123.705193 
L 193.640201 -124.844221 
L 195.548409 -125.98325 
L 197.456616 -127.122278 
L 199.364824 -128.261307 
L 201.273032 -129.400335 
L 203.18124 -130.539363 
L 205.089447 -131.678392 
L 206.997655 -132.81742 
L 208.905863 -133.956449 
L 210.81407 -135.095477 
L 212.722278 -136.234506 
L 214.630486 -137.373534 
L 216.538693 -138.512563 
L 218.446901 -139.651591 
L 220.355109 -140.79062 
L 222.263317 -141.929648 
L 224.171524 -143.068677 
L 226.079732 -144.207705 
L 227.98794 -145.346734 
L 229.896147 -146.485762 
L 231.804355 -147.624791 
L 233.712563 -148.763819 
L 235.620771 -149.902848 
L 237.528978 -151.041876 
L 239.437186 -152.180905 
L 241.345394 -153.319933 
L 243.253601 -154.458961 
L 245.161809 -155.59799 
L 247.070017 -156.737018 
L 248.978224 -157.876047 
L 250.886432 -159.015075 
L 252.79464 -160.154104 
L 254.702848 -161.293132 
L 256.611055 -162.432161 
L 258.519263 -163.571189 
L 260.427471 -164.710218 
L 262.335678 -165.849246 
L 264.243886 -166.988275 
L 266.152094 -168.127303 
L 268.060302 -169.266332 
L 269.968509 -170.40536 
L 271.876717 -171.544389 
L 273.784925 -172.683417 
L 275.693132 -173.822446 
L 277.60134 -174.961474 
L 279.509548 -176.100503 
L 281.417755 -177.239531 
L 283.325963 -178.378559 
L 285.234171 -179.517588 
L 287.142379 -180.656616 
L 289.050586 -181.795645 
L 290.958794 -182.934673 
L 292.867002 -184.073702 
L 294.775209 -185.21273 
L 296.683417 -186.351759 
L 298.591625 -187.490787 
L 300.499832 -188.629816 
L 302.40804 -189.768844 
L 304.316248 -190.907873 
L 306.224456 -192.046901 
L 308.132663 -193.18593 
L 310.040871 -194.324958 
L 311.949079 -195.463987 
L 313.857286 -196.603015 
L 315.765494 -197.742044 
L 317.673702 -198.881072 
L 319.58191 -200.020101 
L 321.490117 -201.159129 
L 323.398325 -202.298157 
L 325.306533 -203.437186 
L 327.21474 -204.576214 
L 329.122948 -205.715243 
L 331.031156 -206.854271 
L 332.939363 -207.9933 
L 334.847571 -209.132328 
L 336.755779 -210.271357 
L 338.663987 -211.410385 
L 340.572194 -212.549414 
L 342.480402 -213.688442 
L 344.38861 -214.827471 
L 346.296817 -215.966499 
L 348.205025 -217.105528 
L 350.113233 -218.244556 
L 352.021441 -219.383585 
L 353.929648 -220.522613 
L 355.837856 -221.661642 
L 357.746064 -222.80067 
L 359.654271 -223.939698 
L 361.562479 -225.078727 
L 363.470687 -226.217755 
L 365.378894 -227.356784 
L 367.287102 -228.495812 
L 369.19531 -229.634841 
L 371.103518 -230.773869 
L 373.011725 -231.912898 
L 374.919933 -233.051926 
L 376.828141 -234.190955 
L 378.736348 -235.329983 
L 380.644556 -236.469012 
L 382.552764 -237.60804 
L 384.460972 -238.747069 
L 386.369179 -239.886097 
L 388.277387 -241.025126 
L 390.185595 -242.164154 
L 392.093802 -243.303183 
L 394.00201 -244.442211 
L 395.910218 -245.58124 
L 397.818425 -246.720268 
L 399.726633 -247.859296 
L 401.634841 -248.998325 
L 403.543049 -250.137353 
L 405.451256 -251.276382 
L 407.359464 -252.41541 
L 409.267672 -253.554439 
L 411.175879 -254.693467 
L 413.084087 -255.832496 
L 414.992295 -256.971524 
L 416.900503 -258.110553 
L 418.80871 -259.249581 
L 420.716918 -260.38861 
L 422.625126 -261.527638 
L 424.533333 -262.666667 
L 424.533333 -36 
L 424.533333 -36 
L 422.625126 -36 
L 420.716918 -36 
L 418.80871 -36 
L 416.900503 -36 
L 414.992295 -36 
L 413.084087 -36 
L 411.175879 -36 
L 409.267672 -36 
L 407.359464 -36 
L 405.451256 -36 
L 403.543049 -36 
L 401.634841 -36 
L 399.726633 -36 
L 397.818425 -36 
L 395.910218 -36 
L 394.00201 -36 
L 392.093802 -36 
L 390.185595 -36 
L 388.277387 -36 
L 386.369179 -36 
L 384.460972 -36 
L 382.552764 -36 
L 380.644556 -36 
L 378.736348 -36 
L 376.828141 -36 
L 374.919933 -36 
L 373.011725 -36 
L 371.103518 -36 
L 369.19531 -36 
L 367.287102 -36 
L 365.378894 -36 
L 363.470687 -36 
L 361.562479 -36 
L 359.654271 -36 
L 357.746064 -36 
L 355.837856 -36 
L 353.929648 -36 
L 352.021441 -36 
L 350.113233 -36 
L 348.205025 -36 
L 346.296817 -36 
L 344.38861 -36 
L 342.480402 -36 
L 340.572194 -36 
L 338.663987 -36 
L 336.755779 -36 
L 334.847571 -36 
L 332.939363 -36 
L 331.031156 -36 
L 329.122948 -36 
L 327.21474 -36 
L 325.306533 -36 
L 323.398325 -36 
L 321.490117 -36 
L 319.58191 -36 
L 317.673702 -36 
L 315.765494 -36 
L 313.857286 -36 
L 311.949079 -36 
L 310.040871 -36 
L 308.132663 -36 
L 306.224456 -36 
L 304.316248 -36 
L 302.40804 -36 
L 300.499832 -36 
L 298.591625 -36 
L 296.683417 -36 
L 294.775209 -36 
L 292.867002 -36 
L 290.958794 -36 
L 289.050586 -36 
L 287.142379 -36 
L 285.234171 -36 
L 283.325963 -36 
L 281.417755 -36 
L 279.509548 -36 
L 277.60134 -36 
L 275.693132 -36 
L 273.784925 -36 
L 271.876717 -36 
L 269.968509 -36 
L 268.060302 -36 
L 266.152094 -36 
L 264.243886 -36 
L 262.335678 -36 
L 260.427471 -36 
L 258.519263 -36 
L 256.611055 -36 
L 254.702848 -36 
L 252.79464 -36 
L 250.886432 -36 
L 248.978224 -36 
L 247.070017 -36 
L 245.161809 -36 
L 243.253601 -36 
L 241.345394 -36 
L 239.437186 -36 
L 237.528978 -36 
L 235.620771 -36 
L 233.712563 -36 
L 231.804355 -36 
L 229.896147 -36 
L 227.98794 -36 
L 226.079732 -36 
L 224.171524 -36 
L 222.263317 -36 
L 220.355109 -36 
L 218.446901 -36 
L 216.538693 -36 
L 214.630486 -36 
L 212.722278 -36 
L 210.81407 -36 
L 208.905863 -36 
L 206.997655 -36 
L 205.089447 -36 
L 203.18124 -36 
L 201.273032 -36 
L 199.364824 -36 
L 197.456616 -36 
L 195.548409 -36 
L 193.640201 -36 
L 191.731993 -36 
L 189.823786 -36 
L 187.915578 -36 
L 186.00737 -36 
L 184.099162 -36 
L 182.190955 -36 
L 180.282747 -36 
L 178.374539 -36 
L 176.466332 -36 
L 174.558124 -36 
L 172.649916 -36 
L 170.741709 -36 
L 168.833501 -36 
L 166.925293 -36 
L 165.017085 -36 
L 163.108878 -36 
L 161.20067 -36 
L 159.292462 -36 
L 157.384255 -36 
L 155.476047 -36 
L 153.567839 -36 
L 151.659631 -36 
L 149.751424 -36 
L 147.843216 -36 
L 145.935008 -36 
L 144.026801 -36 
L 142.118593 -36 
L 140.210385 -36 
L 138.302178 -36 
L 136.39397 -36 
L 134.485762 -36 
L 132.577554 -36 
L 130.669347 -36 
L 128.761139 -36 
L 126.852931 -36 
L 124.944724 -36 
L 123.036516 -36 
L 121.128308 -36 
L 119.220101 -36 
L 117.311893 -36 
L 115.403685 -36 
L 113.495477 -36 
L 111.58727 -36 
L 109.679062 -36 
L 107.770854 -36 
L 105.862647 -36 
L 103.954439 -36 
L 102.046231 -36 
L 100.138023 -36 
L 98.229816 -36 
L 96.321608 -36 
L 94.4134 -36 
L 92.505193 -36 
L 90.596985 -36 
L 88.688777 -36 
L 86.78057 -36 
L 84.872362 -36 
L 82.964154 -36 
L 81.055946 -36 
L 79.147739 -36 
L 77.239531 -36 
L 75.331323 -36 
L 73.423116 -36 
L 71.514908 -36 
L 69.6067 -36 
L 67.698492 -36 
L 65.790285 -36 
L 63.882077 -36 
L 61.973869 -36 
L 60.065662 -36 
L 58.157454 -36 
L 56.249246 -36 
L 54.341039 -36 
L 52.432831 -36 
L 50.524623 -36 
L 48.616415 -36 
L 46.708208 -36 
L 44.8 -36 
z
"/>
    </defs>
    <g clip-path="url(#analisi1_lez39b_g1-pb9ac8a81d0)">
     <use xlink:href="#analisi1_lez39b_g1-ma8c4d11460" x="0" y="400" style="fill: #7c4dff; fill-opacity: 0.15"/>
    </g>
   </g>
   <g id="analisi1_lez39b_g1-matplotlib.axis_1">
    <g id="analisi1_lez39b_g1-xtick_1">
     <g id="analisi1_lez39b_g1-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez39b_g1-pb9ac8a81d0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_g1-line2d_2">
      <defs>
       <path id="analisi1_lez39b_g1-mf6095ef379" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez39b_g1-mf6095ef379" x="44.8" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_g1-text_1">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(41.300625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39b_g1-DejaVuSans-13" d="M 2034 4250 
Q 1547 4250 1301 3770 
Q 1056 3291 1056 2328 
Q 1056 1369 1301 889 
Q 1547 409 2034 409 
Q 2525 409 2770 889 
Q 3016 1369 3016 2328 
Q 3016 3291 2770 3770 
Q 2525 4250 2034 4250 
z
M 2034 4750 
Q 2819 4750 3233 4129 
Q 3647 3509 3647 2328 
Q 3647 1150 3233 529 
Q 2819 -91 2034 -91 
Q 1250 -91 836 529 
Q 422 1150 422 2328 
Q 422 3509 836 4129 
Q 1250 4750 2034 4750 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_g1-xtick_2">
     <g id="analisi1_lez39b_g1-line2d_3">
      <path d="M 234.666667 364 
L 234.666667 24 
" clip-path="url(#analisi1_lez39b_g1-pb9ac8a81d0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_g1-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez39b_g1-mf6095ef379" x="234.666667" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_g1-text_2">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(231.167292 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39b_g1-DejaVuSans-14" d="M 794 531 
L 1825 531 
L 1825 4091 
L 703 3866 
L 703 4441 
L 1819 4666 
L 2450 4666 
L 2450 531 
L 3481 531 
L 3481 0 
L 794 0 
L 794 531 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_g1-xtick_3">
     <g id="analisi1_lez39b_g1-line2d_5">
      <path d="M 424.533333 364 
L 424.533333 24 
" clip-path="url(#analisi1_lez39b_g1-pb9ac8a81d0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_g1-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez39b_g1-mf6095ef379" x="424.533333" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_g1-text_3">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(421.033958 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39b_g1-DejaVuSans-15" d="M 1228 531 
L 3431 531 
L 3431 0 
L 469 0 
L 469 531 
Q 828 903 1448 1529 
Q 2069 2156 2228 2338 
Q 2531 2678 2651 2914 
Q 2772 3150 2772 3378 
Q 2772 3750 2511 3984 
Q 2250 4219 1831 4219 
Q 1534 4219 1204 4116 
Q 875 4013 500 3803 
L 500 4441 
Q 881 4594 1212 4672 
Q 1544 4750 1819 4750 
Q 2544 4750 2975 4387 
Q 3406 4025 3406 3419 
Q 3406 3131 3298 2873 
Q 3191 2616 2906 2266 
Q 2828 2175 2409 1742 
Q 1991 1309 1228 531 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_g1-xtick_4">
     <g id="analisi1_lez39b_g1-line2d_7">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez39b_g1-pb9ac8a81d0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_g1-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez39b_g1-mf6095ef379" x="614.4" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_g1-text_4">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(610.900625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39b_g1-DejaVuSans-16" d="M 2597 2516 
Q 3050 2419 3304 2112 
Q 3559 1806 3559 1356 
Q 3559 666 3084 287 
Q 2609 -91 1734 -91 
Q 1441 -91 1130 -33 
Q 819 25 488 141 
L 488 750 
Q 750 597 1062 519 
Q 1375 441 1716 441 
Q 2309 441 2620 675 
Q 2931 909 2931 1356 
Q 2931 1769 2642 2001 
Q 2353 2234 1838 2234 
L 1294 2234 
L 1294 2753 
L 1863 2753 
Q 2328 2753 2575 2939 
Q 2822 3125 2822 3475 
Q 2822 3834 2567 4026 
Q 2313 4219 1838 4219 
Q 1578 4219 1281 4162 
Q 984 4106 628 3988 
L 628 4550 
Q 988 4650 1302 4700 
Q 1616 4750 1894 4750 
Q 2613 4750 3031 4423 
Q 3450 4097 3450 3541 
Q 3450 3153 3228 2886 
Q 3006 2619 2597 2516 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-16"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez39b_g1-matplotlib.axis_2">
    <g id="analisi1_lez39b_g1-ytick_1">
     <g id="analisi1_lez39b_g1-line2d_9">
      <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez39b_g1-pb9ac8a81d0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_g1-line2d_10">
      <defs>
       <path id="analisi1_lez39b_g1-m13178aadcb" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez39b_g1-m13178aadcb" x="44.8" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_g1-text_5">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(31.30125 368.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_g1-ytick_2">
     <g id="analisi1_lez39b_g1-line2d_11">
      <path d="M 44.8 250.666667 
L 614.4 250.666667 
" clip-path="url(#analisi1_lez39b_g1-pb9ac8a81d0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_g1-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez39b_g1-m13178aadcb" x="44.8" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_g1-text_6">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(31.30125 254.845378) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_g1-ytick_3">
     <g id="analisi1_lez39b_g1-line2d_13">
      <path d="M 44.8 137.333333 
L 614.4 137.333333 
" clip-path="url(#analisi1_lez39b_g1-pb9ac8a81d0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_g1-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez39b_g1-m13178aadcb" x="44.8" y="137.333333" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_g1-text_7">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(31.30125 141.512044) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_g1-ytick_4">
     <g id="analisi1_lez39b_g1-line2d_15">
      <path d="M 44.8 24 
L 614.4 24 
" clip-path="url(#analisi1_lez39b_g1-pb9ac8a81d0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_g1-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez39b_g1-m13178aadcb" x="44.8" y="24" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_g1-text_8">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(31.30125 28.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-16"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez39b_g1-line2d_17">
    <defs>
     <path id="analisi1_lez39b_g1-m9dcb4ee5a8" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez39b_g1-m9dcb4ee5a8" x="614.4" y="364" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez39b_g1-line2d_18">
    <defs>
     <path id="analisi1_lez39b_g1-m5bcee312f4" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez39b_g1-m5bcee312f4" x="44.8" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez39b_g1-line2d_19">
    <path d="M 44.8 364 
L 614.4 24 
L 614.4 24 
" clip-path="url(#analisi1_lez39b_g1-pb9ac8a81d0)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez39b_g1-line2d_20">
    <path d="M 44.8 364 
L 424.374979 137.427857 
L 424.374979 137.427857 
" clip-path="url(#analisi1_lez39b_g1-pb9ac8a81d0)" style="fill: none; stroke: #7c4dff; stroke-opacity: 0.9; stroke-width: 3.6; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez39b_g1-patch_3">
    <path d="M 44.8 364 
L 44.8 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez39b_g1-patch_4">
    <path d="M 44.8 364 
L 614.4 364 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez39b_g1-text_9">
    <g style="fill: currentColor" transform="translate(203.646667 240.666667) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez39b_g1-DejaVuSans-Oblique-24" d="M 2356 4666 
L 3072 4666 
L 3938 0 
L 3278 0 
L 3084 1197 
L 984 1197 
L 325 0 
L -341 0 
L 2356 4666 
z
M 2584 4044 
L 1275 1722 
L 2988 1722 
L 2584 4044 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_g1-DejaVuSans-Oblique-55" d="M 2853 2969 
Q 2766 3016 2653 3041 
Q 2541 3066 2413 3066 
Q 1953 3066 1609 2717 
Q 1266 2369 1153 1784 
L 800 0 
L 225 0 
L 909 3500 
L 1484 3500 
L 1375 2956 
Q 1603 3259 1920 3421 
Q 2238 3584 2597 3584 
Q 2691 3584 2781 3573 
Q 2872 3563 2963 3538 
L 2853 2969 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_g1-DejaVuSans-Oblique-48" d="M 3078 2063 
Q 3088 2113 3092 2166 
Q 3097 2219 3097 2272 
Q 3097 2653 2873 2875 
Q 2650 3097 2266 3097 
Q 1838 3097 1509 2826 
Q 1181 2556 1013 2059 
L 3078 2063 
z
M 3578 1613 
L 903 1613 
Q 884 1494 878 1425 
Q 872 1356 872 1306 
Q 872 872 1139 634 
Q 1406 397 1894 397 
Q 2269 397 2603 481 
Q 2938 566 3225 728 
L 3116 159 
Q 2806 34 2476 -28 
Q 2147 -91 1806 -91 
Q 1078 -91 686 257 
Q 294 606 294 1247 
Q 294 1794 489 2264 
Q 684 2734 1063 3103 
Q 1306 3334 1642 3459 
Q 1978 3584 2356 3584 
Q 2950 3584 3301 3228 
Q 3653 2872 3653 2272 
Q 3653 2128 3634 1964 
Q 3616 1800 3578 1613 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_g1-DejaVuSans-Oblique-44" d="M 3438 1997 
L 3047 0 
L 2472 0 
L 2578 531 
Q 2325 219 2001 64 
Q 1678 -91 1281 -91 
Q 834 -91 548 182 
Q 263 456 263 884 
Q 263 1497 752 1853 
Q 1241 2209 2100 2209 
L 2900 2209 
L 2931 2363 
Q 2938 2388 2941 2417 
Q 2944 2447 2944 2509 
Q 2944 2788 2717 2942 
Q 2491 3097 2081 3097 
Q 1800 3097 1504 3025 
Q 1209 2953 897 2809 
L 997 3341 
Q 1322 3463 1633 3523 
Q 1944 3584 2234 3584 
Q 2853 3584 3176 3315 
Q 3500 3047 3500 2534 
Q 3500 2431 3484 2292 
Q 3469 2153 3438 1997 
z
M 2816 1759 
L 2241 1759 
Q 1534 1759 1195 1570 
Q 856 1381 856 984 
Q 856 709 1029 553 
Q 1203 397 1509 397 
Q 1978 397 2328 733 
Q 2678 1069 2791 1631 
L 2816 1759 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_g1-DejaVuSans-20" d="M 678 2906 
L 4684 2906 
L 4684 2381 
L 678 2381 
L 678 2906 
z
M 678 1631 
L 4684 1631 
L 4684 1100 
L 678 1100 
L 678 1631 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_g1-DejaVuSans-Oblique-5b" d="M 3841 3500 
L 2234 1784 
L 3219 0 
L 2559 0 
L 1819 1388 
L 531 0 
L -166 0 
L 1556 1844 
L 641 3500 
L 1300 3500 
L 1972 2234 
L 3144 3500 
L 3841 3500 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_g1-DejaVuSans-12" d="M 1625 4666 
L 2156 4666 
L 531 -594 
L 0 -594 
L 1625 4666 
z
" transform="scale(0.015625)"/>
     </defs>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-Oblique-24" transform="translate(0 0.746875)"/>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-Oblique-55" transform="translate(68.408203 0.746875)"/>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-Oblique-48" transform="translate(109.521484 0.746875)"/>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-Oblique-44" transform="translate(171.044922 0.746875)"/>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-20" transform="translate(251.806641 0.746875)"/>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-Oblique-5b" transform="translate(355.078125 0.746875)"/>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-15" transform="translate(418.723958 42.046875) scale(0.7)"/>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-12" transform="translate(465.994466 0.746875)"/>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-15" transform="translate(499.685872 0.746875)"/>
    </g>
   </g>
   <g id="analisi1_lez39b_g1-text_10">
    <!-- (x, x) -->
    <g style="fill: currentColor" transform="translate(430.533333 131.333333) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez39b_g1-DejaVuSans-b" d="M 1984 4856 
Q 1566 4138 1362 3434 
Q 1159 2731 1159 2009 
Q 1159 1288 1364 580 
Q 1569 -128 1984 -844 
L 1484 -844 
Q 1016 -109 783 600 
Q 550 1309 550 2009 
Q 550 2706 781 3412 
Q 1013 4119 1484 4856 
L 1984 4856 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_g1-DejaVuSans-5b" d="M 3513 3500 
L 2247 1797 
L 3578 0 
L 2900 0 
L 1881 1375 
L 863 0 
L 184 0 
L 1544 1831 
L 300 3500 
L 978 3500 
L 1906 2253 
L 2834 3500 
L 3513 3500 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_g1-DejaVuSans-f" d="M 750 794 
L 1409 794 
L 1409 256 
L 897 -744 
L 494 -744 
L 750 256 
L 750 794 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_g1-DejaVuSans-3" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_g1-DejaVuSans-c" d="M 513 4856 
L 1013 4856 
Q 1481 4119 1714 3412 
Q 1947 2706 1947 2009 
Q 1947 1309 1714 600 
Q 1481 -109 1013 -844 
L 513 -844 
Q 928 -128 1133 580 
Q 1338 1288 1338 2009 
Q 1338 2731 1133 3434 
Q 928 4138 513 4856 
z
" transform="scale(0.015625)"/>
     </defs>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-b"/>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-5b" transform="translate(39.015625 0)"/>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-f" transform="translate(98.203125 0)"/>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-3" transform="translate(129.984375 0)"/>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-5b" transform="translate(161.765625 0)"/>
     <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-c" transform="translate(220.953125 0)"/>
    </g>
   </g>
   <g id="analisi1_lez39b_g1-line2d_21">
    <defs>
     <path id="analisi1_lez39b_g1-m0bdf8425b0" d="M 0 2.75 
C 0.729309 2.75 1.428845 2.460243 1.944544 1.944544 
C 2.460243 1.428845 2.75 0.729309 2.75 0 
C 2.75 -0.729309 2.460243 -1.428845 1.944544 -1.944544 
C 1.428845 -2.460243 0.729309 -2.75 0 -2.75 
C -0.729309 -2.75 -1.428845 -2.460243 -1.944544 -1.944544 
C -2.460243 -1.428845 -2.75 -0.729309 -2.75 0 
C -2.75 0.729309 -2.460243 1.428845 -1.944544 1.944544 
C -1.428845 2.460243 -0.729309 2.75 0 2.75 
z
" style="stroke: #7c4dff"/>
    </defs>
    <g clip-path="url(#analisi1_lez39b_g1-pb9ac8a81d0)">
     <use xlink:href="#analisi1_lez39b_g1-m0bdf8425b0" x="424.533333" y="137.333333" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez39b_g1-legend_1">
    <g id="analisi1_lez39b_g1-line2d_22">
     <path d="M 54.7 38.408281 
L 65.7 38.408281 
L 76.7 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez39b_g1-text_11">
     <g style="fill: currentColor" transform="translate(85.5 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez39b_g1-DejaVuSans-Oblique-5c" d="M 1588 -325 
Q 1188 -997 936 -1164 
Q 684 -1331 294 -1331 
L -159 -1331 
L -63 -850 
L 269 -850 
Q 509 -850 678 -719 
Q 847 -588 1056 -206 
L 1234 128 
L 459 3500 
L 1069 3500 
L 1650 819 
L 3256 3500 
L 3859 3500 
L 1588 -325 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez39b_g1-DejaVuSans-Oblique-57" d="M 2706 3500 
L 2619 3053 
L 1472 3053 
L 1100 1153 
Q 1081 1047 1072 975 
Q 1063 903 1063 863 
Q 1063 663 1183 572 
Q 1303 481 1569 481 
L 2150 481 
L 2053 0 
L 1503 0 
Q 991 0 739 200 
Q 488 400 488 806 
Q 488 878 497 964 
Q 506 1050 525 1153 
L 897 3053 
L 409 3053 
L 500 3500 
L 978 3500 
L 1172 4494 
L 1747 4494 
L 1556 3500 
L 2706 3500 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-Oblique-5c" transform="translate(0 0.78125)"/>
      <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-20" transform="translate(78.662109 0.78125)"/>
      <use xlink:href="#analisi1_lez39b_g1-DejaVuSans-Oblique-57" transform="translate(181.933594 0.78125)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez39b_g1-pb9ac8a81d0">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>
            <p>Di nuovo, derivando rispetto a $x$ la funzione che esprime l'area:</p>
            <p>$$\\frac{d}{dx}\\left( \\frac{x^2}{2} \\right) = x.$$</p>
            <p>La funzione che otteniamo derivando è esattamente l'integranda calcolata nel punto $x$.</p>`
          }
        ],
        extra_content: `<p>Non si tratta di una coincidenza casuale: ogni volta che calcoliamo l'integrale tra un estremo fisso e una variabile $x$, stiamo definendo una <strong>nuova funzione di $x$</strong>. E la derivata di questa funzione sembra restituire la funzione di partenza. Dobbiamo formalizzare il concetto introducendo la <em>funzione integrale</em>.</p>`
      },

      {
        id: "s08-area-orientata",
        type: "note_box",
        title: "Area geometrica e integrale orientato",
        icon: "⚠️",
        content: `<p>Le restrizioni $x \\ge 1$ e $x \\ge 0$ negli esempi precedenti non sono pedanteria. Le identità</p>
        <p>$$\\int_1^x 1 \\, dt = x - 1, \\qquad \\int_0^x t \\, dt = \\frac{x^2}{2}$$</p>
        <p>restano vere per ogni $x \\in \\mathbb{R}$, ma la loro lettura come <strong>area</strong> vale soltanto nei casi indicati.</p>
        <p>Se infatti $x \\lt 1$ nel primo esempio, l'integrale ha gli estremi invertiti e restituisce un valore negativo, $x - 1 \\lt 0$, che è l'opposto dell'area del rettangolo di base $[x,1]$. Analogamente, per $x \\lt 0$ nel secondo esempio l'integranda $t$ è negativa sull'intervallo percorso e il contributo cambia segno due volte (estremi invertiti e integranda negativa), restituendo comunque $x^2/2 \\gt 0$.</p>
        <p>In generale l'integrale è una quantità <strong>orientata</strong>: coincide con l'area geometrica solo quando l'integranda è non negativa e l'estremo inferiore precede quello superiore.</p>`
      },

      {
        id: "s09-funzione-integrale",
        type: "section",
        title: "La funzione integrale e la sua continuità",
        icon: "🌊",
        content: `<p><strong>Definizione (funzione integrale).</strong> Sia $f \\colon [a,b] \\to \\mathbb{R}$ integrabile secondo Riemann (e quindi limitata). Fissato un punto $c \\in [a,b]$, si definisce <em>funzione integrale</em> di $f$ associata al punto base $c$ la funzione $F_c \\colon [a,b] \\to \\mathbb{R}$ data da</p>
        <p>$$F_c(x) = \\int_c^x f(t)\\, dt \\qquad \\forall x \\in [a,b].$$</p>
        <p>Una prima proprietà fondamentale riguarda la <strong>regolarità</strong> di $F_c$: anche se la funzione di partenza $f$ presenta discontinuità, la sua funzione integrale risulta sempre continua.</p>`,
        subsections: [
          {
            subtitle: "Proposizione (continuità della funzione integrale)",
            content: `<p>Se $f \\colon [a,b] \\to \\mathbb{R}$ è integrabile secondo Riemann su $[a,b]$, allora per qualunque $c \\in [a,b]$ la funzione integrale $F_c$ è <strong>continua</strong> su $[a,b]$ (negli estremi $a$ e $b$ la continuità è intesa, come di consueto, come continuità laterale dall'interno dell'intervallo).</p>`
          },
          {
            subtitle: "Dimostrazione",
            content: `<p><strong>Idea geometrica.</strong> Anche se $f$ presenta un salto, spostando di poco l'estremo di integrazione da $x_0$ a $x$, l'area che si aggiunge o si toglie è controllata dalla base dell'intervallo, che tende a zero, mentre l'altezza si mantiene limitata.</p>
            <p><strong>Verifica analitica.</strong> Sia $x_0 \\in [a,b]$. Esplicitando la definizione:</p>
            <p>$$F_c(x) - F_c(x_0) = \\int_c^x f(t)\\, dt - \\int_c^{x_0} f(t)\\, dt.$$</p>
            <p>Ricordando che invertire gli estremi cambia il segno dell'integrale:</p>
            <p>$$\\int_c^x f(t)\\, dt - \\int_c^{x_0} f(t)\\, dt = \\int_{x_0}^c f(t)\\, dt + \\int_c^x f(t)\\, dt = \\int_{x_0}^x f(t)\\, dt.$$</p>
            <p>Questa identità vale indipendentemente dalla posizione reciproca di $c$, $x_0$ e $x$.</p>
            <p>Applichiamo la disuguaglianza triangolare per gli integrali:</p>
            <p>$$|F_c(x) - F_c(x_0)| = \\left| \\int_{x_0}^x f(t)\\, dt \\right| \\le \\left| \\int_{x_0}^x |f(t)|\\, dt \\right|.$$</p>
            <p>Poiché $f$ è integrabile secondo Riemann su $[a,b]$, essa è limitata, dunque esiste finita la costante $M = \\sup_{t \\in [a,b]} |f(t)|$. Di conseguenza</p>
            <p>$$0 \\le |F_c(x) - F_c(x_0)| \\le M \\, |x - x_0|.$$</p>
            <p>Il membro di destra tende a $0$ per $x \\to x_0$; per il <strong>teorema del confronto</strong> (dei due carabinieri) concludiamo che</p>
            <p>$$\\lim_{x \\to x_0} |F_c(x) - F_c(x_0)| = 0,$$</p>
            <p>cioè $\\lim_{x \\to x_0} F_c(x) = F_c(x_0)$: $F_c$ è continua in $x_0$. Poiché $x_0$ è arbitrario, $F_c$ è continua su tutto $[a,b]$. $\\blacksquare$</p>`
          }
        ],
        formulas: [
          { label: "Funzione integrale", latex: "F_c(x) = \\int_c^x f(t)\\, dt" },
          { label: "Stima lipschitziana", latex: "|F_c(x) - F_c(x_0)| \\le M\\,|x - x_0|, \\quad M = \\sup_{[a,b]}|f|" }
        ],
        extra_content: `<p><strong>Regolarità guadagnata per integrazione.</strong> Siamo partiti da una funzione $f$ qualunque, per la quale abbiamo solo richiesto l'integrabilità di Riemann (può avere molti punti di discontinuità), e abbiamo ottenuto che l'integrale è una funzione <strong>sempre continua</strong>. L'integrazione agisce come un'operazione regolarizzante.</p>`
      },

      {
        id: "s10-primo-teorema",
        type: "section",
        title: "Il Primo Teorema Fondamentale del Calcolo Integrale",
        icon: "⭐",
        content: `<p>Cosa succede se sulla funzione di partenza $f$ richiediamo un'ipotesi più forte, cioè la <strong>continuità</strong>? In tal caso la funzione integrale $F_c$ non solo è continua, ma diventa addirittura <strong>derivabile</strong>, e la sua derivata coincide con la funzione integranda.</p>`,
        subsections: [
          {
            subtitle: "Enunciato",
            content: `<p>Sia $f \\colon [a,b] \\to \\mathbb{R}$ integrabile secondo Riemann e sia $c \\in [a,b]$ arbitrario. Poniamo $F_c(x) = \\int_c^x f(t)\\, dt$ per $x \\in [a,b]$.</p>
            <ol>
              <li>Se $f$ è continua in un punto $x_0 \\in (a,b)$, allora $F_c$ è derivabile in $x_0$ e $F_c'(x_0) = f(x_0)$.</li>
              <li>Se $f$ è continua in $a$ (rispettivamente in $b$), intendendo la continuità dall'interno dell'intervallo, allora $F_c$ ammette in quel punto derivata laterale e
              <p>$$F_{c,+}'(a) = f(a), \\qquad F_{c,-}'(b) = f(b).$$</p></li>
              <li>In particolare, se $f$ è continua su tutto $[a,b]$, allora $F_c$ è derivabile in ogni $x \\in (a,b)$ con $F_c'(x) = f(x)$, ed è derivabile lateralmente negli estremi con $F_{c,+}'(a) = f(a)$ e $F_{c,-}'(b) = f(b)$.</li>
            </ol>
            <p><strong>Sul significato della derivata agli estremi.</strong> La precisazione del punto (2) è necessaria: in $a$ e in $b$ i rapporti incrementali</p>
            <p>$$\\frac{F_c(x) - F_c(a)}{x - a}, \\qquad \\frac{F_c(x) - F_c(b)}{x - b}$$</p>
            <p>possono essere formati soltanto per $x$ interno all'intervallo, cioè rispettivamente per $x \\gt a$ e per $x \\lt b$, perché $F_c$ non è definita fuori da $[a,b]$. Quando si scrive sinteticamente «$F_c$ è derivabile su $[a,b]$ e $F_c'(x) = f(x)$ per ogni $x \\in [a,b]$» si sottintende sempre questa convenzione.</p>`
          },
          {
            subtitle: "Dimostrazione — riscrittura del rapporto incrementale",
            content: `<p>Dimostriamo il punto (1); gli altri si ottengono con lo stesso argomento, restringendo il rapporto incrementale al solo lato interno all'intervallo.</p>
            <p>Dobbiamo provare che per ogni $\\varepsilon \\gt 0$ esiste $\\delta \\gt 0$ tale che, se $x \\in [a,b]$ e $0 \\lt |x - x_0| \\lt \\delta$, allora</p>
            <p>$$\\left| \\frac{F_c(x) - F_c(x_0)}{x - x_0} - f(x_0) \\right| \\lt \\varepsilon.$$</p>
            <p>Per l'additività dell'integrale rispetto al dominio:</p>
            <p>$$F_c(x) - F_c(x_0) = \\int_c^x f(t)\\, dt - \\int_c^{x_0} f(t)\\, dt = \\int_{x_0}^x f(t)\\, dt,$$</p>
            <p>quindi</p>
            <p>$$\\frac{F_c(x) - F_c(x_0)}{x - x_0} = \\frac{1}{x - x_0} \\int_{x_0}^x f(t)\\, dt.$$</p>
            <p>Osserviamo che anche la costante $f(x_0)$ può essere scritta in forma integrale:</p>
            <p>$$\\frac{1}{x - x_0} \\int_{x_0}^x f(x_0)\\, dt = \\frac{1}{x-x_0}\\cdot f(x_0)\\cdot (x - x_0) = f(x_0).$$</p>
            <p>Sottraendo e usando la linearità dell'integrale otteniamo l'<strong>identità chiave</strong>:</p>
            <p>$$\\frac{F_c(x) - F_c(x_0)}{x - x_0} - f(x_0) = \\frac{1}{x - x_0} \\int_{x_0}^x \\bigl( f(t) - f(x_0) \\bigr)\\, dt.$$</p>
            <p>Si noti che $t \\mapsto f(t) - f(x_0)$ è integrabile secondo Riemann, in quanto differenza di una funzione integrabile e di una costante: nessuna ipotesi di continuità globale è stata usata.</p>`
          },
          {
            subtitle: "Dimostrazione — la stima con $\\varepsilon$",
            content: `<p>Per trattare simultaneamente i casi $x \\gt x_0$ e $x \\lt x_0$ poniamo</p>
            <p>$$u = \\min(x, x_0), \\qquad v = \\max(x, x_0),$$</p>
            <p>cosicché $[u,v]$ è l'intervallo di estremi $x_0$ e $x$ e $v - u = |x - x_0|$. Passando ai moduli e usando la disuguaglianza triangolare per gli integrali:</p>
            <p>$$\\left| \\frac{F_c(x) - F_c(x_0)}{x - x_0} - f(x_0) \\right| \\le \\frac{1}{|x - x_0|} \\int_u^v \\bigl| f(t) - f(x_0) \\bigr|\\, dt.$$</p>
            <p>Qui interviene <strong>soltanto</strong> la continuità di $f$ nel punto $x_0$. Sia $\\varepsilon \\gt 0$: esiste $\\delta \\gt 0$ tale che</p>
            <p>$$t \\in [a,b], \\quad |t - x_0| \\lt \\delta \\ \\Rightarrow \\ |f(t) - f(x_0)| \\lt \\frac{\\varepsilon}{2}.$$</p>
            <p>Scegliamo $x \\in [a,b]$ con $0 \\lt |x - x_0| \\lt \\delta$. Ogni $t \\in [u,v]$ soddisfa $|t - x_0| \\le |x - x_0| \\lt \\delta$, dunque per tali $t$ vale $|f(t) - f(x_0)| \\lt \\varepsilon/2$. Per la monotonia dell'integrale:</p>
            <p>$$\\int_u^v \\bigl| f(t) - f(x_0) \\bigr|\\, dt \\le \\frac{\\varepsilon}{2}\\,(v - u) = \\frac{\\varepsilon}{2}\\,|x - x_0|.$$</p>
            <p>Sostituendo:</p>
            <p>$$\\left| \\frac{F_c(x) - F_c(x_0)}{x - x_0} - f(x_0) \\right| \\le \\frac{1}{|x - x_0|}\\cdot\\frac{\\varepsilon}{2}\\,|x - x_0| = \\frac{\\varepsilon}{2} \\lt \\varepsilon.$$</p>
            <p>L'argomento non distingue tra $x \\gt x_0$ e $x \\lt x_0$: la stima vale da entrambi i lati, perché è formulata direttamente sull'intervallo $[u,v]$ e sul valore assoluto $|x - x_0|$. Dunque</p>
            <p>$$\\lim_{x \\to x_0} \\frac{F_c(x) - F_c(x_0)}{x - x_0} = f(x_0), \\qquad \\text{cioè} \\qquad F_c'(x_0) = f(x_0). \\ \\blacksquare$$</p>`
          }
        ],
        formulas: [
          { label: "Primo Teorema Fondamentale", latex: "\\frac{d}{dx} \\int_c^x f(t)\\, dt = f(x)" },
          { label: "Identità chiave della dimostrazione", latex: "\\frac{F_c(x)-F_c(x_0)}{x-x_0} - f(x_0) = \\frac{1}{x-x_0}\\int_{x_0}^x \\bigl(f(t)-f(x_0)\\bigr)dt" }
        ],
        extra_content: `<p><strong>Il significato profondo del teorema.</strong> Siamo partiti da un problema geometrico apparentemente del tutto slegato dalle derivate: misurare l'area sottesa a un grafico sommando infiniti rettangolini ed eseguendo un limite (le somme di Riemann). Il teorema fondamentale ci rivela che la funzione che misura l'<em>area accumulata</em> da un punto fissato $c$ fino a $x$ ha come velocità istantanea di accrescimento (la sua derivata) esattamente l'altezza del grafico in quel punto, $f(x)$. Nei punti in cui $f$ è continua, derivare la funzione integrale restituisce $f$: l'integrazione permette quindi di costruire una <strong>primitiva</strong>; e su un intervallo due primitive qualsiasi della stessa funzione differiscono sempre per una costante additiva.</p>`
      },

      {
        id: "s11-perche-non-media",
        type: "alert_box",
        title: "Perché non si usa il Teorema della Media Integrale nella dimostrazione",
        icon: "🚨",
        content: `<p>Una dimostrazione frequente consiste nel riconoscere nel rapporto incrementale la <em>media integrale</em> di $f$ sull'intervallo di estremi $x_0$ e $x$, e nell'invocare il Teorema della Media Integrale per trovare un punto $c_x$ in tale intervallo con</p>
        <p>$$\\frac{1}{x - x_0} \\int_{x_0}^x f(t)\\, dt = f(c_x).$$</p>
        <p>Questo passaggio, però, <strong>richiede la continuità di $f$ su tutto l'intervallo</strong> di estremi $x_0$ e $x$ (serve il teorema dei valori intermedi), mentre la nostra ipotesi è molto più debole: $f$ è continua <em>nel solo punto</em> $x_0$ e altrove soltanto integrabile. In generale il punto $c_x$ potrebbe non esistere.</p>
        <p>La stima diretta usata nella dimostrazione evita il problema, perché maggiora l'integranda $|f(t) - f(x_0)|$ senza mai richiedere che essa assuma un valore particolare.</p>`
      },

      {
        id: "s12-primitive",
        type: "section",
        title: "Le primitive",
        icon: "🔄",
        content: `<p>Il Teorema Fondamentale del Calcolo dimostra, per ogni funzione $f$ continua su un intervallo, l'<strong>esistenza</strong> di funzioni la cui derivata coincide con $f$. Introduciamo formalmente questa nozione.</p>
        <p><strong>Definizione (primitiva).</strong> Sia $I \\subseteq \\mathbb{R}$ un intervallo e sia $f \\colon I \\to \\mathbb{R}$. Una funzione derivabile $F \\colon I \\to \\mathbb{R}$ è una <em>primitiva</em> di $f$ su $I$ se</p>
        <p>$$F'(x) = f(x) \\qquad \\forall x \\in I.$$</p>
        <p>Se $I$ contiene uno o entrambi i suoi estremi vale la stessa convenzione già adottata per la funzione integrale: in tali punti $F'$ denota la derivata laterale calcolata dal lato interno all'intervallo.</p>
        <p>Il Primo Teorema Fondamentale garantisce quindi che <strong>ogni funzione continua su un intervallo ammette almeno una primitiva</strong>: la sua funzione integrale $F_c(x)$.</p>`,
        subsections: [
          {
            subtitle: "Esempio illustrativo: la funzione integrale di $f(t)=t$",
            content: `<p>Riprendiamo il secondo esempio introduttivo, $f(t) = t$, continua su tutto $\\mathbb{R}$. Scegliendo come punto base $c = 0$:</p>
            <p>$$F_0(x) = \\int_0^x t\\, dt = \\frac{x^2}{2}.$$</p>
            <p>Il Primo Teorema Fondamentale garantisce, <em>senza bisogno di calcolare esplicitamente l'integrale</em>, che $F_0'(x) = f(x) = x$; e in effetti la verifica diretta conferma $\\frac{d}{dx}(x^2/2) = x$. Dunque $F_0$ è una primitiva di $f$.</p>
            <p>Cambiamo ora il punto base, scegliendo $c = 1$:</p>
            <p>$$F_1(x) = \\int_1^x t\\, dt = \\frac{x^2}{2} - \\frac{1}{2} = \\frac{x^2-1}{2},$$</p>
            <p>anch'essa primitiva, poiché $F_1'(x) = x = f(x)$. Le due funzioni integrali differiscono per la costante</p>
            <p>$$F_0(x) - F_1(x) = \\frac{1}{2} = \\int_0^1 t\\, dt,$$</p>
            <p>cioè esattamente per l'integrale di $f$ tra i due punti base. Questo mostra concretamente tre fatti: il teorema fornisce una primitiva senza doverla indovinare, il punto base $c$ influenza solo il valore iniziale (si ha sempre $F_c(c) = 0$), e primitive diverse della stessa funzione differiscono per una costante additiva.</p>`
          }
        ]
      },

      {
        id: "s13-caratterizzazione-primitive",
        type: "section",
        title: "Caratterizzazione delle primitive su un intervallo",
        icon: "🧩",
        content: `<p>L'operazione di ricerca di una primitiva è concettualmente il <strong>«passo indietro»</strong> rispetto alla derivazione: nota una funzione $f$, si cerca una funzione $F$ che, derivata, restituisca esattamente $f$.</p>`,
        subsections: [
          {
            subtitle: "Esempi elementari",
            content: `<ul>
              <li>Se $f(x) = x^4$, una funzione la cui derivata è $x^4$ deve contenere una potenza quinta di $x$. Poiché $\\frac{d}{dx}(x^5) = 5x^4$, dividendo per $5$ otteniamo la primitiva $F(x) = \\frac{x^5}{5}$.</li>
              <li>Se $f(x) = e^x$, poiché la derivata dell'esponenziale coincide con la funzione stessa, una primitiva è $F(x) = e^x$.</li>
            </ul>
            <p>La primitiva è unica? No: nel caso $f(x) = x^4$ anche</p>
            <p>$$F_1(x) = \\frac{x^5}{5} + 1, \\qquad F_2(x) = \\frac{x^5}{5} + 2$$</p>
            <p>hanno derivata $x^4$, perché la derivata di una costante additiva è identicamente nulla. Esistono dunque infinite primitive: quante sono e come differiscono tra loro?</p>`
          },
          {
            subtitle: "Proposizione (differenza tra due primitive)",
            content: `<p>Sia $f \\colon I \\to \\mathbb{R}$ definita su un <strong>intervallo</strong> $I \\subseteq \\mathbb{R}$. Se $F, G \\colon I \\to \\mathbb{R}$ sono due primitive di $f$ su $I$, allora esiste una costante $c \\in \\mathbb{R}$ tale che</p>
            <p>$$F(x) = G(x) + c \\qquad \\forall x \\in I.$$</p>
            <p><em>Dimostrazione.</em> Consideriamo $H(x) = F(x) - G(x)$. Essendo $F$ e $G$ derivabili su $I$, anche $H$ lo è e</p>
            <p>$$H'(x) = F'(x) - G'(x) = f(x) - f(x) = 0 \\qquad \\forall x \\in I.$$</p>
            <p>Per il corollario del <strong>Teorema di Lagrange</strong>, una funzione a derivata identicamente nulla su un intervallo è costante. Esiste quindi $c \\in \\mathbb{R}$ con $F(x) - G(x) = c$, cioè $F(x) = G(x) + c$ per ogni $x \\in I$. $\\blacksquare$</p>`
          }
        ],
        extra_content: `<p><strong>Ruolo cruciale dell'intervallo.</strong> La proposizione poggia sull'ipotesi che il dominio sia un <em>intervallo</em>. Se il dominio fosse l'unione di intervalli disgiunti, la differenza $F - G$ potrebbe assumere costanti diverse su ciascuna componente connessa, non risultando costante sull'intero dominio.</p>`
      },

      {
        id: "s14-secondo-teorema",
        type: "section",
        title: "Il Secondo Teorema Fondamentale del Calcolo Integrale",
        icon: "🏆",
        content: `<p>Il Primo Teorema Fondamentale ha stabilito che, se $f$ è continua su un intervallo $I$ e $c \\in I$ è un punto fissato, la funzione integrale $F_c(x) = \\int_c^x f(t)\\, dt$ è una primitiva di $f$ su $I$. Possiamo ora risolvere il problema del calcolo esplicito dell'integrale definito tramite una <strong>qualunque</strong> primitiva nota.</p>
        <p><strong>Teorema.</strong> Sia $f \\colon [a,b] \\to \\mathbb{R}$ continua e sia $F \\colon [a,b] \\to \\mathbb{R}$ una primitiva qualsiasi di $f$. Allora</p>
        <p>$$\\int_a^b f(x)\\, dx = F(b) - F(a).$$</p>`,
        subsections: [
          {
            subtitle: "Dimostrazione",
            content: `<p>Fissiamo come punto base l'estremo inferiore di integrazione $a$ e consideriamo</p>
            <p>$$F_a(x) = \\int_a^x f(t)\\, dt \\qquad \\forall x \\in [a,b].$$</p>
            <p>Dal Primo Teorema Fondamentale, $F_a$ è derivabile su $[a,b]$ e $F_a'(x) = f(x)$: dunque $F_a$ è una primitiva di $f$.</p>
            <p>Sia ora $F$ una primitiva <em>qualsiasi</em> di $f$ su $[a,b]$. Poiché $F$ e $F_a$ sono entrambe primitive della stessa funzione sull'<strong>intervallo</strong> $[a,b]$, per la proposizione precedente differiscono per una costante $k \\in \\mathbb{R}$:</p>
            <p>$$F(x) = F_a(x) + k \\qquad \\forall x \\in [a,b].$$</p>
            <p>Valutiamo la differenza:</p>
            <p>$$F(b) - F(a) = \\bigl( F_a(b) + k \\bigr) - \\bigl( F_a(a) + k \\bigr) = F_a(b) - F_a(a).$$</p>
            <p>Per definizione di $F_a$ si ha $F_a(b) = \\int_a^b f(t)\\, dt$ e $F_a(a) = \\int_a^a f(t)\\, dt = 0$, dunque</p>
            <p>$$F(b) - F(a) = \\int_a^b f(x)\\, dx. \\ \\blacksquare$$</p>`
          },
          {
            subtitle: "Notazione per l'incremento",
            content: `<p>La differenza $F(b) - F(a)$ si denota comunemente con</p>
            <p>$$\\bigl[ F(x) \\bigr]_a^b \\quad \\text{oppure} \\quad F(x)\\Big|_a^b = F(b) - F(a).$$</p>`
          }
        ],
        formulas: [
          { label: "Formula fondamentale del calcolo", latex: "\\int_a^b f(x)\\, dx = \\bigl[F(x)\\bigr]_a^b = F(b) - F(a)" }
        ],
        extra_content: `<p><strong>Portata concettuale.</strong> Questo risultato compie un ponte straordinario: un problema originariamente geometrico e analitico (il calcolo dell'area con segno sottesa al grafico, definito tramite somme di Riemann e passaggi al limite) viene ricondotto a un <strong>problema algebrico di inversione della derivata</strong>.</p>`
      },

      {
        id: "s15-es-svolto-x4",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Calcolo di un integrale definito tramite primitiva",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale definito</p><p>$$\\int_1^6 x^4\\, dx.$$</p>`,
        steps: [
          `La funzione integranda è $f(x) = x^4$, continua su $[1,6]$: sono soddisfatte le ipotesi del Secondo Teorema Fondamentale.`,
          `Scegliamo una primitiva di $f$. Una scelta naturale è $F(x) = \\frac{x^5}{5}$.`,
          `La scelta è irrilevante: se prendessimo $G(x) = \\frac{x^5}{5} + 1$, il termine costante si cancellerebbe nella sottrazione, $$G(6) - G(1) = \\left( \\frac{6^5}{5} + 1 \\right) - \\left( \\frac{1^5}{5} + 1 \\right) = \\frac{6^5}{5} - \\frac{1}{5}.$$`,
          `Applichiamo la formula fondamentale con $F(x) = \\frac{x^5}{5}$: $$\\int_1^6 x^4\\, dx = \\left[ \\frac{x^5}{5} \\right]_1^6 = \\frac{6^5}{5} - \\frac{1^5}{5} = \\frac{7776 - 1}{5} = \\frac{7775}{5} = 1555.$$`
        ]
      },

      {
        id: "s16-integrale-indefinito",
        type: "section",
        title: "L'integrale indefinito",
        icon: "∫",
        content: `<p><strong>Definizione.</strong> Sia $f \\colon I \\to \\mathbb{R}$. L'<em>integrale indefinito</em> di $f$, denotato con il simbolo privo di estremi di integrazione</p>
        <p>$$\\int f(x)\\, dx,$$</p>
        <p>è l'<strong>insieme</strong> di tutte le primitive di $f$ sull'intervallo $I$:</p>
        <p>$$\\int f(x)\\, dx = \\bigl\\{ F \\colon I \\to \\mathbb{R} \\bigm| F'(x) = f(x) \\ \\forall x \\in I \\bigr\\}.$$</p>`,
        subsections: [
          {
            subtitle: "Definito contro indefinito: non confonderli",
            content: `<ul>
              <li>L'<strong>integrale definito</strong> $\\int_a^b f(x)\\, dx$ è un <strong>numero reale</strong> (l'area orientata sottesa alla curva).</li>
              <li>L'<strong>integrale indefinito</strong> $\\int f(x)\\, dx$ è un <strong>insieme di funzioni</strong> (la totalità delle primitive).</li>
            </ul>
            <p>Poiché tutte le primitive differiscono per una costante reale, se $F$ è una particolare primitiva di $f$ si scrive tradizionalmente</p>
            <p>$$\\int f(x)\\, dx = F(x) + c, \\qquad c \\in \\mathbb{R}.$$</p>`
          }
        ]
      },

      {
        id: "s17-es-svolto-e2x",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Calcolo mediante integrale indefinito",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale definito</p><p>$$\\int_1^2 e^{2x}\\, dx.$$</p>`,
        steps: [
          `Determiniamo anzitutto l'integrale indefinito $\\int e^{2x}\\, dx$: cerchiamo una funzione la cui derivata sia $e^{2x}$.`,
          `Poiché $\\frac{d}{dx}(e^{2x}) = 2e^{2x}$, occorre dividere per $2$. L'insieme di tutte le primitive è quindi $$\\int e^{2x}\\, dx = \\frac{e^{2x}}{2} + c, \\qquad c \\in \\mathbb{R}.$$`,
          `Fissata la primitiva corrispondente a $c = 0$, cioè $F(x) = \\frac{e^{2x}}{2}$, calcoliamo l'integrale definito tra $1$ e $2$: $$\\int_1^2 e^{2x}\\, dx = \\left[ \\frac{e^{2x}}{2} \\right]_1^2 = \\frac{e^{2\\cdot 2}}{2} - \\frac{e^{2 \\cdot 1}}{2} = \\frac{e^4 - e^2}{2}.$$`
        ]
      },

      {
        id: "s18-tavola-primitive",
        type: "section",
        title: "Tavola delle primitive fondamentali",
        icon: "📋",
        content: `<p>Dalla conoscenza delle derivate delle funzioni elementari si ricava direttamente la tavola delle primitive fondamentali, <strong>invertendo la lettura</strong> delle formule di derivazione.</p>`,
        subsections: [
          {
            subtitle: "Funzioni potenza ed esponenziali",
            content: `<ul>
              <li>Per ogni esponente $\\alpha \\neq -1$:
              <p>$$\\int x^\\alpha \\, dx = \\frac{x^{\\alpha+1}}{\\alpha+1} + c$$</p>
              (per $x \\gt 0$ se $\\alpha$ non è intero; per $x \\neq 0$, su ogni intervallo del dominio, se $\\alpha$ è un intero negativo). Infatti $\\frac{d}{dx}\\left(\\frac{x^{\\alpha+1}}{\\alpha+1}\\right) = \\frac{(\\alpha+1)x^\\alpha}{\\alpha+1} = x^\\alpha$.</li>
              <li>Per $\\alpha = -1$ la formula precedente perde di significato al denominatore. In tal caso:
              <p>$$\\int \\frac{1}{x}\\, dx = \\log|x| + c \\qquad (\\text{su ogni intervallo contenuto in } \\{x \\neq 0\\}).$$</p></li>
              <li>Esponenziale con base naturale: <p>$$\\int e^x\\, dx = e^x + c.$$</p></li>
              <li>Esponenziale con base generica $a \\gt 0$, $a \\neq 1$: <p>$$\\int a^x\\, dx = \\frac{a^x}{\\log a} + c,$$</p> poiché $\\frac{d}{dx}(a^x) = a^x \\log a$.</li>
            </ul>`
          },
          {
            subtitle: "Funzioni trigonometriche",
            content: `<ul>
              <li>Primitiva del seno: <p>$$\\int \\sin x\\, dx = -\\cos x + c.$$</p> <strong>Attenzione al segno:</strong> poiché $\\frac{d}{dx}(\\cos x) = -\\sin x$, occorre un segno meno per ottenere $+\\sin x$.</li>
              <li>Primitiva del coseno: <p>$$\\int \\cos x\\, dx = \\sin x + c.$$</p></li>
              <li>Primitiva della secante quadra, <strong>su ogni intervallo che non contiene zeri di $\\cos x$</strong>: <p>$$\\int \\frac{1}{\\cos^2 x}\\, dx = \\int (1 + \\tan^2 x)\\, dx = \\tan x + c.$$</p></li>
            </ul>`
          },
          {
            subtitle: "Funzioni trigonometriche inverse",
            content: `<ul>
              <li>Primitiva legata all'arcoseno, valida <strong>per $-1 \\lt x \\lt 1$</strong>: <p>$$\\int \\frac{1}{\\sqrt{1-x^2}}\\, dx = \\arcsin x + c.$$</p></li>
              <li>Primitiva legata all'arcotangente (su tutto $\\mathbb{R}$): <p>$$\\int \\frac{1}{1+x^2}\\, dx = \\arctan x + c.$$</p></li>
            </ul>`
          },
          {
            subtitle: "Funzioni iperboliche e loro inverse",
            content: `<p>Le funzioni iperboliche presentano un comportamento analogo a quelle trigonometriche, ma <strong>senza l'alternanza dei segni</strong>:</p>
            <ul>
              <li>$$\\int \\cosh x\\, dx = \\sinh x + c.$$</li>
              <li>$$\\int \\sinh x\\, dx = \\cosh x + c.$$</li>
              <li>Settore seno iperbolico (su tutto $\\mathbb{R}$): <p>$$\\int \\frac{1}{\\sqrt{1+x^2}}\\, dx = \\operatorname{settsinh} x + c = \\log\\left(x + \\sqrt{1+x^2}\\right) + c.$$</p></li>
              <li>Settore coseno iperbolico, per $x \\gt 1$: <p>$$\\int \\frac{1}{\\sqrt{x^2-1}}\\, dx = \\operatorname{settcosh} x + c = \\log\\left(x + \\sqrt{x^2-1}\\right) + c.$$</p></li>
              <li>Settore tangente iperbolica, per $|x| \\lt 1$: <p>$$\\int \\frac{1}{1-x^2}\\, dx = \\operatorname{setttanh} x + c = \\frac{1}{2}\\log\\left(\\frac{1+x}{1-x}\\right) + c.$$</p></li>
            </ul>`
          }
        ],
        formulas: [
          { label: "Potenza ($\\alpha \\neq -1$)", latex: "\\int x^\\alpha dx = \\frac{x^{\\alpha+1}}{\\alpha+1} + c" },
          { label: "Caso $\\alpha = -1$", latex: "\\int \\frac{1}{x} dx = \\log|x| + c" },
          { label: "Arcotangente", latex: "\\int \\frac{1}{1+x^2} dx = \\arctan x + c" }
        ]
      },

      {
        id: "s19-nota-prof",
        type: "note_box",
        title: "Nota del Prof. — derivare è meccanico, integrare no",
        icon: "🗣️",
        content: `<p>Il docente sottolinea una differenza metodologica fondamentale: mentre la <strong>derivazione</strong> è un'operazione del tutto meccanica ed esecutiva (esistono regole rigide per derivare qualunque funzione elementare o combinazione algebrica/composta), l'<strong>integrazione non è puramente meccanica</strong>. Non esiste un algoritmo universale applicabile indifferentemente a ogni funzione.</p>
        <p>Per calcolare gli integrali è fondamentale <strong>conoscere a memoria le primitive elementari</strong> e acquisire familiarità con le opportune tecniche di integrazione (integrazione per parti, per sostituzione, decomposizione in fratti semplici), che verranno approfondite sistematicamente nelle lezioni successive.</p>`
      },

      {
        id: "s20-esercizi-intro",
        type: "integrazione_box",
        title: "Esercizi proposti — non svolti dal docente",
        icon: "📝",
        content: `<p>Esercizi sui contenuti di questa lezione, generati dal verificatore e non svolti dal docente. Le soluzioni sono nel box sotto ogni traccia.</p>`
      },

      {
        id: "s21-teoria1",
        type: "esercizio",
        title: "Teoria 1 — Valore medio integrale e sua stima",
        icon: "✎",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Dai la definizione di valore medio integrale di una funzione $f$ integrabile secondo Riemann su $[a,b]$ (con $a \\lt b$) e dimostra la stima $m \\le V_m(f) \\le M$, dove $m = \\inf_{[a,b]} f$ e $M = \\sup_{[a,b]} f$.</p>`,
        solution: `<p><strong>Definizione.</strong> Se $f \\colon [a,b] \\to \\mathbb{R}$ è integrabile secondo Riemann e $a \\lt b$, il valore medio integrale di $f$ su $[a,b]$ è</p>
        <p>$$V_m(f) = \\frac{1}{b-a}\\int_a^b f(x)\\, dx.$$</p>
        <p><strong>Passo 1 — $m$ e $M$ sono numeri reali.</strong> Poiché $f$ è integrabile secondo Riemann essa è in particolare limitata, quindi $m = \\inf_{[a,b]} f$ e $M = \\sup_{[a,b]} f$ sono finiti e per ogni $x \\in [a,b]$ vale $m \\le f(x) \\le M$.</p>
        <p><strong>Passo 2 — integrazione delle costanti.</strong> Le funzioni costanti sono integrabili con</p>
        <p>$$\\int_a^b m\\, dx = m(b-a), \\qquad \\int_a^b M\\, dx = M(b-a).$$</p>
        <p><strong>Passo 3 — monotonia dell'integrale.</strong> Se $g \\le h$ sono integrabili allora $\\int_a^b g \\le \\int_a^b h$; applicandola alla catena $m \\le f \\le M$:</p>
        <p>$$m(b-a) = \\int_a^b m\\, dx \\le \\int_a^b f(x)\\, dx \\le \\int_a^b M\\, dx = M(b-a).$$</p>
        <p><strong>Passo 4 — divisione.</strong> Dividendo tutti i membri per la quantità positiva $b - a \\gt 0$ (il verso delle disuguaglianze non cambia):</p>
        <p>$$m \\le \\frac{1}{b-a}\\int_a^b f(x)\\, dx = V_m(f) \\le M.$$</p>
        <p><strong>Osservazione.</strong> Se $f$ è costante, $f \\equiv k$, allora $m = M = k$ e dalla stima segue $V_m(f) = k$: il valore medio di una costante è la costante stessa.</p>`
      },

      {
        id: "s22-teoria2",
        type: "esercizio",
        title: "Teoria 2 — Funzione integrale e lipschitzianità",
        icon: "✎",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Enuncia la definizione di funzione integrale $F_c$ di una funzione $f \\colon [a,b] \\to \\mathbb{R}$ integrabile secondo Riemann e dimostra che $F_c$ è lipschitziana su $[a,b]$, deducendone la continuità.</p>`,
        solution: `<p><strong>Definizione.</strong> Fissato $c \\in [a,b]$ si pone</p>
        <p>$$F_c(x) = \\int_c^x f(t)\\, dt \\qquad \\forall x \\in [a,b],$$</p>
        <p>dove l'integrale è inteso in senso orientato, cioè $\\int_c^x f = -\\int_x^c f$ se $x \\lt c$, e $F_c(c) = 0$.</p>
        <p><strong>Passo 1 — limitatezza di $f$.</strong> Poiché $f$ è integrabile secondo Riemann su $[a,b]$, essa è limitata, dunque</p>
        <p>$$M = \\sup_{t \\in [a,b]} |f(t)| \\lt +\\infty.$$</p>
        <p><strong>Passo 2 — differenza di due valori di $F_c$.</strong> Siano $x, y \\in [a,b]$. Per l'additività rispetto al dominio:</p>
        <p>$$F_c(x) - F_c(y) = \\int_c^x f(t)\\, dt - \\int_c^y f(t)\\, dt$$</p>
        <p>$$= \\int_y^c f(t)\\, dt + \\int_c^x f(t)\\, dt = \\int_y^x f(t)\\, dt,$$</p>
        <p>identità valida qualunque sia la posizione reciproca di $c$, $x$, $y$.</p>
        <p><strong>Passo 3 — stima.</strong> Passando ai moduli e usando la disuguaglianza triangolare per gli integrali:</p>
        <p>$$|F_c(x) - F_c(y)| = \\left| \\int_y^x f(t)\\, dt \\right| \\le \\left| \\int_y^x |f(t)|\\, dt \\right| \\le M\\,|x-y|.$$</p>
        <p>Dunque $F_c$ è <strong>lipschitziana con costante $M$</strong>.</p>
        <p><strong>Passo 4 — continuità.</strong> Dalla lipschitzianità segue la continuità (anzi l'uniforme continuità): dato $\\varepsilon \\gt 0$ basta scegliere $\\delta = \\varepsilon/(M+1)$, così che</p>
        <p>$$|x-y| \\lt \\delta \\ \\Rightarrow \\ |F_c(x)-F_c(y)| \\le M|x-y| \\lt \\varepsilon.$$</p>
        <p>Negli estremi $a$ e $b$ la continuità è intesa come continuità laterale dal lato interno all'intervallo.</p>`
      },

      {
        id: "s23-teoria3",
        type: "esercizio",
        title: "Teoria 3 — Primitive su un intervallo e controesempio",
        icon: "✎",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Dare la definizione di primitiva di $f$ su un intervallo $I$, enunciare e dimostrare la proposizione che caratterizza la differenza di due primitive. Mostrare poi con un controesempio che l'ipotesi che il dominio sia un intervallo non può essere rimossa.</p>`,
        solution: `<p><strong>Definizione.</strong> Sia $f \\colon I \\to \\mathbb{R}$ con $I \\subseteq \\mathbb{R}$ intervallo. Una funzione derivabile $F \\colon I \\to \\mathbb{R}$ si dice primitiva di $f$ se $F'(x) = f(x)$ per ogni $x \\in I$.</p>
        <p><strong>Proposizione.</strong> Se $F$ e $G$ sono primitive della stessa $f$ sull'intervallo $I$, allora esiste $c \\in \\mathbb{R}$ tale che $F(x) = G(x) + c$ per ogni $x \\in I$.</p>
        <p><strong>Dimostrazione.</strong> Posto $H = F - G$, la funzione $H$ è derivabile su $I$ e per ogni $x \\in I$</p>
        <p>$$H'(x) = F'(x) - G'(x) = f(x) - f(x) = 0.$$</p>
        <p>Per il corollario del Teorema di Lagrange, una funzione con derivata identicamente nulla su un <em>intervallo</em> è costante: esiste dunque $c \\in \\mathbb{R}$ con $H(x) = c$, cioè $F(x) = G(x) + c$.</p>
        <p>Viceversa, se $F = G + c$ allora $F' = G' = f$, quindi anche $F$ è primitiva: l'insieme delle primitive è esattamente $\\{G + c : c \\in \\mathbb{R}\\}$.</p>
        <p><strong>Controesempio.</strong> Sia $D = (-\\infty, 0) \\cup (0, +\\infty)$, che <em>non</em> è un intervallo, e sia $f \\equiv 0$ su $D$. Le funzioni</p>
        <p>$$G(x) = 0, \\qquad F(x) = \\begin{cases} 0 & x \\lt 0 \\\\ 1 & x \\gt 0 \\end{cases}$$</p>
        <p>sono entrambe derivabili con derivata nulla, dunque entrambe primitive di $f$ su $D$, ma $F - G$ non è costante su $D$ (vale $0$ sulla prima componente e $1$ sulla seconda).</p>
        <p>Il passaggio critico della dimostrazione è proprio l'applicazione del Teorema di Lagrange, che richiede di poter congiungere due punti qualsiasi del dominio restando dentro il dominio.</p>`
      },

      {
        id: "s24-teoria4",
        type: "esercizio",
        title: "Teoria 4 — Teorema della media integrale e necessità della continuità",
        icon: "✎",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Enuncia il teorema della media integrale precisando con esattezza ipotesi e tesi, e mostra con un controesempio che l'ipotesi di continuità non può essere indebolita a sola integrabilità.</p>`,
        solution: `<p><strong>Enunciato.</strong> Sia $f \\colon [a,b] \\to \\mathbb{R}$ continua, con $a \\lt b$. Allora esiste almeno un punto $c \\in [a,b]$ tale che</p>
        <p>$$f(c) = \\frac{1}{b-a}\\int_a^b f(x)\\, dx, \\qquad \\text{cioè} \\qquad \\int_a^b f(x)\\, dx = f(c)\\,(b-a).$$</p>
        <p>Si noti che la tesi afferma solo l'<strong>esistenza</strong> di almeno un tale $c$: il punto in generale non è unico.</p>
        <p><strong>Schema della dimostrazione.</strong></p>
        <ol>
          <li>Per Weierstrass $f$ ammette minimo $m$ e massimo $M$ su $[a,b]$.</li>
          <li>Per la stima del valore medio, $m \\le \\lambda \\le M$ con $\\lambda = \\frac{1}{b-a}\\int_a^b f$.</li>
          <li>Per il teorema dei valori intermedi $f$ assume tutti i valori fra $m$ e $M$, dunque assume anche $\\lambda$ in qualche $c \\in [a,b]$.</li>
        </ol>
        <p><strong>Controesempio con la sola integrabilità.</strong> Sia $f \\colon [0,2] \\to \\mathbb{R}$ definita da $f(x) = 0$ per $x \\in [0,1)$ e $f(x) = 1$ per $x \\in [1,2]$. La funzione è limitata e continua tranne che nel solo punto $x = 1$, quindi è integrabile secondo Riemann su $[0,2]$ per il teorema sulle funzioni continue a tratti. Si ha</p>
        <p>$$\\int_0^2 f(x)\\, dx = \\int_0^1 0\\, dx + \\int_1^2 1\\, dx = 1, \\qquad V_m(f) = \\frac{1}{2}\\cdot 1 = \\frac{1}{2}.$$</p>
        <p>Ma $f$ assume soltanto i valori $0$ e $1$: non esiste alcun $c \\in [0,2]$ con $f(c) = \\frac12$. La stima $m \\le V_m(f) \\le M$ resta vera ($0 \\le \\frac12 \\le 1$), ma il valore medio <strong>non viene assunto</strong>: è proprio la continuità, via il teorema dei valori intermedi, a garantire l'esistenza di $c$.</p>`
      },

      {
        id: "s25-scritto1",
        type: "esercizio",
        title: "Scritto 1 — Valore medio di $f(x)=3x^2-2$ su $[0,2]$",
        icon: "✎",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Data $f(x) = 3x^2 - 2$ su $[0,2]$, verifica le ipotesi del teorema della media integrale, calcola il valore medio $V_m(f)$, controlla la stima $m \\le V_m(f) \\le M$ e determina tutti i punti $c \\in [0,2]$ tali che $f(c) = V_m(f)$.</p>`,
        solution: `<p><strong>Passo 1 — verifica delle ipotesi.</strong> La funzione $f(x) = 3x^2 - 2$ è un polinomio, dunque continua (anzi di classe $C^1$) su $[0,2]$: sono soddisfatte le ipotesi sia del criterio di integrabilità sia del teorema della media integrale.</p>
        <p><strong>Passo 2 — calcolo dell'integrale.</strong></p>
        <p>$$\\int_0^2 (3x^2 - 2)\\, dx = \\bigl[x^3 - 2x\\bigr]_0^2 = (8-4) - 0 = 4.$$</p>
        <p><strong>Passo 3 — valore medio.</strong> Essendo $b - a = 2 - 0 = 2$,</p>
        <p>$$V_m(f) = \\frac{1}{b-a}\\int_a^b f(x)\\, dx = \\frac{1}{2}\\cdot 4 = 2.$$</p>
        <p><strong>Passo 4 — verifica della stima.</strong> Su $[0,2]$ la funzione è crescente (infatti $f'(x) = 6x \\ge 0$), quindi $m = \\min f = f(0) = -2$ e $M = \\max f = f(2) = 10$. In effetti $-2 \\le 2 \\le 10$, in accordo con $m \\le V_m(f) \\le M$.</p>
        <p><strong>Passo 5 — ricerca dei punti $c$.</strong></p>
        <p>$$3c^2 - 2 = 2 \\iff 3c^2 = 4 \\iff c^2 = \\frac{4}{3} \\iff c = \\pm\\frac{2}{\\sqrt{3}}.$$</p>
        <p>Il valore $c = -\\frac{2}{\\sqrt{3}}$ non appartiene a $[0,2]$ e va scartato, mentre</p>
        <p>$$c = \\frac{2}{\\sqrt{3}} = \\frac{2\\sqrt{3}}{3} \\approx 1.155 \\in [0,2]$$</p>
        <p>è l'unico punto che realizza la tesi del teorema.</p>`
      },

      {
        id: "s26-scritto2",
        type: "esercizio",
        title: "Scritto 2 — Studio di una funzione integrale",
        icon: "✎",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Sia $F(x) = \\int_1^x (t^2 - 3t + 2)\\, dt$, con $x \\in \\mathbb{R}$. Calcola $F'(x)$, determina gli intervalli di monotonia di $F$ e i suoi punti di massimo e minimo relativi; calcola infine $F(1)$ e $F(3)$.</p>`,
        solution: `<p><strong>Passo 1 — derivata.</strong> L'integranda $f(t) = t^2 - 3t + 2$ è un polinomio, quindi continua su tutto $\\mathbb{R}$: per il Primo Teorema Fondamentale del Calcolo $F$ è derivabile su $\\mathbb{R}$ e</p>
        <p>$$F'(x) = f(x) = x^2 - 3x + 2 \\qquad \\forall x \\in \\mathbb{R}.$$</p>
        <p><strong>Passo 2 — segno della derivata.</strong> Scomponiamo:</p>
        <p>$$x^2 - 3x + 2 = (x-1)(x-2),$$</p>
        <p>che si annulla in $x = 1$ e $x = 2$, è positivo per $x \\lt 1$ oppure $x \\gt 2$, negativo per $1 \\lt x \\lt 2$.</p>
        <figure class="figura" data-id="analisi1_lez39b_gp1"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
 <metadata>
  <rdf:RDF xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
   <cc:Work>
    <dc:type rdf:resource="http://purl.org/dc/dcmitype/StillImage"/>
    <dc:format>image/svg+xml</dc:format>
    <dc:creator>
     <cc:Agent>
      <dc:title>Matplotlib v3.11.2, https://matplotlib.org/</dc:title>
     </cc:Agent>
    </dc:creator>
   </cc:Work>
  </rdf:RDF>
 </metadata>
 <defs>
  <style type="text/css">*{stroke-linejoin: round; stroke-linecap: butt}</style>
 </defs>
 <g id="analisi1_lez39b_gp1-figure_1">
  <g id="analisi1_lez39b_gp1-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez39b_gp1-axes_1">
   <g id="analisi1_lez39b_gp1-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez39b_gp1-FillBetweenPolyCollection_1">
    <defs>
     <path id="analisi1_lez39b_gp1-m95bd284e90" d="M 44.8 -84.571429 
L 44.8 -376 
L 45.944925 -373.564131 
L 47.089849 -371.138074 
L 48.234774 -368.721829 
L 49.379698 -366.315396 
L 50.524623 -363.918775 
L 51.669548 -361.531967 
L 52.814472 -359.154971 
L 53.959397 -356.787787 
L 55.104322 -354.430415 
L 56.249246 -352.082855 
L 57.394171 -349.745107 
L 58.539095 -347.417172 
L 59.68402 -345.099049 
L 60.828945 -342.790738 
L 61.973869 -340.492239 
L 63.118794 -338.203552 
L 64.263719 -335.924677 
L 65.408643 -333.655615 
L 66.553568 -331.396364 
L 67.698492 -329.146926 
L 68.843417 -326.9073 
L 69.988342 -324.677486 
L 71.133266 -322.457485 
L 72.278191 -320.247295 
L 73.423116 -318.046918 
L 74.56804 -315.856353 
L 75.712965 -313.6756 
L 76.857889 -311.504659 
L 78.002814 -309.34353 
L 79.147739 -307.192214 
L 80.292663 -305.050709 
L 81.437588 -302.919017 
L 82.582513 -300.797137 
L 83.727437 -298.685069 
L 84.872362 -296.582814 
L 86.017286 -294.49037 
L 87.162211 -292.407739 
L 88.307136 -290.334919 
L 89.45206 -288.271912 
L 90.596985 -286.218717 
L 91.74191 -284.175335 
L 92.886834 -282.141764 
L 94.031759 -280.118006 
L 95.176683 -278.104059 
L 96.321608 -276.099925 
L 97.466533 -274.105603 
L 98.611457 -272.121094 
L 99.756382 -270.146396 
L 100.901307 -268.181511 
L 102.046231 -266.226437 
L 103.191156 -264.281176 
L 104.33608 -262.345727 
L 105.481005 -260.42009 
L 106.62593 -258.504266 
L 107.770854 -256.598253 
L 108.915779 -254.702053 
L 110.060704 -252.815665 
L 111.205628 -250.939089 
L 112.350553 -249.072325 
L 113.495477 -247.215373 
L 114.640402 -245.368234 
L 115.785327 -243.530907 
L 116.930251 -241.703391 
L 118.075176 -239.885688 
L 119.220101 -238.077797 
L 120.365025 -236.279719 
L 121.50995 -234.491452 
L 122.654874 -232.712998 
L 123.799799 -230.944356 
L 124.944724 -229.185526 
L 126.089648 -227.436508 
L 127.234573 -225.697302 
L 128.379497 -223.967908 
L 129.524422 -222.248327 
L 130.669347 -220.538558 
L 131.814271 -218.838601 
L 132.959196 -217.148456 
L 134.104121 -215.468123 
L 135.249045 -213.797603 
L 136.39397 -212.136894 
L 137.538894 -210.485998 
L 138.683819 -208.844914 
L 139.828744 -207.213642 
L 140.973668 -205.592182 
L 142.118593 -203.980534 
L 143.263518 -202.378699 
L 144.408442 -200.786676 
L 145.553367 -199.204465 
L 146.698291 -197.632066 
L 147.843216 -196.069479 
L 148.988141 -194.516704 
L 150.133065 -192.973742 
L 151.27799 -191.440591 
L 152.422915 -189.917253 
L 153.567839 -188.403727 
L 154.712764 -186.900013 
L 155.857688 -185.406112 
L 157.002613 -183.922022 
L 158.147538 -182.447745 
L 159.292462 -180.98328 
L 160.437387 -179.528627 
L 161.582312 -178.083786 
L 162.727236 -176.648757 
L 163.872161 -175.223541 
L 165.017085 -173.808136 
L 166.16201 -172.402544 
L 167.306935 -171.006764 
L 168.451859 -169.620796 
L 169.596784 -168.24464 
L 170.741709 -166.878297 
L 171.886633 -165.521765 
L 173.031558 -164.175046 
L 174.176482 -162.838139 
L 175.321407 -161.511044 
L 176.466332 -160.193761 
L 177.611256 -158.886291 
L 178.756181 -157.588632 
L 179.901106 -156.300786 
L 181.04603 -155.022752 
L 182.190955 -153.75453 
L 183.335879 -152.49612 
L 184.480804 -151.247523 
L 185.625729 -150.008737 
L 186.770653 -148.779764 
L 187.915578 -147.560603 
L 189.060503 -146.351254 
L 190.205427 -145.151717 
L 191.350352 -143.961992 
L 192.495276 -142.78208 
L 193.640201 -141.611979 
L 194.785126 -140.451691 
L 195.93005 -139.301215 
L 197.074975 -138.160552 
L 198.219899 -137.0297 
L 199.364824 -135.90866 
L 200.509749 -134.797433 
L 201.654673 -133.696018 
L 202.799598 -132.604415 
L 203.944523 -131.522624 
L 205.089447 -130.450645 
L 206.234372 -129.388479 
L 207.379296 -128.336124 
L 208.524221 -127.293582 
L 209.669146 -126.260852 
L 210.81407 -125.237934 
L 211.958995 -124.224828 
L 213.10392 -123.221535 
L 214.248844 -122.228053 
L 215.393769 -121.244384 
L 216.538693 -120.270527 
L 217.683618 -119.306482 
L 218.828543 -118.352249 
L 219.973467 -117.407829 
L 221.118392 -116.47322 
L 222.263317 -115.548424 
L 223.408241 -114.63344 
L 224.553166 -113.728268 
L 225.69809 -112.832908 
L 226.843015 -111.947361 
L 227.98794 -111.071625 
L 229.132864 -110.205702 
L 230.277789 -109.349591 
L 231.422714 -108.503292 
L 232.567638 -107.666805 
L 233.712563 -106.84013 
L 234.857487 -106.023268 
L 236.002412 -105.216217 
L 237.147337 -104.418979 
L 238.292261 -103.631553 
L 239.437186 -102.853939 
L 240.582111 -102.086138 
L 241.727035 -101.328148 
L 242.87196 -100.579971 
L 244.016884 -99.841606 
L 245.161809 -99.113053 
L 246.306734 -98.394312 
L 247.451658 -97.685383 
L 248.596583 -96.986267 
L 249.741508 -96.296962 
L 250.886432 -95.61747 
L 252.031357 -94.94779 
L 253.176281 -94.287922 
L 254.321206 -93.637866 
L 255.466131 -92.997623 
L 256.611055 -92.367191 
L 257.75598 -91.746572 
L 258.900905 -91.135765 
L 260.045829 -90.53477 
L 261.190754 -89.943587 
L 262.335678 -89.362217 
L 263.480603 -88.790658 
L 264.625528 -88.228912 
L 265.770452 -87.676978 
L 266.915377 -87.134856 
L 268.060302 -86.602546 
L 269.205226 -86.080048 
L 270.350151 -85.567363 
L 271.495075 -85.06449 
L 272.64 -84.571429 
L 272.64 -84.571429 
L 272.64 -84.571429 
L 271.495075 -84.571429 
L 270.350151 -84.571429 
L 269.205226 -84.571429 
L 268.060302 -84.571429 
L 266.915377 -84.571429 
L 265.770452 -84.571429 
L 264.625528 -84.571429 
L 263.480603 -84.571429 
L 262.335678 -84.571429 
L 261.190754 -84.571429 
L 260.045829 -84.571429 
L 258.900905 -84.571429 
L 257.75598 -84.571429 
L 256.611055 -84.571429 
L 255.466131 -84.571429 
L 254.321206 -84.571429 
L 253.176281 -84.571429 
L 252.031357 -84.571429 
L 250.886432 -84.571429 
L 249.741508 -84.571429 
L 248.596583 -84.571429 
L 247.451658 -84.571429 
L 246.306734 -84.571429 
L 245.161809 -84.571429 
L 244.016884 -84.571429 
L 242.87196 -84.571429 
L 241.727035 -84.571429 
L 240.582111 -84.571429 
L 239.437186 -84.571429 
L 238.292261 -84.571429 
L 237.147337 -84.571429 
L 236.002412 -84.571429 
L 234.857487 -84.571429 
L 233.712563 -84.571429 
L 232.567638 -84.571429 
L 231.422714 -84.571429 
L 230.277789 -84.571429 
L 229.132864 -84.571429 
L 227.98794 -84.571429 
L 226.843015 -84.571429 
L 225.69809 -84.571429 
L 224.553166 -84.571429 
L 223.408241 -84.571429 
L 222.263317 -84.571429 
L 221.118392 -84.571429 
L 219.973467 -84.571429 
L 218.828543 -84.571429 
L 217.683618 -84.571429 
L 216.538693 -84.571429 
L 215.393769 -84.571429 
L 214.248844 -84.571429 
L 213.10392 -84.571429 
L 211.958995 -84.571429 
L 210.81407 -84.571429 
L 209.669146 -84.571429 
L 208.524221 -84.571429 
L 207.379296 -84.571429 
L 206.234372 -84.571429 
L 205.089447 -84.571429 
L 203.944523 -84.571429 
L 202.799598 -84.571429 
L 201.654673 -84.571429 
L 200.509749 -84.571429 
L 199.364824 -84.571429 
L 198.219899 -84.571429 
L 197.074975 -84.571429 
L 195.93005 -84.571429 
L 194.785126 -84.571429 
L 193.640201 -84.571429 
L 192.495276 -84.571429 
L 191.350352 -84.571429 
L 190.205427 -84.571429 
L 189.060503 -84.571429 
L 187.915578 -84.571429 
L 186.770653 -84.571429 
L 185.625729 -84.571429 
L 184.480804 -84.571429 
L 183.335879 -84.571429 
L 182.190955 -84.571429 
L 181.04603 -84.571429 
L 179.901106 -84.571429 
L 178.756181 -84.571429 
L 177.611256 -84.571429 
L 176.466332 -84.571429 
L 175.321407 -84.571429 
L 174.176482 -84.571429 
L 173.031558 -84.571429 
L 171.886633 -84.571429 
L 170.741709 -84.571429 
L 169.596784 -84.571429 
L 168.451859 -84.571429 
L 167.306935 -84.571429 
L 166.16201 -84.571429 
L 165.017085 -84.571429 
L 163.872161 -84.571429 
L 162.727236 -84.571429 
L 161.582312 -84.571429 
L 160.437387 -84.571429 
L 159.292462 -84.571429 
L 158.147538 -84.571429 
L 157.002613 -84.571429 
L 155.857688 -84.571429 
L 154.712764 -84.571429 
L 153.567839 -84.571429 
L 152.422915 -84.571429 
L 151.27799 -84.571429 
L 150.133065 -84.571429 
L 148.988141 -84.571429 
L 147.843216 -84.571429 
L 146.698291 -84.571429 
L 145.553367 -84.571429 
L 144.408442 -84.571429 
L 143.263518 -84.571429 
L 142.118593 -84.571429 
L 140.973668 -84.571429 
L 139.828744 -84.571429 
L 138.683819 -84.571429 
L 137.538894 -84.571429 
L 136.39397 -84.571429 
L 135.249045 -84.571429 
L 134.104121 -84.571429 
L 132.959196 -84.571429 
L 131.814271 -84.571429 
L 130.669347 -84.571429 
L 129.524422 -84.571429 
L 128.379497 -84.571429 
L 127.234573 -84.571429 
L 126.089648 -84.571429 
L 124.944724 -84.571429 
L 123.799799 -84.571429 
L 122.654874 -84.571429 
L 121.50995 -84.571429 
L 120.365025 -84.571429 
L 119.220101 -84.571429 
L 118.075176 -84.571429 
L 116.930251 -84.571429 
L 115.785327 -84.571429 
L 114.640402 -84.571429 
L 113.495477 -84.571429 
L 112.350553 -84.571429 
L 111.205628 -84.571429 
L 110.060704 -84.571429 
L 108.915779 -84.571429 
L 107.770854 -84.571429 
L 106.62593 -84.571429 
L 105.481005 -84.571429 
L 104.33608 -84.571429 
L 103.191156 -84.571429 
L 102.046231 -84.571429 
L 100.901307 -84.571429 
L 99.756382 -84.571429 
L 98.611457 -84.571429 
L 97.466533 -84.571429 
L 96.321608 -84.571429 
L 95.176683 -84.571429 
L 94.031759 -84.571429 
L 92.886834 -84.571429 
L 91.74191 -84.571429 
L 90.596985 -84.571429 
L 89.45206 -84.571429 
L 88.307136 -84.571429 
L 87.162211 -84.571429 
L 86.017286 -84.571429 
L 84.872362 -84.571429 
L 83.727437 -84.571429 
L 82.582513 -84.571429 
L 81.437588 -84.571429 
L 80.292663 -84.571429 
L 79.147739 -84.571429 
L 78.002814 -84.571429 
L 76.857889 -84.571429 
L 75.712965 -84.571429 
L 74.56804 -84.571429 
L 73.423116 -84.571429 
L 72.278191 -84.571429 
L 71.133266 -84.571429 
L 69.988342 -84.571429 
L 68.843417 -84.571429 
L 67.698492 -84.571429 
L 66.553568 -84.571429 
L 65.408643 -84.571429 
L 64.263719 -84.571429 
L 63.118794 -84.571429 
L 61.973869 -84.571429 
L 60.828945 -84.571429 
L 59.68402 -84.571429 
L 58.539095 -84.571429 
L 57.394171 -84.571429 
L 56.249246 -84.571429 
L 55.104322 -84.571429 
L 53.959397 -84.571429 
L 52.814472 -84.571429 
L 51.669548 -84.571429 
L 50.524623 -84.571429 
L 49.379698 -84.571429 
L 48.234774 -84.571429 
L 47.089849 -84.571429 
L 45.944925 -84.571429 
L 44.8 -84.571429 
z
"/>
    </defs>
    <g clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)">
     <use xlink:href="#analisi1_lez39b_gp1-m95bd284e90" x="0" y="400" style="fill: #7c4dff; fill-opacity: 0.15"/>
    </g>
   </g>
   <g id="analisi1_lez39b_gp1-FillBetweenPolyCollection_2">
    <defs>
     <path id="analisi1_lez39b_gp1-m800a0e762a" d="M 386.56 -84.571429 
L 386.56 -84.571429 
L 387.704925 -85.06449 
L 388.849849 -85.567363 
L 389.994774 -86.080048 
L 391.139698 -86.602546 
L 392.284623 -87.134856 
L 393.429548 -87.676978 
L 394.574472 -88.228912 
L 395.719397 -88.790658 
L 396.864322 -89.362217 
L 398.009246 -89.943587 
L 399.154171 -90.53477 
L 400.299095 -91.135765 
L 401.44402 -91.746572 
L 402.588945 -92.367191 
L 403.733869 -92.997623 
L 404.878794 -93.637866 
L 406.023719 -94.287922 
L 407.168643 -94.94779 
L 408.313568 -95.61747 
L 409.458492 -96.296962 
L 410.603417 -96.986267 
L 411.748342 -97.685383 
L 412.893266 -98.394312 
L 414.038191 -99.113053 
L 415.183116 -99.841606 
L 416.32804 -100.579971 
L 417.472965 -101.328148 
L 418.617889 -102.086138 
L 419.762814 -102.853939 
L 420.907739 -103.631553 
L 422.052663 -104.418979 
L 423.197588 -105.216217 
L 424.342513 -106.023268 
L 425.487437 -106.84013 
L 426.632362 -107.666805 
L 427.777286 -108.503292 
L 428.922211 -109.349591 
L 430.067136 -110.205702 
L 431.21206 -111.071625 
L 432.356985 -111.947361 
L 433.50191 -112.832908 
L 434.646834 -113.728268 
L 435.791759 -114.63344 
L 436.936683 -115.548424 
L 438.081608 -116.47322 
L 439.226533 -117.407829 
L 440.371457 -118.352249 
L 441.516382 -119.306482 
L 442.661307 -120.270527 
L 443.806231 -121.244384 
L 444.951156 -122.228053 
L 446.09608 -123.221535 
L 447.241005 -124.224828 
L 448.38593 -125.237934 
L 449.530854 -126.260852 
L 450.675779 -127.293582 
L 451.820704 -128.336124 
L 452.965628 -129.388479 
L 454.110553 -130.450645 
L 455.255477 -131.522624 
L 456.400402 -132.604415 
L 457.545327 -133.696018 
L 458.690251 -134.797433 
L 459.835176 -135.90866 
L 460.980101 -137.0297 
L 462.125025 -138.160552 
L 463.26995 -139.301215 
L 464.414874 -140.451691 
L 465.559799 -141.611979 
L 466.704724 -142.78208 
L 467.849648 -143.961992 
L 468.994573 -145.151717 
L 470.139497 -146.351254 
L 471.284422 -147.560603 
L 472.429347 -148.779764 
L 473.574271 -150.008737 
L 474.719196 -151.247523 
L 475.864121 -152.49612 
L 477.009045 -153.75453 
L 478.15397 -155.022752 
L 479.298894 -156.300786 
L 480.443819 -157.588632 
L 481.588744 -158.886291 
L 482.733668 -160.193761 
L 483.878593 -161.511044 
L 485.023518 -162.838139 
L 486.168442 -164.175046 
L 487.313367 -165.521765 
L 488.458291 -166.878297 
L 489.603216 -168.24464 
L 490.748141 -169.620796 
L 491.893065 -171.006764 
L 493.03799 -172.402544 
L 494.182915 -173.808136 
L 495.327839 -175.223541 
L 496.472764 -176.648757 
L 497.617688 -178.083786 
L 498.762613 -179.528627 
L 499.907538 -180.98328 
L 501.052462 -182.447745 
L 502.197387 -183.922022 
L 503.342312 -185.406112 
L 504.487236 -186.900013 
L 505.632161 -188.403727 
L 506.777085 -189.917253 
L 507.92201 -191.440591 
L 509.066935 -192.973742 
L 510.211859 -194.516704 
L 511.356784 -196.069479 
L 512.501709 -197.632066 
L 513.646633 -199.204465 
L 514.791558 -200.786676 
L 515.936482 -202.378699 
L 517.081407 -203.980534 
L 518.226332 -205.592182 
L 519.371256 -207.213642 
L 520.516181 -208.844914 
L 521.661106 -210.485998 
L 522.80603 -212.136894 
L 523.950955 -213.797603 
L 525.095879 -215.468123 
L 526.240804 -217.148456 
L 527.385729 -218.838601 
L 528.530653 -220.538558 
L 529.675578 -222.248327 
L 530.820503 -223.967908 
L 531.965427 -225.697302 
L 533.110352 -227.436508 
L 534.255276 -229.185526 
L 535.400201 -230.944356 
L 536.545126 -232.712998 
L 537.69005 -234.491452 
L 538.834975 -236.279719 
L 539.979899 -238.077797 
L 541.124824 -239.885688 
L 542.269749 -241.703391 
L 543.414673 -243.530907 
L 544.559598 -245.368234 
L 545.704523 -247.215373 
L 546.849447 -249.072325 
L 547.994372 -250.939089 
L 549.139296 -252.815665 
L 550.284221 -254.702053 
L 551.429146 -256.598253 
L 552.57407 -258.504266 
L 553.718995 -260.42009 
L 554.86392 -262.345727 
L 556.008844 -264.281176 
L 557.153769 -266.226437 
L 558.298693 -268.181511 
L 559.443618 -270.146396 
L 560.588543 -272.121094 
L 561.733467 -274.105603 
L 562.878392 -276.099925 
L 564.023317 -278.104059 
L 565.168241 -280.118006 
L 566.313166 -282.141764 
L 567.45809 -284.175335 
L 568.603015 -286.218717 
L 569.74794 -288.271912 
L 570.892864 -290.334919 
L 572.037789 -292.407739 
L 573.182714 -294.49037 
L 574.327638 -296.582814 
L 575.472563 -298.685069 
L 576.617487 -300.797137 
L 577.762412 -302.919017 
L 578.907337 -305.050709 
L 580.052261 -307.192214 
L 581.197186 -309.34353 
L 582.342111 -311.504659 
L 583.487035 -313.6756 
L 584.63196 -315.856353 
L 585.776884 -318.046918 
L 586.921809 -320.247295 
L 588.066734 -322.457485 
L 589.211658 -324.677486 
L 590.356583 -326.9073 
L 591.501508 -329.146926 
L 592.646432 -331.396364 
L 593.791357 -333.655615 
L 594.936281 -335.924677 
L 596.081206 -338.203552 
L 597.226131 -340.492239 
L 598.371055 -342.790738 
L 599.51598 -345.099049 
L 600.660905 -347.417172 
L 601.805829 -349.745107 
L 602.950754 -352.082855 
L 604.095678 -354.430415 
L 605.240603 -356.787787 
L 606.385528 -359.154971 
L 607.530452 -361.531967 
L 608.675377 -363.918775 
L 609.820302 -366.315396 
L 610.965226 -368.721829 
L 612.110151 -371.138074 
L 613.255075 -373.564131 
L 614.4 -376 
L 614.4 -84.571429 
L 614.4 -84.571429 
L 613.255075 -84.571429 
L 612.110151 -84.571429 
L 610.965226 -84.571429 
L 609.820302 -84.571429 
L 608.675377 -84.571429 
L 607.530452 -84.571429 
L 606.385528 -84.571429 
L 605.240603 -84.571429 
L 604.095678 -84.571429 
L 602.950754 -84.571429 
L 601.805829 -84.571429 
L 600.660905 -84.571429 
L 599.51598 -84.571429 
L 598.371055 -84.571429 
L 597.226131 -84.571429 
L 596.081206 -84.571429 
L 594.936281 -84.571429 
L 593.791357 -84.571429 
L 592.646432 -84.571429 
L 591.501508 -84.571429 
L 590.356583 -84.571429 
L 589.211658 -84.571429 
L 588.066734 -84.571429 
L 586.921809 -84.571429 
L 585.776884 -84.571429 
L 584.63196 -84.571429 
L 583.487035 -84.571429 
L 582.342111 -84.571429 
L 581.197186 -84.571429 
L 580.052261 -84.571429 
L 578.907337 -84.571429 
L 577.762412 -84.571429 
L 576.617487 -84.571429 
L 575.472563 -84.571429 
L 574.327638 -84.571429 
L 573.182714 -84.571429 
L 572.037789 -84.571429 
L 570.892864 -84.571429 
L 569.74794 -84.571429 
L 568.603015 -84.571429 
L 567.45809 -84.571429 
L 566.313166 -84.571429 
L 565.168241 -84.571429 
L 564.023317 -84.571429 
L 562.878392 -84.571429 
L 561.733467 -84.571429 
L 560.588543 -84.571429 
L 559.443618 -84.571429 
L 558.298693 -84.571429 
L 557.153769 -84.571429 
L 556.008844 -84.571429 
L 554.86392 -84.571429 
L 553.718995 -84.571429 
L 552.57407 -84.571429 
L 551.429146 -84.571429 
L 550.284221 -84.571429 
L 549.139296 -84.571429 
L 547.994372 -84.571429 
L 546.849447 -84.571429 
L 545.704523 -84.571429 
L 544.559598 -84.571429 
L 543.414673 -84.571429 
L 542.269749 -84.571429 
L 541.124824 -84.571429 
L 539.979899 -84.571429 
L 538.834975 -84.571429 
L 537.69005 -84.571429 
L 536.545126 -84.571429 
L 535.400201 -84.571429 
L 534.255276 -84.571429 
L 533.110352 -84.571429 
L 531.965427 -84.571429 
L 530.820503 -84.571429 
L 529.675578 -84.571429 
L 528.530653 -84.571429 
L 527.385729 -84.571429 
L 526.240804 -84.571429 
L 525.095879 -84.571429 
L 523.950955 -84.571429 
L 522.80603 -84.571429 
L 521.661106 -84.571429 
L 520.516181 -84.571429 
L 519.371256 -84.571429 
L 518.226332 -84.571429 
L 517.081407 -84.571429 
L 515.936482 -84.571429 
L 514.791558 -84.571429 
L 513.646633 -84.571429 
L 512.501709 -84.571429 
L 511.356784 -84.571429 
L 510.211859 -84.571429 
L 509.066935 -84.571429 
L 507.92201 -84.571429 
L 506.777085 -84.571429 
L 505.632161 -84.571429 
L 504.487236 -84.571429 
L 503.342312 -84.571429 
L 502.197387 -84.571429 
L 501.052462 -84.571429 
L 499.907538 -84.571429 
L 498.762613 -84.571429 
L 497.617688 -84.571429 
L 496.472764 -84.571429 
L 495.327839 -84.571429 
L 494.182915 -84.571429 
L 493.03799 -84.571429 
L 491.893065 -84.571429 
L 490.748141 -84.571429 
L 489.603216 -84.571429 
L 488.458291 -84.571429 
L 487.313367 -84.571429 
L 486.168442 -84.571429 
L 485.023518 -84.571429 
L 483.878593 -84.571429 
L 482.733668 -84.571429 
L 481.588744 -84.571429 
L 480.443819 -84.571429 
L 479.298894 -84.571429 
L 478.15397 -84.571429 
L 477.009045 -84.571429 
L 475.864121 -84.571429 
L 474.719196 -84.571429 
L 473.574271 -84.571429 
L 472.429347 -84.571429 
L 471.284422 -84.571429 
L 470.139497 -84.571429 
L 468.994573 -84.571429 
L 467.849648 -84.571429 
L 466.704724 -84.571429 
L 465.559799 -84.571429 
L 464.414874 -84.571429 
L 463.26995 -84.571429 
L 462.125025 -84.571429 
L 460.980101 -84.571429 
L 459.835176 -84.571429 
L 458.690251 -84.571429 
L 457.545327 -84.571429 
L 456.400402 -84.571429 
L 455.255477 -84.571429 
L 454.110553 -84.571429 
L 452.965628 -84.571429 
L 451.820704 -84.571429 
L 450.675779 -84.571429 
L 449.530854 -84.571429 
L 448.38593 -84.571429 
L 447.241005 -84.571429 
L 446.09608 -84.571429 
L 444.951156 -84.571429 
L 443.806231 -84.571429 
L 442.661307 -84.571429 
L 441.516382 -84.571429 
L 440.371457 -84.571429 
L 439.226533 -84.571429 
L 438.081608 -84.571429 
L 436.936683 -84.571429 
L 435.791759 -84.571429 
L 434.646834 -84.571429 
L 433.50191 -84.571429 
L 432.356985 -84.571429 
L 431.21206 -84.571429 
L 430.067136 -84.571429 
L 428.922211 -84.571429 
L 427.777286 -84.571429 
L 426.632362 -84.571429 
L 425.487437 -84.571429 
L 424.342513 -84.571429 
L 423.197588 -84.571429 
L 422.052663 -84.571429 
L 420.907739 -84.571429 
L 419.762814 -84.571429 
L 418.617889 -84.571429 
L 417.472965 -84.571429 
L 416.32804 -84.571429 
L 415.183116 -84.571429 
L 414.038191 -84.571429 
L 412.893266 -84.571429 
L 411.748342 -84.571429 
L 410.603417 -84.571429 
L 409.458492 -84.571429 
L 408.313568 -84.571429 
L 407.168643 -84.571429 
L 406.023719 -84.571429 
L 404.878794 -84.571429 
L 403.733869 -84.571429 
L 402.588945 -84.571429 
L 401.44402 -84.571429 
L 400.299095 -84.571429 
L 399.154171 -84.571429 
L 398.009246 -84.571429 
L 396.864322 -84.571429 
L 395.719397 -84.571429 
L 394.574472 -84.571429 
L 393.429548 -84.571429 
L 392.284623 -84.571429 
L 391.139698 -84.571429 
L 389.994774 -84.571429 
L 388.849849 -84.571429 
L 387.704925 -84.571429 
L 386.56 -84.571429 
z
"/>
    </defs>
    <g clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)">
     <use xlink:href="#analisi1_lez39b_gp1-m800a0e762a" x="0" y="400" style="fill: #7c4dff; fill-opacity: 0.15"/>
    </g>
   </g>
   <g id="analisi1_lez39b_gp1-matplotlib.axis_1">
    <g id="analisi1_lez39b_gp1-xtick_1">
     <g id="analisi1_lez39b_gp1-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_2">
      <defs>
       <path id="analisi1_lez39b_gp1-m0ef926a180" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m0ef926a180" x="44.8" y="315.428571" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_1">
      <!-- -1 -->
      <g style="fill: currentColor" transform="translate(39.316328 330.285993) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39b_gp1-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez39b_gp1-DejaVuSans-14" d="M 794 531 
L 1825 531 
L 1825 4091 
L 703 3866 
L 703 4441 
L 1819 4666 
L 2450 4666 
L 2450 531 
L 3481 531 
L 3481 0 
L 794 0 
L 794 531 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-14" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_gp1-xtick_2">
     <g id="analisi1_lez39b_gp1-line2d_3">
      <path d="M 158.72 364 
L 158.72 24 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m0ef926a180" x="158.72" y="315.428571" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_2">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(155.220625 330.285993) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39b_gp1-DejaVuSans-13" d="M 2034 4250 
Q 1547 4250 1301 3770 
Q 1056 3291 1056 2328 
Q 1056 1369 1301 889 
Q 1547 409 2034 409 
Q 2525 409 2770 889 
Q 3016 1369 3016 2328 
Q 3016 3291 2770 3770 
Q 2525 4250 2034 4250 
z
M 2034 4750 
Q 2819 4750 3233 4129 
Q 3647 3509 3647 2328 
Q 3647 1150 3233 529 
Q 2819 -91 2034 -91 
Q 1250 -91 836 529 
Q 422 1150 422 2328 
Q 422 3509 836 4129 
Q 1250 4750 2034 4750 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_gp1-xtick_3">
     <g id="analisi1_lez39b_gp1-line2d_5">
      <path d="M 272.64 364 
L 272.64 24 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m0ef926a180" x="272.64" y="315.428571" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_3">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(269.140625 330.285993) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_gp1-xtick_4">
     <g id="analisi1_lez39b_gp1-line2d_7">
      <path d="M 386.56 364 
L 386.56 24 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m0ef926a180" x="386.56" y="315.428571" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_4">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(383.060625 330.285993) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39b_gp1-DejaVuSans-15" d="M 1228 531 
L 3431 531 
L 3431 0 
L 469 0 
L 469 531 
Q 828 903 1448 1529 
Q 2069 2156 2228 2338 
Q 2531 2678 2651 2914 
Q 2772 3150 2772 3378 
Q 2772 3750 2511 3984 
Q 2250 4219 1831 4219 
Q 1534 4219 1204 4116 
Q 875 4013 500 3803 
L 500 4441 
Q 881 4594 1212 4672 
Q 1544 4750 1819 4750 
Q 2544 4750 2975 4387 
Q 3406 4025 3406 3419 
Q 3406 3131 3298 2873 
Q 3191 2616 2906 2266 
Q 2828 2175 2409 1742 
Q 1991 1309 1228 531 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_gp1-xtick_5">
     <g id="analisi1_lez39b_gp1-line2d_9">
      <path d="M 500.48 364 
L 500.48 24 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m0ef926a180" x="500.48" y="315.428571" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_5">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(496.980625 330.285993) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39b_gp1-DejaVuSans-16" d="M 2597 2516 
Q 3050 2419 3304 2112 
Q 3559 1806 3559 1356 
Q 3559 666 3084 287 
Q 2609 -91 1734 -91 
Q 1441 -91 1130 -33 
Q 819 25 488 141 
L 488 750 
Q 750 597 1062 519 
Q 1375 441 1716 441 
Q 2309 441 2620 675 
Q 2931 909 2931 1356 
Q 2931 1769 2642 2001 
Q 2353 2234 1838 2234 
L 1294 2234 
L 1294 2753 
L 1863 2753 
Q 2328 2753 2575 2939 
Q 2822 3125 2822 3475 
Q 2822 3834 2567 4026 
Q 2313 4219 1838 4219 
Q 1578 4219 1281 4162 
Q 984 4106 628 3988 
L 628 4550 
Q 988 4650 1302 4700 
Q 1616 4750 1894 4750 
Q 2613 4750 3031 4423 
Q 3450 4097 3450 3541 
Q 3450 3153 3228 2886 
Q 3006 2619 2597 2516 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_gp1-xtick_6">
     <g id="analisi1_lez39b_gp1-line2d_11">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m0ef926a180" x="614.4" y="315.428571" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_6">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(610.900625 330.285993) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39b_gp1-DejaVuSans-17" d="M 2419 4116 
L 825 1625 
L 2419 1625 
L 2419 4116 
z
M 2253 4666 
L 3047 4666 
L 3047 1625 
L 3713 1625 
L 3713 1100 
L 3047 1100 
L 3047 0 
L 2419 0 
L 2419 1100 
L 313 1100 
L 313 1709 
L 2253 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez39b_gp1-matplotlib.axis_2">
    <g id="analisi1_lez39b_gp1-ytick_1">
     <g id="analisi1_lez39b_gp1-line2d_13">
      <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_14">
      <defs>
       <path id="analisi1_lez39b_gp1-m570419c77f" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m570419c77f" x="158.72" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_7">
      <!-- -1 -->
      <g style="fill: currentColor" transform="translate(141.252656 368.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-14" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_gp1-ytick_2">
     <g id="analisi1_lez39b_gp1-line2d_15">
      <path d="M 44.8 315.428571 
L 614.4 315.428571 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m570419c77f" x="158.72" y="315.428571" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_8">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(145.22125 319.607282) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_gp1-ytick_3">
     <g id="analisi1_lez39b_gp1-line2d_17">
      <path d="M 44.8 266.857143 
L 614.4 266.857143 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m570419c77f" x="158.72" y="266.857143" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_9">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(145.22125 271.035854) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_gp1-ytick_4">
     <g id="analisi1_lez39b_gp1-line2d_19">
      <path d="M 44.8 218.285714 
L 614.4 218.285714 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_20">
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m570419c77f" x="158.72" y="218.285714" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_10">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(145.22125 222.464425) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_gp1-ytick_5">
     <g id="analisi1_lez39b_gp1-line2d_21">
      <path d="M 44.8 169.714286 
L 614.4 169.714286 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_22">
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m570419c77f" x="158.72" y="169.714286" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_11">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(145.22125 173.892997) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_gp1-ytick_6">
     <g id="analisi1_lez39b_gp1-line2d_23">
      <path d="M 44.8 121.142857 
L 614.4 121.142857 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_24">
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m570419c77f" x="158.72" y="121.142857" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_12">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(145.22125 125.321568) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_gp1-ytick_7">
     <g id="analisi1_lez39b_gp1-line2d_25">
      <path d="M 44.8 72.571429 
L 614.4 72.571429 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_26">
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m570419c77f" x="158.72" y="72.571429" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_13">
      <!-- 5 -->
      <g style="fill: currentColor" transform="translate(145.22125 76.75014) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39b_gp1-DejaVuSans-18" d="M 691 4666 
L 3169 4666 
L 3169 4134 
L 1269 4134 
L 1269 2991 
Q 1406 3038 1543 3061 
Q 1681 3084 1819 3084 
Q 2600 3084 3056 2656 
Q 3513 2228 3513 1497 
Q 3513 744 3044 326 
Q 2575 -91 1722 -91 
Q 1428 -91 1123 -41 
Q 819 9 494 109 
L 494 744 
Q 775 591 1075 516 
Q 1375 441 1709 441 
Q 2250 441 2565 725 
Q 2881 1009 2881 1497 
Q 2881 1984 2565 2268 
Q 2250 2553 1709 2553 
Q 1456 2553 1204 2497 
Q 953 2441 691 2322 
L 691 4666 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-18"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez39b_gp1-ytick_8">
     <g id="analisi1_lez39b_gp1-line2d_27">
      <path d="M 44.8 24 
L 614.4 24 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez39b_gp1-line2d_28">
      <g>
       <use xlink:href="#analisi1_lez39b_gp1-m570419c77f" x="158.72" y="24" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez39b_gp1-text_14">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(145.22125 28.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez39b_gp1-DejaVuSans-19" d="M 2113 2584 
Q 1688 2584 1439 2293 
Q 1191 2003 1191 1497 
Q 1191 994 1439 701 
Q 1688 409 2113 409 
Q 2538 409 2786 701 
Q 3034 994 3034 1497 
Q 3034 2003 2786 2293 
Q 2538 2584 2113 2584 
z
M 3366 4563 
L 3366 3988 
Q 3128 4100 2886 4159 
Q 2644 4219 2406 4219 
Q 1781 4219 1451 3797 
Q 1122 3375 1075 2522 
Q 1259 2794 1537 2939 
Q 1816 3084 2150 3084 
Q 2853 3084 3261 2657 
Q 3669 2231 3669 1497 
Q 3669 778 3244 343 
Q 2819 -91 2113 -91 
Q 1303 -91 875 529 
Q 447 1150 447 2328 
Q 447 3434 972 4092 
Q 1497 4750 2381 4750 
Q 2619 4750 2861 4703 
Q 3103 4656 3366 4563 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-19"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez39b_gp1-line2d_29">
    <defs>
     <path id="analisi1_lez39b_gp1-m7bf3198bd6" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez39b_gp1-m7bf3198bd6" x="614.4" y="315.428571" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez39b_gp1-line2d_30">
    <defs>
     <path id="analisi1_lez39b_gp1-m610eeb72b3" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez39b_gp1-m610eeb72b3" x="158.72" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez39b_gp1-line2d_31">
    <path d="M 44.8 24 
L 53.351126 41.955807 
L 61.427189 58.411495 
L 69.503253 74.37897 
L 77.579316 89.85823 
L 85.655379 104.849276 
L 93.731443 119.352108 
L 101.332444 132.555851 
L 108.933445 145.327128 
L 116.534445 157.665938 
L 124.135446 169.572281 
L 131.736447 181.046158 
L 138.862385 191.410151 
L 145.988324 201.394045 
L 153.114262 210.997843 
L 160.2402 220.221542 
L 167.366138 229.065145 
L 174.017014 236.976241 
L 180.66789 244.55623 
L 187.318766 251.805112 
L 193.969641 258.722887 
L 200.620517 265.309555 
L 207.271393 271.565115 
L 213.447206 277.077374 
L 219.623019 282.304137 
L 225.798832 287.245405 
L 231.974646 291.901177 
L 238.150459 296.271454 
L 244.326272 300.356235 
L 250.027023 303.873404 
L 255.727773 307.147311 
L 261.428524 310.177955 
L 267.129274 312.965337 
L 272.830025 315.509456 
L 278.530776 317.810313 
L 284.231526 319.867908 
L 289.932277 321.68224 
L 295.633028 323.25331 
L 301.333778 324.581117 
L 307.034529 325.665662 
L 312.735279 326.506944 
L 318.43603 327.104964 
L 323.661718 327.43945 
L 328.887406 327.569528 
L 334.113094 327.495198 
L 339.338782 327.21646 
L 344.56447 326.733314 
L 350.265221 325.973119 
L 355.965972 324.969661 
L 361.666722 323.722941 
L 367.367473 322.232959 
L 373.068224 320.499714 
L 378.768974 318.523207 
L 384.469725 316.303438 
L 390.170475 313.840406 
L 395.871226 311.134111 
L 401.571977 308.184555 
L 407.272727 304.991736 
L 412.973478 301.555654 
L 418.674229 297.87631 
L 424.850042 293.615839 
L 431.025855 289.069873 
L 437.201668 284.238411 
L 443.377481 279.121454 
L 449.553294 273.719001 
L 455.729108 268.031053 
L 461.904921 262.057609 
L 468.555796 255.305388 
L 475.206672 248.22206 
L 481.857548 240.807624 
L 488.508424 233.062081 
L 495.159299 224.985431 
L 501.810175 216.577674 
L 508.936113 207.201936 
L 516.062052 197.446099 
L 523.18799 187.310165 
L 530.313928 176.794134 
L 537.439867 165.898005 
L 545.040867 153.856516 
L 552.641868 141.38256 
L 560.242869 128.476138 
L 567.84387 115.137249 
L 575.444871 101.365893 
L 583.520934 86.259973 
L 591.596997 70.665839 
L 599.673061 54.583491 
L 607.749124 38.012928 
L 614.4 24 
L 614.4 24 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez39b_gp1-line2d_32">
    <path d="M 44.8 24 
L 53.351126 41.955807 
L 61.427189 58.411495 
L 69.503253 74.37897 
L 77.579316 89.85823 
L 85.655379 104.849276 
L 93.731443 119.352108 
L 101.332444 132.555851 
L 108.933445 145.327128 
L 116.534445 157.665938 
L 124.135446 169.572281 
L 131.736447 181.046158 
L 138.862385 191.410151 
L 145.988324 201.394045 
L 153.114262 210.997843 
L 160.2402 220.221542 
L 167.366138 229.065145 
L 174.017014 236.976241 
L 180.66789 244.55623 
L 187.318766 251.805112 
L 193.969641 258.722887 
L 200.620517 265.309555 
L 207.271393 271.565115 
L 213.447206 277.077374 
L 219.623019 282.304137 
L 225.798832 287.245405 
L 231.974646 291.901177 
L 238.150459 296.271454 
L 244.326272 300.356235 
L 250.027023 303.873404 
L 255.727773 307.147311 
L 261.428524 310.177955 
L 267.129274 312.965337 
L 272.354962 315.306738 
L 272.354962 315.306738 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #7c4dff; stroke-opacity: 0.9; stroke-width: 3.6; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez39b_gp1-line2d_33">
    <path d="M 386.845038 315.306738 
L 392.545788 312.742346 
L 398.246539 309.934693 
L 403.947289 306.883777 
L 409.64804 303.589598 
L 415.348791 300.052157 
L 421.524604 295.945415 
L 427.700417 291.553177 
L 433.87623 286.875443 
L 440.052043 281.912214 
L 446.227857 276.66349 
L 452.40367 271.12927 
L 458.579483 265.309555 
L 465.230359 258.722887 
L 471.881234 251.805112 
L 478.53211 244.55623 
L 485.182986 236.976241 
L 491.833862 229.065145 
L 498.484737 220.822941 
L 505.610676 211.624581 
L 512.736614 202.046124 
L 519.862552 192.087569 
L 526.98849 181.748916 
L 534.114429 171.030166 
L 541.71543 159.177881 
L 549.31643 146.893129 
L 556.917431 134.175911 
L 564.518432 121.026226 
L 572.119433 107.444075 
L 580.195496 92.539184 
L 588.27156 77.14608 
L 596.347623 61.264761 
L 604.423686 44.895228 
L 612.49975 28.03748 
L 614.4 24 
L 614.4 24 
" clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)" style="fill: none; stroke: #7c4dff; stroke-opacity: 0.9; stroke-width: 3.6; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez39b_gp1-patch_3">
    <path d="M 158.72 364 
L 158.72 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez39b_gp1-patch_4">
    <path d="M 44.8 315.428571 
L 614.4 315.428571 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez39b_gp1-text_15">
    <!-- F crescente -->
    <g style="fill: currentColor" transform="translate(126.960938 208.285714) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez39b_gp1-DejaVuSans-29" d="M 628 4666 
L 3309 4666 
L 3309 4134 
L 1259 4134 
L 1259 2759 
L 3109 2759 
L 3109 2228 
L 1259 2228 
L 1259 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_gp1-DejaVuSans-3" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_gp1-DejaVuSans-46" d="M 3122 3366 
L 3122 2828 
Q 2878 2963 2633 3030 
Q 2388 3097 2138 3097 
Q 1578 3097 1268 2742 
Q 959 2388 959 1747 
Q 959 1106 1268 751 
Q 1578 397 2138 397 
Q 2388 397 2633 464 
Q 2878 531 3122 666 
L 3122 134 
Q 2881 22 2623 -34 
Q 2366 -91 2075 -91 
Q 1284 -91 818 406 
Q 353 903 353 1747 
Q 353 2603 823 3093 
Q 1294 3584 2113 3584 
Q 2378 3584 2631 3529 
Q 2884 3475 3122 3366 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_gp1-DejaVuSans-55" d="M 2631 2963 
Q 2534 3019 2420 3045 
Q 2306 3072 2169 3072 
Q 1681 3072 1420 2755 
Q 1159 2438 1159 1844 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1341 3275 1631 3429 
Q 1922 3584 2338 3584 
Q 2397 3584 2469 3576 
Q 2541 3569 2628 3553 
L 2631 2963 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_gp1-DejaVuSans-48" d="M 3597 1894 
L 3597 1613 
L 953 1613 
Q 991 1019 1311 708 
Q 1631 397 2203 397 
Q 2534 397 2845 478 
Q 3156 559 3463 722 
L 3463 178 
Q 3153 47 2828 -22 
Q 2503 -91 2169 -91 
Q 1331 -91 842 396 
Q 353 884 353 1716 
Q 353 2575 817 3079 
Q 1281 3584 2069 3584 
Q 2775 3584 3186 3129 
Q 3597 2675 3597 1894 
z
M 3022 2063 
Q 3016 2534 2758 2815 
Q 2500 3097 2075 3097 
Q 1594 3097 1305 2825 
Q 1016 2553 972 2059 
L 3022 2063 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_gp1-DejaVuSans-56" d="M 2834 3397 
L 2834 2853 
Q 2591 2978 2328 3040 
Q 2066 3103 1784 3103 
Q 1356 3103 1142 2972 
Q 928 2841 928 2578 
Q 928 2378 1081 2264 
Q 1234 2150 1697 2047 
L 1894 2003 
Q 2506 1872 2764 1633 
Q 3022 1394 3022 966 
Q 3022 478 2636 193 
Q 2250 -91 1575 -91 
Q 1294 -91 989 -36 
Q 684 19 347 128 
L 347 722 
Q 666 556 975 473 
Q 1284 391 1588 391 
Q 1994 391 2212 530 
Q 2431 669 2431 922 
Q 2431 1156 2273 1281 
Q 2116 1406 1581 1522 
L 1381 1569 
Q 847 1681 609 1914 
Q 372 2147 372 2553 
Q 372 3047 722 3315 
Q 1072 3584 1716 3584 
Q 2034 3584 2315 3537 
Q 2597 3491 2834 3397 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_gp1-DejaVuSans-51" d="M 3513 2113 
L 3513 0 
L 2938 0 
L 2938 2094 
Q 2938 2591 2744 2837 
Q 2550 3084 2163 3084 
Q 1697 3084 1428 2787 
Q 1159 2491 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1366 3272 1645 3428 
Q 1925 3584 2291 3584 
Q 2894 3584 3203 3211 
Q 3513 2838 3513 2113 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_gp1-DejaVuSans-57" d="M 1172 4494 
L 1172 3500 
L 2356 3500 
L 2356 3053 
L 1172 3053 
L 1172 1153 
Q 1172 725 1289 603 
Q 1406 481 1766 481 
L 2356 481 
L 2356 0 
L 1766 0 
Q 1100 0 847 248 
Q 594 497 594 1153 
L 594 3053 
L 172 3053 
L 172 3500 
L 594 3500 
L 594 4494 
L 1172 4494 
z
" transform="scale(0.015625)"/>
     </defs>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-29"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-3" transform="translate(57.515625 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-46" transform="translate(89.296875 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-55" transform="translate(144.28125 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-48" transform="translate(183.1875 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-56" transform="translate(244.71875 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-46" transform="translate(296.8125 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-48" transform="translate(351.796875 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-51" transform="translate(413.328125 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-57" transform="translate(476.703125 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-48" transform="translate(515.90625 0)"/>
    </g>
   </g>
   <g id="analisi1_lez39b_gp1-text_16">
    <!-- F crescente -->
    <g style="fill: currentColor" transform="translate(468.720938 208.285714) scale(0.11 -0.11)">
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-29"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-3" transform="translate(57.515625 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-46" transform="translate(89.296875 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-55" transform="translate(144.28125 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-48" transform="translate(183.1875 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-56" transform="translate(244.71875 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-46" transform="translate(296.8125 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-48" transform="translate(351.796875 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-51" transform="translate(413.328125 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-57" transform="translate(476.703125 0)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-48" transform="translate(515.90625 0)"/>
    </g>
   </g>
   <g id="analisi1_lez39b_gp1-text_17">
    <g style="fill: currentColor" transform="translate(278.64 309.428571) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez39b_gp1-DejaVuSans-Oblique-5b" d="M 3841 3500 
L 2234 1784 
L 3219 0 
L 2559 0 
L 1819 1388 
L 531 0 
L -166 0 
L 1556 1844 
L 641 3500 
L 1300 3500 
L 1972 2234 
L 3144 3500 
L 3841 3500 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez39b_gp1-DejaVuSans-20" d="M 678 2906 
L 4684 2906 
L 4684 2381 
L 678 2381 
L 678 2906 
z
M 678 1631 
L 4684 1631 
L 4684 1100 
L 678 1100 
L 678 1631 
z
" transform="scale(0.015625)"/>
     </defs>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-Oblique-5b" transform="translate(0 0.09375)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-20" transform="translate(78.662109 0.09375)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-14" transform="translate(181.933594 0.09375)"/>
    </g>
   </g>
   <g id="analisi1_lez39b_gp1-text_18">
    <g style="fill: currentColor" transform="translate(392.56 309.428571) scale(0.11 -0.11)">
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-Oblique-5b" transform="translate(0 0.78125)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-20" transform="translate(78.662109 0.78125)"/>
     <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-15" transform="translate(181.933594 0.78125)"/>
    </g>
   </g>
   <g id="analisi1_lez39b_gp1-line2d_34">
    <defs>
     <path id="analisi1_lez39b_gp1-m7670fc1552" d="M 0 2.75 
C 0.729309 2.75 1.428845 2.460243 1.944544 1.944544 
C 2.460243 1.428845 2.75 0.729309 2.75 0 
C 2.75 -0.729309 2.460243 -1.428845 1.944544 -1.944544 
C 1.428845 -2.460243 0.729309 -2.75 0 -2.75 
C -0.729309 -2.75 -1.428845 -2.460243 -1.944544 -1.944544 
C -2.460243 -1.428845 -2.75 -0.729309 -2.75 0 
C -2.75 0.729309 -2.460243 1.428845 -1.944544 1.944544 
C -1.428845 2.460243 -0.729309 2.75 0 2.75 
z
" style="stroke: #7c4dff"/>
    </defs>
    <g clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)">
     <use xlink:href="#analisi1_lez39b_gp1-m7670fc1552" x="272.64" y="315.428571" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez39b_gp1-line2d_35">
    <g clip-path="url(#analisi1_lez39b_gp1-pf0bbdda88b)">
     <use xlink:href="#analisi1_lez39b_gp1-m7670fc1552" x="386.56" y="315.428571" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez39b_gp1-legend_1">
    <g id="analisi1_lez39b_gp1-line2d_36">
     <path d="M 54.7 347.607422 
L 65.7 347.607422 
L 76.7 347.607422 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez39b_gp1-text_19">
     <g style="fill: currentColor" transform="translate(85.5 351.457422) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez39b_gp1-DejaVuSans-Oblique-5c" d="M 1588 -325 
Q 1188 -997 936 -1164 
Q 684 -1331 294 -1331 
L -159 -1331 
L -63 -850 
L 269 -850 
Q 509 -850 678 -719 
Q 847 -588 1056 -206 
L 1234 128 
L 459 3500 
L 1069 3500 
L 1650 819 
L 3256 3500 
L 3859 3500 
L 1588 -325 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez39b_gp1-DejaVuSans-c9c" d="M 678 2272 
L 4684 2272 
L 4684 1741 
L 678 1741 
L 678 2272 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez39b_gp1-DejaVuSans-e" d="M 2944 4013 
L 2944 2272 
L 4684 2272 
L 4684 1741 
L 2944 1741 
L 2944 0 
L 2419 0 
L 2419 1741 
L 678 1741 
L 678 2272 
L 2419 2272 
L 2419 4013 
L 2944 4013 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-Oblique-5c" transform="translate(0 0.746875)"/>
      <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-20" transform="translate(78.662109 0.746875)"/>
      <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-Oblique-5b" transform="translate(181.933594 0.746875)"/>
      <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-15" transform="translate(245.579427 42.046875) scale(0.7)"/>
      <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-c9c" transform="translate(312.332357 0.746875)"/>
      <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-16" transform="translate(415.603841 0.746875)"/>
      <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-Oblique-5b" transform="translate(479.226888 0.746875)"/>
      <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-e" transform="translate(557.888997 0.746875)"/>
      <use xlink:href="#analisi1_lez39b_gp1-DejaVuSans-15" transform="translate(661.160482 0.746875)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez39b_gp1-pf0bbdda88b">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>
        <p><strong>Passo 3 — monotonia ed estremi.</strong> Dunque $F$ è crescente su $(-\\infty, 1]$, decrescente su $[1,2]$ e di nuovo crescente su $[2, +\\infty)$: $x = 1$ è punto di <strong>massimo relativo</strong> e $x = 2$ punto di <strong>minimo relativo</strong> per $F$.</p>
        <p><strong>Passo 4 — valore in $x=1$.</strong> Il punto base annulla sempre la funzione integrale:</p>
        <p>$$F(1) = \\int_1^1 f(t)\\, dt = 0.$$</p>
        <p><strong>Passo 5 — valore in $x=3$.</strong> Una primitiva di $f$ è $\\frac{t^3}{3} - \\frac{3t^2}{2} + 2t$, quindi</p>
        <p>$$F(3) = \\left[ \\frac{t^3}{3} - \\frac{3t^2}{2} + 2t \\right]_1^3 = \\left( 9 - \\frac{27}{2} + 6 \\right) - \\left( \\frac13 - \\frac32 + 2 \\right) = \\frac32 - \\frac56 = \\frac23.$$</p>`
      },

      {
        id: "s27-scritto3",
        type: "esercizio",
        title: "Scritto 3 — Integrale definito con logaritmo",
        icon: "✎",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare l'integrale definito</p><p>$$\\int_1^2 \\left( x^3 + \\frac{1}{x} \\right) dx.$$</p>`,
        solution: `<p><strong>Passo 1 — verifica delle ipotesi.</strong> La funzione integranda $f(x) = x^3 + \\frac{1}{x}$ è continua su $[1,2]$, intervallo che non contiene $0$: sono quindi soddisfatte le ipotesi del Secondo Teorema Fondamentale.</p>
        <p><strong>Passo 2 — ricerca di una primitiva.</strong> Per linearità e dalla tavola delle primitive, con $\\alpha = 3 \\neq -1$ e con $\\int \\frac{1}{x}dx = \\log|x| + c$ (qui $x \\gt 0$, dunque $\\log|x| = \\log x$), una primitiva è</p>
        <p>$$F(x) = \\frac{x^4}{4} + \\log x.$$</p>
        <p><strong>Passo 3 — verifica.</strong></p>
        <p>$$F'(x) = \\frac{4x^3}{4} + \\frac{1}{x} = x^3 + \\frac{1}{x} = f(x). \\ \\checkmark$$</p>
        <p><strong>Passo 4 — formula fondamentale.</strong></p>
        <p>$$\\int_1^2 \\left( x^3 + \\frac{1}{x} \\right) dx = \\left[ \\frac{x^4}{4} + \\log x \\right]_1^2 = \\left( \\frac{16}{4} + \\log 2 \\right) - \\left( \\frac{1}{4} + \\log 1 \\right)$$</p>
        <p>$$= 4 - \\frac{1}{4} + \\log 2 = \\frac{15}{4} + \\log 2.$$</p>`
      },

      {
        id: "s28-scritto4",
        type: "esercizio",
        title: "Scritto 4 — Valore medio del seno su $[0,\\pi]$",
        icon: "✎",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcola il valore medio integrale di $f(x) = \\sin x$ su $[0,\\pi]$ e determina tutti i punti $c \\in [0,\\pi]$ tali che $f(c) = V_m(f)$, commentando il risultato alla luce dell'unicità (o non unicità) del punto $c$.</p>`,
        solution: `<p><strong>Passo 1 — ipotesi.</strong> La funzione $f(x) = \\sin x$ è continua su $[0,\\pi]$, quindi è integrabile e vale il teorema della media integrale.</p>
        <p><strong>Passo 2 — integrale.</strong></p>
        <p>$$\\int_0^{\\pi} \\sin x\\, dx = \\bigl[-\\cos x\\bigr]_0^{\\pi} = -\\cos\\pi + \\cos 0 = 1 + 1 = 2.$$</p>
        <p><strong>Passo 3 — valore medio.</strong> Essendo $b - a = \\pi - 0 = \\pi$,</p>
        <p>$$V_m(f) = \\frac{1}{\\pi}\\int_0^{\\pi} \\sin x\\, dx = \\frac{2}{\\pi} \\approx 0.637.$$</p>
        <p><strong>Passo 4 — verifica della stima.</strong> Su $[0,\\pi]$ si ha $m = \\min f = f(0) = f(\\pi) = 0$ e $M = \\max f = f\\left(\\frac{\\pi}{2}\\right) = 1$; in effetti $0 \\le \\frac{2}{\\pi} \\le 1$, perché $\\pi \\gt 2$.</p>
        <p><strong>Passo 5 — ricerca dei punti $c$.</strong> Si risolve $\\sin c = \\frac{2}{\\pi}$ con $c \\in [0,\\pi]$. Poiché $0 \\lt \\frac{2}{\\pi} \\lt 1$, le soluzioni nell'intervallo sono <strong>due</strong>:</p>
        <p>$$c_1 = \\arcsin\\!\\left(\\frac{2}{\\pi}\\right) \\approx 0.690, \\qquad c_2 = \\pi - \\arcsin\\!\\left(\\frac{2}{\\pi}\\right) \\approx 2.451,$$</p>
        <p>entrambe appartenenti a $[0,\\pi]$.</p>
        <p><strong>Commento.</strong> L'esempio conferma che il punto $c$ del teorema della media integrale <strong>non è in generale unico</strong>: il teorema garantisce soltanto che ne esiste almeno uno. Geometricamente, il rettangolo di base $[0,\\pi]$ e altezza $\\frac{2}{\\pi}$ ha area $\\pi \\cdot \\frac{2}{\\pi} = 2$, uguale all'area sottesa al grafico di $\\sin x$ su $[0,\\pi]$.</p>`
      }
    ],

    oral_cards: [
      {
        type: "domanda",
        front: "Enuncia il criterio di integrabilità di Riemann per una funzione limitata.",
        back: "Sia $f \\colon [a,b] \\to \\mathbb{R}$ limitata. Sono equivalenti: (1) $f$ è integrabile secondo Riemann; (2) esiste una successione di partizioni $\\{D_n\\}$ con $\\lim_{n \\to +\\infty}\\bigl(S(D_n) - s(D_n)\\bigr) = 0$; (3) per ogni $\\varepsilon \\gt 0$ esiste una partizione $D$ con $S(D) - s(D) \\lt \\varepsilon$. In pratica si usa la partizione equispaziata, i cui punti sono $x_i = a + i\\frac{b-a}{n}$."
      },
      {
        type: "dimostrazione",
        front: "Dimostra che una funzione di classe $C^1([a,b])$ è integrabile secondo Riemann.",
        back: "Si usa la partizione equispaziata $D_n$. Su ogni intervallino, per Weierstrass esistono i punti di max e min $x_i^{(M)}, x_i^{(m)}$. Se $M_i = m_i$ la stima è banale (caso da trattare a parte, perché Lagrange non si applica a un punto). Se $M_i \\gt m_i$, per Lagrange $M_i - m_i = |f'(c_i)|\\,|x_i^{(M)} - x_i^{(m)}| \\le L\\frac{b-a}{n}$, con $L = \\max_{[a,b]}|f'|$ finito perché $|f'|$ è continua su un compatto. Allora $S(D_n) - s(D_n) = \\frac{b-a}{n}\\sum_i (M_i - m_i) \\le L\\frac{(b-a)^2}{n}$. Per confronto, essendo la differenza $\\ge 0$, il limite è $0$: $f$ è integrabile."
      },
      {
        type: "tranello",
        front: "Nella dimostrazione dell'integrabilità delle funzioni $C^1$, perché bisogna distinguere il caso $M_i = m_i$?",
        back: "Perché se massimo e minimo coincidono, i punti $x_i^{(M)}$ e $x_i^{(m)}$ possono essere scelti uguali: il teorema di Lagrange non è applicabile a un «intervallo» ridotto a un solo punto. In quel caso però la stima è immediata, perché $M_i - m_i = 0 \\le L\\frac{b-a}{n}$."
      },
      {
        type: "definizione",
        front: "Definisci il valore medio integrale di $f$ su $[a,b]$ e scrivine la stima fondamentale.",
        back: "Se $f$ è integrabile secondo Riemann su $[a,b]$ con $a \\lt b$, si pone $V_m(f) = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$. Posti $m = \\inf_{[a,b]} f$ e $M = \\sup_{[a,b]} f$, vale $m(b-a) \\le \\int_a^b f \\le M(b-a)$ e quindi $m \\le V_m(f) \\le M$. La dimostrazione usa la monotonia dell'integrale applicata a $m \\le f(x) \\le M$ e poi la divisione per $b - a \\gt 0$."
      },
      {
        type: "dimostrazione",
        front: "Enuncia e dimostra il teorema della media integrale.",
        back: "Sia $f \\colon [a,b] \\to \\mathbb{R}$ continua, con $a \\lt b$. Allora esiste $c \\in [a,b]$ con $\\int_a^b f(x)\\,dx = f(c)(b-a)$. Dimostrazione: per Weierstrass $f$ ha minimo $m$ e massimo $M$; per la stima del valore medio $m \\le \\lambda \\le M$ dove $\\lambda = \\frac{1}{b-a}\\int_a^b f$; per il teorema dei valori intermedi $f$ assume tutti i valori tra $m$ e $M$, quindi assume anche $\\lambda$ in qualche $c \\in [a,b]$."
      },
      {
        type: "tranello",
        front: "Il teorema della media integrale vale se $f$ è solo integrabile (non continua)?",
        back: "No. Controesempio: $f(x) = 0$ su $[0,1)$ e $f(x) = 1$ su $[1,2]$ è integrabile su $[0,2]$ (continua a tratti e limitata), con $\\int_0^2 f = 1$ e $V_m(f) = \\frac12$. Ma $f$ assume solo i valori $0$ e $1$: non esiste $c$ con $f(c) = \\frac12$. La stima $m \\le V_m(f) \\le M$ resta vera; è la continuità, tramite i valori intermedi, a garantire che il valore medio venga effettivamente assunto. Inoltre il punto $c$, quando esiste, non è in generale unico."
      },
      {
        type: "dimostrazione",
        front: "Dimostra che la funzione integrale $F_c(x) = \\int_c^x f(t)\\,dt$ è continua se $f$ è integrabile.",
        back: "Per additività e inversione degli estremi, $F_c(x) - F_c(x_0) = \\int_{x_0}^x f(t)\\,dt$. Poiché $f$ è integrabile è limitata: posto $M = \\sup_{[a,b]}|f|$, per la disuguaglianza triangolare $0 \\le |F_c(x) - F_c(x_0)| \\le M|x - x_0|$. Il membro destro tende a $0$ per $x \\to x_0$, quindi per il teorema del confronto $\\lim_{x \\to x_0}|F_c(x) - F_c(x_0)| = 0$, cioè $F_c$ è continua in $x_0$. Di fatto $F_c$ è lipschitziana di costante $M$: l'integrazione è un'operazione regolarizzante."
      },
      {
        type: "formula",
        front: "Enuncia il Primo Teorema Fondamentale del Calcolo Integrale, precisando le ipotesi minime.",
        back: "Sia $f \\colon [a,b] \\to \\mathbb{R}$ integrabile secondo Riemann, $c \\in [a,b]$, $F_c(x) = \\int_c^x f(t)\\,dt$. Se $f$ è continua <strong>nel solo punto</strong> $x_0 \\in (a,b)$, allora $F_c$ è derivabile in $x_0$ e $F_c'(x_0) = f(x_0)$. Negli estremi, se $f$ è continua dall'interno, valgono le derivate laterali $F_{c,+}'(a) = f(a)$ e $F_{c,-}'(b) = f(b)$. Se $f$ è continua su tutto $[a,b]$, $F_c$ è una primitiva di $f$."
      },
      {
        type: "tranello",
        front: "Perché nella dimostrazione del Primo Teorema Fondamentale non si usa il Teorema della Media Integrale?",
        back: "Perché scrivere $\\frac{1}{x-x_0}\\int_{x_0}^x f(t)\\,dt = f(c_x)$ richiederebbe la continuità di $f$ su tutto l'intervallo di estremi $x_0$ e $x$ (serve il teorema dei valori intermedi), mentre l'ipotesi è molto più debole: $f$ è continua solo in $x_0$ e altrove soltanto integrabile. Il punto $c_x$ potrebbe non esistere. La stima diretta su $|f(t) - f(x_0)|$ evita il problema."
      },
      {
        type: "dimostrazione",
        front: "Dimostra che due primitive della stessa funzione su un intervallo differiscono per una costante. L'ipotesi «intervallo» è necessaria?",
        back: "Se $F' = G' = f$ su $I$, posto $H = F - G$ si ha $H' = 0$ su $I$; per il corollario del Teorema di Lagrange una funzione a derivata nulla su un intervallo è costante, quindi $F = G + c$. L'ipotesi è essenziale: su $D = (-\\infty,0)\\cup(0,+\\infty)$ con $f \\equiv 0$, le funzioni $G \\equiv 0$ e $F$ uguale a $0$ per $x \\lt 0$ e a $1$ per $x \\gt 0$ sono entrambe primitive, ma la loro differenza non è costante."
      },
      {
        type: "formula",
        front: "Enuncia e dimostra il Secondo Teorema Fondamentale del Calcolo Integrale.",
        back: "Se $f \\colon [a,b] \\to \\mathbb{R}$ è continua e $F$ è una primitiva qualsiasi di $f$, allora $\\int_a^b f(x)\\,dx = F(b) - F(a) = [F(x)]_a^b$. Dimostrazione: $F_a(x) = \\int_a^x f$ è primitiva di $f$ per il Primo Teorema; essendo $[a,b]$ un intervallo, $F = F_a + k$; allora $F(b) - F(a) = F_a(b) - F_a(a) = \\int_a^b f - 0$."
      },
      {
        type: "tranello",
        front: "Qual è la differenza tra integrale definito e integrale indefinito?",
        back: "L'integrale definito $\\int_a^b f(x)\\,dx$ è un <strong>numero reale</strong> (l'area orientata sottesa alla curva). L'integrale indefinito $\\int f(x)\\,dx$ è un <strong>insieme di funzioni</strong>: tutte le primitive di $f$ su un intervallo. Poiché differiscono per una costante, si scrive $\\int f(x)\\,dx = F(x) + c$, $c \\in \\mathbb{R}$."
      },
      {
        type: "formula",
        front: "Scrivi le primitive fondamentali della potenza, di $1/x$, di $\\frac{1}{\\cos^2 x}$ e di $\\frac{1}{\\sqrt{1-x^2}}$, con i rispettivi domini di validità.",
        back: "$\\int x^\\alpha dx = \\frac{x^{\\alpha+1}}{\\alpha+1} + c$ per $\\alpha \\neq -1$; $\\int \\frac{1}{x}dx = \\log|x| + c$ su ogni intervallo contenuto in $\\{x \\neq 0\\}$; $\\int \\frac{1}{\\cos^2 x}dx = \\tan x + c$ su ogni intervallo che non contiene zeri di $\\cos x$; $\\int \\frac{1}{\\sqrt{1-x^2}}dx = \\arcsin x + c$ per $-1 \\lt x \\lt 1$."
      },
      {
        type: "domanda",
        front: "Qual è la differenza metodologica tra derivare e integrare, secondo quanto sottolineato dal docente?",
        back: "La derivazione è un'operazione del tutto meccanica ed esecutiva: esistono regole rigide per derivare qualunque funzione elementare o combinazione algebrica/composta. L'integrazione <strong>non</strong> è puramente meccanica: non esiste un algoritmo universale. Occorre conoscere a memoria le primitive elementari e padroneggiare le tecniche (per parti, per sostituzione, fratti semplici)."
      }
    ]
};

