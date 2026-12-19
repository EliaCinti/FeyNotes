const LESSON = {
    id: "L37", date: "Lezione 40 — 9 Dic 2026",
    title: "Metodi di integrazione: per sostituzione e per parti",
    abstract: "I due principali metodi analitici per il calcolo delle primitive e degli integrali definiti: integrazione per sostituzione (controparte della regola della catena) e integrazione per parti (controparte della regola di Leibniz). Si conclude con le simmetrie — funzioni pari e dispari — applicate agli integrali su intervalli simmetrici rispetto all'origine.",

    sections: [
      {
        id: "s40-primitive",
        type: "section",
        title: "Calcolo degli integrali definiti e primitive",
        icon: "∫",
        content: `<p>Ricordiamo il legame fondamentale tra il calcolo differenziale e il calcolo integrale. Sia $h \\colon [a, b] \\to \\R$ una funzione continua: per il teorema fondamentale del calcolo integrale, la funzione integrale definisce una primitiva di $h$.</p>`,
        subsections: [
          {
            subtitle: "Primitiva e integrale indefinito (definizione)",
            content: `<p>Sia $h \\colon I \\to \\R$ definita su un intervallo $I$. Si dice che una funzione derivabile $F \\colon I \\to \\R$ è una <strong>primitiva</strong> di $h$ su $I$ se</p>
<p>$$F'(x) = h(x) \\quad \\forall x \\in I.$$</p>
<p>L'<strong>integrale indefinito</strong> di $h$ rappresenta la totalità delle sue primitive e si indica con</p>
<p>$$\\int h(x)\\,dx = F(x) + c, \\quad c \\in \\R.$$</p>`
          },
          {
            subtitle: "Formula fondamentale del calcolo integrale (teorema)",
            content: `<p>Sia $h \\colon [a, b] \\to \\R$ continua e sia $F \\colon [a, b] \\to \\R$ una <strong>qualunque</strong> primitiva di $h$ su $[a, b]$. Allora</p>
<p>$$\\int_a^b h(x)\\,dx = F(b) - F(a) = \\left[ F(x) \\right]_a^b.$$</p>
<p>Nel calcolo pratico di un integrale definito si possono seguire due modalità equivalenti di scrittura, illustrate nell'esercizio svolto qui sotto.</p>`
          }
        ],
        formulas: [
          { label: "Definizione di primitiva", latex: "F'(x) = h(x) \\quad \\forall x \\in I" },
          { label: "Integrale indefinito", latex: "\\int h(x)\\,dx = F(x) + c" },
          { label: "Formula fondamentale", latex: "\\int_a^b h(x)\\,dx = F(b) - F(a) = \\left[ F(x) \\right]_a^b" }
        ]
      },
      {
        id: "s40-es-modalita",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Confronto tra le modalità di scrittura per un integrale definito",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale definito</p>
<p>$$\\int_1^2 \\cos(2x)\\,dx.$$</p>`,
        steps: [
          `<strong>Modo 1 (calcolo diretto con barra di valutazione).</strong> Cerchiamo direttamente una primitiva di $\\cos(2x)$: poiché $\\frac{d}{dx}\\left(\\frac{\\sin(2x)}{2}\\right) = \\cos(2x)$, possiamo scrivere
<p>$$\\begin{aligned} \\int_1^2 \\cos(2x)\\,dx &= \\left[ \\frac{\\sin(2x)}{2} + c \\right]_1^2 \\\\ &= \\left. \\frac{\\sin(2x)}{2} \\right|_{x=2} - \\left. \\frac{\\sin(2x)}{2} \\right|_{x=1} \\\\ &= \\frac{\\sin(4)}{2} - \\frac{\\sin(2)}{2}. \\end{aligned}$$</p>
Si nota che la costante additiva $c$ <strong>si elide sempre</strong> nella differenza.`,
          `<strong>Modo 2, passo 1 (calcolo separato dell'indefinito).</strong> Determiniamo prima l'integrale indefinito
<p>$$\\int \\cos(2x)\\,dx = \\frac{\\sin(2x)}{2} + c$$</p>
e scegliamo la primitiva con $c = 0$, cioè $F(x) = \\frac{\\sin(2x)}{2}$.`,
          `<strong>Modo 2, passo 2 (valutazione agli estremi).</strong> Applichiamo la formula fondamentale valutando $F$ negli estremi:
<p>$$\\int_1^2 \\cos(2x)\\,dx = F(2) - F(1) = \\frac{\\sin(4)}{2} - \\frac{\\sin(2)}{2}.$$</p>`
        ]
      },
      {
        id: "s40-sostituzione",
        type: "section",
        title: "Integrazione per sostituzione",
        icon: "🔁",
        content: `<p>Il metodo di integrazione per sostituzione è la <strong>controparte integrale della regola di derivazione delle funzioni composte</strong> (regola della catena).</p>`,
        subsections: [
          {
            subtitle: "Teorema (integrazione per sostituzione)",
            content: `<p>Siano $I \\subseteq \\R$ un intervallo e $g \\colon I \\to \\R$ una funzione di classe $C^1(I)$. Sia $J = \\mathrm{Im}(g) = g(I)$ e sia $h \\colon J \\to \\R$ una funzione continua, dotata di una primitiva $F \\in C^1(J)$, ovvero tale che $F'(s) = h(s)$ per ogni $s \\in J$. Allora:</p>
<p><strong>1.</strong> Per l'integrale indefinito vale</p>
<p>$$\\int h(g(x)) g'(x)\\,dx = F(g(x)) + c = \\left. \\int h(s)\\,ds \\right|_{s = g(x)}.$$</p>
<p><strong>2.</strong> Per l'integrale definito, presi comunque $\\alpha, \\beta \\in I$, vale</p>
<p>$$\\int_\\alpha^\\beta h(g(x)) g'(x)\\,dx = \\int_{g(\\alpha)}^{g(\\beta)} h(s)\\,ds = F(g(\\beta)) - F(g(\\alpha)).$$</p>`
          },
          {
            subtitle: "Dimostrazione",
            content: `<p>Consideriamo la funzione composta $(F \\circ g)(x) = F(g(x))$. Poiché $g$ è derivabile su $I$ ed $F$ è derivabile su $J$, la funzione composta è derivabile e la sua derivata vale</p>
<p>$$(F \\circ g)'(x) = F'(g(x)) \\cdot g'(x) = h(g(x)) g'(x).$$</p>
<p>Dunque, per definizione di primitiva,</p>
<p>$$\\int h(g(x)) g'(x)\\,dx = F(g(x)) + c.$$</p>
<p>Ponendo formalmente la variabile ausiliaria $s = g(x)$, si ha che $F(s)$ è una primitiva di $h(s)$, cioè $F(s) = \\int h(s)\\,ds$, per cui</p>
<p>$$\\int h(g(x)) g'(x)\\,dx = \\left. F(s) \\right|_{s = g(x)} + c = \\left. \\int h(s)\\,ds \\right|_{s = g(x)}.$$</p>
<p>Per l'integrale definito tra $\\alpha$ e $\\beta$, applicando il teorema fondamentale,</p>
<p>$$\\int_\\alpha^\\beta h(g(x)) g'(x)\\,dx = \\left[ F(g(x)) \\right]_\\alpha^\\beta = F(g(\\beta)) - F(g(\\alpha)).$$</p>
<p>D'altra parte, applicando il teorema fondamentale alla funzione $h(s)$ tra gli estremi $g(\\alpha)$ e $g(\\beta)$,</p>
<p>$$\\int_{g(\\alpha)}^{g(\\beta)} h(s)\\,ds = F(g(\\beta)) - F(g(\\alpha)).$$</p>
<p>Uguagliando le due espressioni si ottiene l'asserto</p>
<p>$$\\int_\\alpha^\\beta h(g(x)) g'(x)\\,dx = \\int_{g(\\alpha)}^{g(\\beta)} h(s)\\,ds. \\qquad \\blacksquare$$</p>`
          },
          {
            subtitle: "Osservazione — regola pratica del differenziale",
            content: `<p>Operativamente, quando si effettua la sostituzione $s = g(x)$, si calcola formalmente il differenziale</p>
<p>$$ds = g'(x)\\,dx \\Rightarrow dx = \\frac{ds}{g'(x)} \\quad (\\text{purché } g'(x) \\neq 0).$$</p>
<p>Se l'integrale è definito tra $\\alpha$ e $\\beta$, occorre cambiare <strong>coerentemente</strong> gli estremi di integrazione:</p>
<p>$$x = \\alpha \\Rightarrow s = g(\\alpha), \\qquad x = \\beta \\Rightarrow s = g(\\beta).$$</p>
<p>Questo evita di dover ritornare alla variabile originale al termine del calcolo.</p>`
          }
        ],
        formulas: [
          { label: "Sostituzione (indefinito)", latex: "\\int h(g(x)) g'(x)\\,dx = F(g(x)) + c" },
          { label: "Sostituzione (definito)", latex: "\\int_\\alpha^\\beta h(g(x)) g'(x)\\,dx = \\int_{g(\\alpha)}^{g(\\beta)} h(s)\\,ds" },
          { label: "Differenziale", latex: "ds = g'(x)\\,dx" }
        ]
      },
      {
        id: "s40-es-sin2x",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale definito con cambio di variabile",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale definito</p>
<p>$$\\int_1^2 \\sin(2x)\\,dx.$$</p>`,
        steps: [
          `Poniamo il cambio di variabile $s = 2x = g(x)$. Differenziando otteniamo
<p>$$ds = 2\\,dx \\Rightarrow dx = \\frac{ds}{2}.$$</p>`,
          `Determiniamo i nuovi estremi di integrazione:
<p>$$x = 1 \\Rightarrow s = 2 \\cdot 1 = 2, \\qquad x = 2 \\Rightarrow s = 2 \\cdot 2 = 4.$$</p>`,
          `Sostituiamo nell'integrale:
<p>$$\\begin{aligned} \\int_1^2 \\sin(2x)\\,dx &= \\int_2^4 \\sin(s)\\,\\frac{ds}{2} = \\frac{1}{2} \\int_2^4 \\sin(s)\\,ds \\\\ &= \\frac{1}{2} \\left[ -\\cos(s) \\right]_{s=2}^{s=4} \\\\ &= -\\frac{1}{2}\\cos(4) - \\left( -\\frac{1}{2}\\cos(2) \\right) \\\\ &= -\\frac{1}{2}\\cos(4) + \\frac{1}{2}\\cos(2). \\end{aligned}$$</p>`
        ]
      },
      {
        id: "s40-es-lineare",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale indefinito fratto con sostituzione lineare",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int \\frac{1}{2x+3}\\,dx.$$</p>`,
        steps: [
          `Poniamo la sostituzione $s = 2x+3$. Differenziando:
<p>$$ds = 2\\,dx \\Rightarrow dx = \\frac{ds}{2}.$$</p>`,
          `Sostituendo nell'integrale:
<p>$$\\int \\frac{1}{2x+3}\\,dx = \\int \\frac{1}{s}\\,\\frac{ds}{2} = \\frac{1}{2} \\log|s| + c.$$</p>`,
          `Risostituendo $s = 2x+3$:
<p>$$\\int \\frac{1}{2x+3}\\,dx = \\frac{1}{2} \\log|2x+3| + c.$$</p>`,
          `<strong>Da notare (precisazione sul dominio).</strong> L'integranda non è definita in $x = -3/2$: il dominio è disconnesso. La formula vale <em>separatamente</em> su $\\left(-\\infty, -\\frac{3}{2}\\right)$ e su $\\left(-\\frac{3}{2}, +\\infty\\right)$, con costanti additive eventualmente <strong>diverse</strong> sui due intervalli; una sola costante non descrive tutte le primitive sull'intero dominio.`
        ]
      },
      {
        id: "s40-es-arctan",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale con esponenziale e arcotangente",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito e l'integrale definito</p>
<p>$$\\int \\frac{e^x}{1 + e^{2x}}\\,dx, \\qquad \\int_1^2 \\frac{e^x}{1 + e^{2x}}\\,dx.$$</p>`,
        steps: [
          `Riconosciamo al denominatore $(e^x)^2$:
<p>$$\\int \\frac{e^x}{1 + (e^x)^2}\\,dx.$$</p>
Poniamo $s = e^x$, per cui $ds = e^x\\,dx$.`,
          `L'integrale indefinito diventa
<p>$$\\int \\frac{ds}{1 + s^2} = \\arctan(s) + c.$$</p>`,
          `Risostituendo $s = e^x$:
<p>$$\\int \\frac{e^x}{1 + e^{2x}}\\,dx = \\arctan(e^x) + c.$$</p>`,
          `Per l'integrale definito valutiamo la primitiva tra $1$ e $2$:
<p>$$\\int_1^2 \\frac{e^x}{1 + e^{2x}}\\,dx = \\left[ \\arctan(e^x) \\right]_1^2 = \\arctan(e^2) - \\arctan(e).$$</p>`
        ]
      },
      {
        id: "s40-es-tan",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale della tangente",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int \\tan(x)\\,dx.$$</p>`,
        steps: [
          `Riscriviamo la tangente tramite seno e coseno:
<p>$$\\int \\tan(x)\\,dx = \\int \\frac{\\sin(x)}{\\cos(x)}\\,dx.$$</p>`,
          `Poniamo il cambio di variabile $s = \\cos(x)$. Differenziando:
<p>$$ds = -\\sin(x)\\,dx \\Rightarrow \\sin(x)\\,dx = -ds.$$</p>`,
          `Sostituendo:
<p>$$\\int \\frac{1}{s}\\,(-ds) = -\\int \\frac{1}{s}\\,ds = -\\log|s| + c.$$</p>`,
          `Tornando alla variabile $x$:
<p>$$\\int \\tan(x)\\,dx = -\\log|\\cos(x)| + c,$$</p>
valida <strong>su ogni intervallo in cui $\\cos(x) \\neq 0$</strong>.`
        ]
      },
      {
        id: "s40-es-arcsin",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale con radice e arcoseno",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int \\frac{x}{\\sqrt{1 - x^4}}\\,dx.$$</p>`,
        steps: [
          `<strong>Dominio.</strong> Occorre $1 - x^4 \\gt 0$, dunque $-1 \\lt x \\lt 1$. Su questo intervallo $s = x^2 \\in [0, 1)$ e la primitiva che otterremo è ben definita.`,
          `Notiamo che $x^4 = (x^2)^2$ e a numeratore abbiamo $x$, proporzionale alla derivata di $x^2$. Poniamo $s = x^2$; differenziando:
<p>$$ds = 2x\\,dx \\Rightarrow x\\,dx = \\frac{ds}{2}.$$</p>`,
          `Sostituiamo nell'integrale:
<p>$$\\int \\frac{x}{\\sqrt{1 - (x^2)^2}}\\,dx = \\frac{1}{2} \\int \\frac{ds}{\\sqrt{1 - s^2}} = \\frac{1}{2} \\arcsin(s) + c.$$</p>`,
          `Tornando alla variabile $x$ (su $(-1, 1)$):
<p>$$\\int \\frac{x}{\\sqrt{1 - x^4}}\\,dx = \\frac{\\arcsin(x^2)}{2} + c.$$</p>`
        ]
      },
      {
        id: "s40-es-radice",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale con radice a denominatore",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int \\frac{1}{\\sqrt{x} + 1}\\,dx.$$</p>`,
        steps: [
          `Poniamo la sostituzione $s = \\sqrt{x}$ con $s \\gt 0$, cioè $x \\gt 0$. Differenziando rispetto a $x$:
<p>$$ds = \\frac{1}{2\\sqrt{x}}\\,dx \\iff dx = 2\\sqrt{x}\\,ds = 2s\\,ds.$$</p>
Equivalentemente, invertendo la relazione: $x = s^2 \\Rightarrow dx = 2s\\,ds$.`,
          `Sostituendo nell'integrale:
<p>$$\\int \\frac{1}{s + 1} \\cdot 2s\\,ds = 2 \\int \\frac{s}{s + 1}\\,ds.$$</p>`,
          `Riscriviamo il numeratore sommando e sottraendo $1$:
<p>$$\\begin{aligned} 2 \\int \\frac{s + 1 - 1}{s + 1}\\,ds &= 2 \\int \\left( \\frac{s + 1}{s + 1} - \\frac{1}{s + 1} \\right)\\,ds \\\\ &= 2 \\int 1\\,ds - 2 \\int \\frac{1}{s + 1}\\,ds \\\\ &= 2s - 2\\log|s + 1| + c. \\end{aligned}$$</p>`,
          `Risostituendo $s = \\sqrt{x}$; poiché $\\sqrt{x} + 1 \\gt 0$, il valore assoluto può essere rimosso:
<p>$$\\int \\frac{1}{\\sqrt{x} + 1}\\,dx = 2\\sqrt{x} - 2\\log(\\sqrt{x} + 1) + c.$$</p>`
        ]
      },
      {
        id: "s40-simmetrie",
        type: "section",
        title: "Integrazione su intervalli simmetrici: funzioni pari e dispari",
        icon: "⚖️",
        content: `<p>Una rilevante applicazione del metodo di sostituzione riguarda il calcolo di integrali definiti su intervalli simmetrici rispetto all'origine, del tipo $[-a, a]$ con $a \\gt 0$.</p>`,
        subsections: [
          {
            subtitle: "Proposizione — integrali di funzioni pari",
            content: `<p>Sia $h \\colon [-a, a] \\to \\R$ continua e <strong>pari</strong>, cioè tale che $h(-x) = h(x)$ per ogni $x \\in [-a, a]$. Allora</p>
<p>$$\\int_{-a}^a h(x)\\,dx = 2 \\int_0^a h(x)\\,dx.$$</p>
<p><strong>Dimostrazione.</strong> Spezziamo l'integrale sfruttando l'additività rispetto al dominio:</p>
<p>$$\\int_{-a}^a h(x)\\,dx = \\int_{-a}^0 h(x)\\,dx + \\int_0^a h(x)\\,dx.$$</p>
<p>Nel primo integrale applichiamo il cambio di variabile $s = -x$, cioè $x = -s$ e $dx = -ds$, con estremi</p>
<p>$$x = -a \\Rightarrow s = a, \\qquad x = 0 \\Rightarrow s = 0.$$</p>
<p>Pertanto</p>
<p>$$\\int_{-a}^0 h(x)\\,dx = \\int_a^0 h(-s)(-ds) = -\\int_a^0 h(-s)\\,ds = \\int_0^a h(-s)\\,ds.$$</p>
<p>Poiché $h$ è pari, $h(-s) = h(s)$, dunque $\\int_{-a}^0 h(x)\\,dx = \\int_0^a h(s)\\,ds$. Sostituendo nell'integrale complessivo:</p>
<p>$$\\int_{-a}^a h(x)\\,dx = \\int_0^a h(s)\\,ds + \\int_0^a h(x)\\,dx = 2 \\int_0^a h(x)\\,dx. \\qquad \\blacksquare$$</p>`
          },
          {
            subtitle: "Proposizione — integrali di funzioni dispari",
            content: `<p>Sia $h \\colon [-a, a] \\to \\R$ continua e <strong>dispari</strong>, cioè tale che $h(-x) = -h(x)$ per ogni $x \\in [-a, a]$. Allora</p>
<p>$$\\int_{-a}^a h(x)\\,dx = 0.$$</p>
<p><strong>Dimostrazione.</strong> Spezziamo nuovamente l'integrale:</p>
<p>$$\\int_{-a}^a h(x)\\,dx = \\int_{-a}^0 h(x)\\,dx + \\int_0^a h(x)\\,dx.$$</p>
<p>Nel primo integrale poniamo $s = -x$, da cui $dx = -ds$, con $x = -a \\Rightarrow s = a$ e $x = 0 \\Rightarrow s = 0$. Otteniamo</p>
<p>$$\\int_{-a}^0 h(x)\\,dx = \\int_a^0 h(-s)(-ds) = \\int_0^a h(-s)\\,ds.$$</p>
<p>Poiché $h$ è dispari, $h(-s) = -h(s)$, da cui</p>
<p>$$\\int_{-a}^0 h(x)\\,dx = \\int_0^a (-h(s))\\,ds = -\\int_0^a h(s)\\,ds.$$</p>
<p>Sommando i due contributi:</p>
<p>$$\\int_{-a}^a h(x)\\,dx = -\\int_0^a h(s)\\,ds + \\int_0^a h(x)\\,dx = 0. \\qquad \\blacksquare$$</p>`
          }
        ],
        extra_content: `<p>Nel caso pari, i contributi sui due semintervalli sono <strong>concordi</strong> e si sommano, come mostra il grafico di $h(x) = x^2$ su $[-2, 2]$.</p>
<figure class="figura" data-id="analisi1_lez40a_g1"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez40a_g1-figure_1">
  <g id="analisi1_lez40a_g1-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez40a_g1-axes_1">
   <g id="analisi1_lez40a_g1-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez40a_g1-FillBetweenPolyCollection_1">
    <defs>
     <path id="analisi1_lez40a_g1-m8dab104341" d="M 44.8 -71.0022 
L 44.8 -351.99409 
L 46.231156 -349.177147 
L 47.662312 -346.374395 
L 49.093467 -343.585833 
L 50.524623 -340.811463 
L 51.955779 -338.051284 
L 53.386935 -335.305297 
L 54.81809 -332.5735 
L 56.249246 -329.855894 
L 57.680402 -327.15248 
L 59.111558 -324.463257 
L 60.542714 -321.788225 
L 61.973869 -319.127384 
L 63.405025 -316.480734 
L 64.836181 -313.848276 
L 66.267337 -311.230008 
L 67.698492 -308.625932 
L 69.129648 -306.036047 
L 70.560804 -303.460353 
L 71.99196 -300.89885 
L 73.423116 -298.351539 
L 74.854271 -295.818418 
L 76.285427 -293.299489 
L 77.716583 -290.794751 
L 79.147739 -288.304204 
L 80.578894 -285.827848 
L 82.01005 -283.365683 
L 83.441206 -280.917709 
L 84.872362 -278.483927 
L 86.303518 -276.064336 
L 87.734673 -273.658935 
L 89.165829 -271.267726 
L 90.596985 -268.890709 
L 92.028141 -266.527882 
L 93.459296 -264.179246 
L 94.890452 -261.844802 
L 96.321608 -259.524549 
L 97.752764 -257.218487 
L 99.18392 -254.926616 
L 100.615075 -252.648936 
L 102.046231 -250.385447 
L 103.477387 -248.13615 
L 104.908543 -245.901044 
L 106.339698 -243.680128 
L 107.770854 -241.473404 
L 109.20201 -239.280871 
L 110.633166 -237.10253 
L 112.064322 -234.938379 
L 113.495477 -232.78842 
L 114.926633 -230.652652 
L 116.357789 -228.531074 
L 117.788945 -226.423688 
L 119.220101 -224.330494 
L 120.651256 -222.25149 
L 122.082412 -220.186677 
L 123.513568 -218.136056 
L 124.944724 -216.099626 
L 126.375879 -214.077387 
L 127.807035 -212.069339 
L 129.238191 -210.075482 
L 130.669347 -208.095817 
L 132.100503 -206.130342 
L 133.531658 -204.179059 
L 134.962814 -202.241967 
L 136.39397 -200.319066 
L 137.825126 -198.410356 
L 139.256281 -196.515837 
L 140.687437 -194.63551 
L 142.118593 -192.769373 
L 143.549749 -190.917428 
L 144.980905 -189.079674 
L 146.41206 -187.256111 
L 147.843216 -185.446739 
L 149.274372 -183.651559 
L 150.705528 -181.870569 
L 152.136683 -180.103771 
L 153.567839 -178.351164 
L 154.998995 -176.612748 
L 156.430151 -174.888523 
L 157.861307 -173.178489 
L 159.292462 -171.482646 
L 160.723618 -169.800995 
L 162.154774 -168.133535 
L 163.58593 -166.480266 
L 165.017085 -164.841188 
L 166.448241 -163.216301 
L 167.879397 -161.605605 
L 169.310553 -160.009101 
L 170.741709 -158.426787 
L 172.172864 -156.858665 
L 173.60402 -155.304734 
L 175.035176 -153.764994 
L 176.466332 -152.239445 
L 177.897487 -150.728088 
L 179.328643 -149.230921 
L 180.759799 -147.747946 
L 182.190955 -146.279162 
L 183.622111 -144.824569 
L 185.053266 -143.384167 
L 186.484422 -141.957956 
L 187.915578 -140.545937 
L 189.346734 -139.148108 
L 190.777889 -137.764471 
L 192.209045 -136.395025 
L 193.640201 -135.03977 
L 195.071357 -133.698706 
L 196.502513 -132.371833 
L 197.933668 -131.059152 
L 199.364824 -129.760662 
L 200.79598 -128.476362 
L 202.227136 -127.206254 
L 203.658291 -125.950337 
L 205.089447 -124.708612 
L 206.520603 -123.481077 
L 207.951759 -122.267734 
L 209.382915 -121.068581 
L 210.81407 -119.88362 
L 212.245226 -118.71285 
L 213.676382 -117.556272 
L 215.107538 -116.413884 
L 216.538693 -115.285687 
L 217.969849 -114.171682 
L 219.401005 -113.071868 
L 220.832161 -111.986245 
L 222.263317 -110.914813 
L 223.694472 -109.857572 
L 225.125628 -108.814522 
L 226.556784 -107.785664 
L 227.98794 -106.770997 
L 229.419095 -105.77052 
L 230.850251 -104.784235 
L 232.281407 -103.812142 
L 233.712563 -102.854239 
L 235.143719 -101.910527 
L 236.574874 -100.981007 
L 238.00603 -100.065678 
L 239.437186 -99.164539 
L 240.868342 -98.277593 
L 242.299497 -97.404837 
L 243.730653 -96.546272 
L 245.161809 -95.701899 
L 246.592965 -94.871716 
L 248.024121 -94.055725 
L 249.455276 -93.253925 
L 250.886432 -92.466316 
L 252.317588 -91.692898 
L 253.748744 -90.933672 
L 255.179899 -90.188636 
L 256.611055 -89.457792 
L 258.042211 -88.741139 
L 259.473367 -88.038677 
L 260.904523 -87.350406 
L 262.335678 -86.676326 
L 263.766834 -86.016438 
L 265.19799 -85.37074 
L 266.629146 -84.739234 
L 268.060302 -84.121919 
L 269.491457 -83.518795 
L 270.922613 -82.929862 
L 272.353769 -82.355121 
L 273.784925 -81.79457 
L 275.21608 -81.248211 
L 276.647236 -80.716043 
L 278.078392 -80.198066 
L 279.509548 -79.69428 
L 280.940704 -79.204685 
L 282.371859 -78.729282 
L 283.803015 -78.268069 
L 285.234171 -77.821048 
L 286.665327 -77.388218 
L 288.096482 -76.969579 
L 289.527638 -76.565131 
L 290.958794 -76.174874 
L 292.38995 -75.798809 
L 293.821106 -75.436935 
L 295.252261 -75.089251 
L 296.683417 -74.755759 
L 298.114573 -74.436458 
L 299.545729 -74.131349 
L 300.976884 -73.84043 
L 302.40804 -73.563703 
L 303.839196 -73.301166 
L 305.270352 -73.052821 
L 306.701508 -72.818667 
L 308.132663 -72.598704 
L 309.563819 -72.392933 
L 310.994975 -72.201352 
L 312.426131 -72.023963 
L 313.857286 -71.860764 
L 315.288442 -71.711757 
L 316.719598 -71.576941 
L 318.150754 -71.456317 
L 319.58191 -71.349883 
L 321.013065 -71.257641 
L 322.444221 -71.179589 
L 323.875377 -71.115729 
L 325.306533 -71.06606 
L 326.737688 -71.030582 
L 328.168844 -71.009295 
L 329.6 -71.0022 
L 329.6 -71.0022 
L 329.6 -71.0022 
L 328.168844 -71.0022 
L 326.737688 -71.0022 
L 325.306533 -71.0022 
L 323.875377 -71.0022 
L 322.444221 -71.0022 
L 321.013065 -71.0022 
L 319.58191 -71.0022 
L 318.150754 -71.0022 
L 316.719598 -71.0022 
L 315.288442 -71.0022 
L 313.857286 -71.0022 
L 312.426131 -71.0022 
L 310.994975 -71.0022 
L 309.563819 -71.0022 
L 308.132663 -71.0022 
L 306.701508 -71.0022 
L 305.270352 -71.0022 
L 303.839196 -71.0022 
L 302.40804 -71.0022 
L 300.976884 -71.0022 
L 299.545729 -71.0022 
L 298.114573 -71.0022 
L 296.683417 -71.0022 
L 295.252261 -71.0022 
L 293.821106 -71.0022 
L 292.38995 -71.0022 
L 290.958794 -71.0022 
L 289.527638 -71.0022 
L 288.096482 -71.0022 
L 286.665327 -71.0022 
L 285.234171 -71.0022 
L 283.803015 -71.0022 
L 282.371859 -71.0022 
L 280.940704 -71.0022 
L 279.509548 -71.0022 
L 278.078392 -71.0022 
L 276.647236 -71.0022 
L 275.21608 -71.0022 
L 273.784925 -71.0022 
L 272.353769 -71.0022 
L 270.922613 -71.0022 
L 269.491457 -71.0022 
L 268.060302 -71.0022 
L 266.629146 -71.0022 
L 265.19799 -71.0022 
L 263.766834 -71.0022 
L 262.335678 -71.0022 
L 260.904523 -71.0022 
L 259.473367 -71.0022 
L 258.042211 -71.0022 
L 256.611055 -71.0022 
L 255.179899 -71.0022 
L 253.748744 -71.0022 
L 252.317588 -71.0022 
L 250.886432 -71.0022 
L 249.455276 -71.0022 
L 248.024121 -71.0022 
L 246.592965 -71.0022 
L 245.161809 -71.0022 
L 243.730653 -71.0022 
L 242.299497 -71.0022 
L 240.868342 -71.0022 
L 239.437186 -71.0022 
L 238.00603 -71.0022 
L 236.574874 -71.0022 
L 235.143719 -71.0022 
L 233.712563 -71.0022 
L 232.281407 -71.0022 
L 230.850251 -71.0022 
L 229.419095 -71.0022 
L 227.98794 -71.0022 
L 226.556784 -71.0022 
L 225.125628 -71.0022 
L 223.694472 -71.0022 
L 222.263317 -71.0022 
L 220.832161 -71.0022 
L 219.401005 -71.0022 
L 217.969849 -71.0022 
L 216.538693 -71.0022 
L 215.107538 -71.0022 
L 213.676382 -71.0022 
L 212.245226 -71.0022 
L 210.81407 -71.0022 
L 209.382915 -71.0022 
L 207.951759 -71.0022 
L 206.520603 -71.0022 
L 205.089447 -71.0022 
L 203.658291 -71.0022 
L 202.227136 -71.0022 
L 200.79598 -71.0022 
L 199.364824 -71.0022 
L 197.933668 -71.0022 
L 196.502513 -71.0022 
L 195.071357 -71.0022 
L 193.640201 -71.0022 
L 192.209045 -71.0022 
L 190.777889 -71.0022 
L 189.346734 -71.0022 
L 187.915578 -71.0022 
L 186.484422 -71.0022 
L 185.053266 -71.0022 
L 183.622111 -71.0022 
L 182.190955 -71.0022 
L 180.759799 -71.0022 
L 179.328643 -71.0022 
L 177.897487 -71.0022 
L 176.466332 -71.0022 
L 175.035176 -71.0022 
L 173.60402 -71.0022 
L 172.172864 -71.0022 
L 170.741709 -71.0022 
L 169.310553 -71.0022 
L 167.879397 -71.0022 
L 166.448241 -71.0022 
L 165.017085 -71.0022 
L 163.58593 -71.0022 
L 162.154774 -71.0022 
L 160.723618 -71.0022 
L 159.292462 -71.0022 
L 157.861307 -71.0022 
L 156.430151 -71.0022 
L 154.998995 -71.0022 
L 153.567839 -71.0022 
L 152.136683 -71.0022 
L 150.705528 -71.0022 
L 149.274372 -71.0022 
L 147.843216 -71.0022 
L 146.41206 -71.0022 
L 144.980905 -71.0022 
L 143.549749 -71.0022 
L 142.118593 -71.0022 
L 140.687437 -71.0022 
L 139.256281 -71.0022 
L 137.825126 -71.0022 
L 136.39397 -71.0022 
L 134.962814 -71.0022 
L 133.531658 -71.0022 
L 132.100503 -71.0022 
L 130.669347 -71.0022 
L 129.238191 -71.0022 
L 127.807035 -71.0022 
L 126.375879 -71.0022 
L 124.944724 -71.0022 
L 123.513568 -71.0022 
L 122.082412 -71.0022 
L 120.651256 -71.0022 
L 119.220101 -71.0022 
L 117.788945 -71.0022 
L 116.357789 -71.0022 
L 114.926633 -71.0022 
L 113.495477 -71.0022 
L 112.064322 -71.0022 
L 110.633166 -71.0022 
L 109.20201 -71.0022 
L 107.770854 -71.0022 
L 106.339698 -71.0022 
L 104.908543 -71.0022 
L 103.477387 -71.0022 
L 102.046231 -71.0022 
L 100.615075 -71.0022 
L 99.18392 -71.0022 
L 97.752764 -71.0022 
L 96.321608 -71.0022 
L 94.890452 -71.0022 
L 93.459296 -71.0022 
L 92.028141 -71.0022 
L 90.596985 -71.0022 
L 89.165829 -71.0022 
L 87.734673 -71.0022 
L 86.303518 -71.0022 
L 84.872362 -71.0022 
L 83.441206 -71.0022 
L 82.01005 -71.0022 
L 80.578894 -71.0022 
L 79.147739 -71.0022 
L 77.716583 -71.0022 
L 76.285427 -71.0022 
L 74.854271 -71.0022 
L 73.423116 -71.0022 
L 71.99196 -71.0022 
L 70.560804 -71.0022 
L 69.129648 -71.0022 
L 67.698492 -71.0022 
L 66.267337 -71.0022 
L 64.836181 -71.0022 
L 63.405025 -71.0022 
L 61.973869 -71.0022 
L 60.542714 -71.0022 
L 59.111558 -71.0022 
L 57.680402 -71.0022 
L 56.249246 -71.0022 
L 54.81809 -71.0022 
L 53.386935 -71.0022 
L 51.955779 -71.0022 
L 50.524623 -71.0022 
L 49.093467 -71.0022 
L 47.662312 -71.0022 
L 46.231156 -71.0022 
L 44.8 -71.0022 
z
"/>
    </defs>
    <g clip-path="url(#analisi1_lez40a_g1-p101a5b98b2)">
     <use xlink:href="#analisi1_lez40a_g1-m8dab104341" x="0" y="400" style="fill: #7c4dff; fill-opacity: 0.15"/>
    </g>
   </g>
   <g id="analisi1_lez40a_g1-FillBetweenPolyCollection_2">
    <defs>
     <path id="analisi1_lez40a_g1-m3ebc5c659b" d="M 329.6 -71.0022 
L 329.6 -71.0022 
L 331.031156 -71.009295 
L 332.462312 -71.030582 
L 333.893467 -71.06606 
L 335.324623 -71.115729 
L 336.755779 -71.179589 
L 338.186935 -71.257641 
L 339.61809 -71.349883 
L 341.049246 -71.456317 
L 342.480402 -71.576941 
L 343.911558 -71.711757 
L 345.342714 -71.860764 
L 346.773869 -72.023963 
L 348.205025 -72.201352 
L 349.636181 -72.392933 
L 351.067337 -72.598704 
L 352.498492 -72.818667 
L 353.929648 -73.052821 
L 355.360804 -73.301166 
L 356.79196 -73.563703 
L 358.223116 -73.84043 
L 359.654271 -74.131349 
L 361.085427 -74.436458 
L 362.516583 -74.755759 
L 363.947739 -75.089251 
L 365.378894 -75.436935 
L 366.81005 -75.798809 
L 368.241206 -76.174874 
L 369.672362 -76.565131 
L 371.103518 -76.969579 
L 372.534673 -77.388218 
L 373.965829 -77.821048 
L 375.396985 -78.268069 
L 376.828141 -78.729282 
L 378.259296 -79.204685 
L 379.690452 -79.69428 
L 381.121608 -80.198066 
L 382.552764 -80.716043 
L 383.98392 -81.248211 
L 385.415075 -81.79457 
L 386.846231 -82.355121 
L 388.277387 -82.929862 
L 389.708543 -83.518795 
L 391.139698 -84.121919 
L 392.570854 -84.739234 
L 394.00201 -85.37074 
L 395.433166 -86.016438 
L 396.864322 -86.676326 
L 398.295477 -87.350406 
L 399.726633 -88.038677 
L 401.157789 -88.741139 
L 402.588945 -89.457792 
L 404.020101 -90.188636 
L 405.451256 -90.933672 
L 406.882412 -91.692898 
L 408.313568 -92.466316 
L 409.744724 -93.253925 
L 411.175879 -94.055725 
L 412.607035 -94.871716 
L 414.038191 -95.701899 
L 415.469347 -96.546272 
L 416.900503 -97.404837 
L 418.331658 -98.277593 
L 419.762814 -99.164539 
L 421.19397 -100.065678 
L 422.625126 -100.981007 
L 424.056281 -101.910527 
L 425.487437 -102.854239 
L 426.918593 -103.812142 
L 428.349749 -104.784235 
L 429.780905 -105.77052 
L 431.21206 -106.770997 
L 432.643216 -107.785664 
L 434.074372 -108.814522 
L 435.505528 -109.857572 
L 436.936683 -110.914813 
L 438.367839 -111.986245 
L 439.798995 -113.071868 
L 441.230151 -114.171682 
L 442.661307 -115.285687 
L 444.092462 -116.413884 
L 445.523618 -117.556272 
L 446.954774 -118.71285 
L 448.38593 -119.88362 
L 449.817085 -121.068581 
L 451.248241 -122.267734 
L 452.679397 -123.481077 
L 454.110553 -124.708612 
L 455.541709 -125.950337 
L 456.972864 -127.206254 
L 458.40402 -128.476362 
L 459.835176 -129.760662 
L 461.266332 -131.059152 
L 462.697487 -132.371833 
L 464.128643 -133.698706 
L 465.559799 -135.03977 
L 466.990955 -136.395025 
L 468.422111 -137.764471 
L 469.853266 -139.148108 
L 471.284422 -140.545937 
L 472.715578 -141.957956 
L 474.146734 -143.384167 
L 475.577889 -144.824569 
L 477.009045 -146.279162 
L 478.440201 -147.747946 
L 479.871357 -149.230921 
L 481.302513 -150.728088 
L 482.733668 -152.239445 
L 484.164824 -153.764994 
L 485.59598 -155.304734 
L 487.027136 -156.858665 
L 488.458291 -158.426787 
L 489.889447 -160.009101 
L 491.320603 -161.605605 
L 492.751759 -163.216301 
L 494.182915 -164.841188 
L 495.61407 -166.480266 
L 497.045226 -168.133535 
L 498.476382 -169.800995 
L 499.907538 -171.482646 
L 501.338693 -173.178489 
L 502.769849 -174.888523 
L 504.201005 -176.612748 
L 505.632161 -178.351164 
L 507.063317 -180.103771 
L 508.494472 -181.870569 
L 509.925628 -183.651559 
L 511.356784 -185.446739 
L 512.78794 -187.256111 
L 514.219095 -189.079674 
L 515.650251 -190.917428 
L 517.081407 -192.769373 
L 518.512563 -194.63551 
L 519.943719 -196.515837 
L 521.374874 -198.410356 
L 522.80603 -200.319066 
L 524.237186 -202.241967 
L 525.668342 -204.179059 
L 527.099497 -206.130342 
L 528.530653 -208.095817 
L 529.961809 -210.075482 
L 531.392965 -212.069339 
L 532.824121 -214.077387 
L 534.255276 -216.099626 
L 535.686432 -218.136056 
L 537.117588 -220.186677 
L 538.548744 -222.25149 
L 539.979899 -224.330494 
L 541.411055 -226.423688 
L 542.842211 -228.531074 
L 544.273367 -230.652652 
L 545.704523 -232.78842 
L 547.135678 -234.938379 
L 548.566834 -237.10253 
L 549.99799 -239.280871 
L 551.429146 -241.473404 
L 552.860302 -243.680128 
L 554.291457 -245.901044 
L 555.722613 -248.13615 
L 557.153769 -250.385447 
L 558.584925 -252.648936 
L 560.01608 -254.926616 
L 561.447236 -257.218487 
L 562.878392 -259.524549 
L 564.309548 -261.844802 
L 565.740704 -264.179246 
L 567.171859 -266.527882 
L 568.603015 -268.890709 
L 570.034171 -271.267726 
L 571.465327 -273.658935 
L 572.896482 -276.064336 
L 574.327638 -278.483927 
L 575.758794 -280.917709 
L 577.18995 -283.365683 
L 578.621106 -285.827848 
L 580.052261 -288.304204 
L 581.483417 -290.794751 
L 582.914573 -293.299489 
L 584.345729 -295.818418 
L 585.776884 -298.351539 
L 587.20804 -300.89885 
L 588.639196 -303.460353 
L 590.070352 -306.036047 
L 591.501508 -308.625932 
L 592.932663 -311.230008 
L 594.363819 -313.848276 
L 595.794975 -316.480734 
L 597.226131 -319.127384 
L 598.657286 -321.788225 
L 600.088442 -324.463257 
L 601.519598 -327.15248 
L 602.950754 -329.855894 
L 604.38191 -332.5735 
L 605.813065 -335.305297 
L 607.244221 -338.051284 
L 608.675377 -340.811463 
L 610.106533 -343.585833 
L 611.537688 -346.374395 
L 612.968844 -349.177147 
L 614.4 -351.99409 
L 614.4 -71.0022 
L 614.4 -71.0022 
L 612.968844 -71.0022 
L 611.537688 -71.0022 
L 610.106533 -71.0022 
L 608.675377 -71.0022 
L 607.244221 -71.0022 
L 605.813065 -71.0022 
L 604.38191 -71.0022 
L 602.950754 -71.0022 
L 601.519598 -71.0022 
L 600.088442 -71.0022 
L 598.657286 -71.0022 
L 597.226131 -71.0022 
L 595.794975 -71.0022 
L 594.363819 -71.0022 
L 592.932663 -71.0022 
L 591.501508 -71.0022 
L 590.070352 -71.0022 
L 588.639196 -71.0022 
L 587.20804 -71.0022 
L 585.776884 -71.0022 
L 584.345729 -71.0022 
L 582.914573 -71.0022 
L 581.483417 -71.0022 
L 580.052261 -71.0022 
L 578.621106 -71.0022 
L 577.18995 -71.0022 
L 575.758794 -71.0022 
L 574.327638 -71.0022 
L 572.896482 -71.0022 
L 571.465327 -71.0022 
L 570.034171 -71.0022 
L 568.603015 -71.0022 
L 567.171859 -71.0022 
L 565.740704 -71.0022 
L 564.309548 -71.0022 
L 562.878392 -71.0022 
L 561.447236 -71.0022 
L 560.01608 -71.0022 
L 558.584925 -71.0022 
L 557.153769 -71.0022 
L 555.722613 -71.0022 
L 554.291457 -71.0022 
L 552.860302 -71.0022 
L 551.429146 -71.0022 
L 549.99799 -71.0022 
L 548.566834 -71.0022 
L 547.135678 -71.0022 
L 545.704523 -71.0022 
L 544.273367 -71.0022 
L 542.842211 -71.0022 
L 541.411055 -71.0022 
L 539.979899 -71.0022 
L 538.548744 -71.0022 
L 537.117588 -71.0022 
L 535.686432 -71.0022 
L 534.255276 -71.0022 
L 532.824121 -71.0022 
L 531.392965 -71.0022 
L 529.961809 -71.0022 
L 528.530653 -71.0022 
L 527.099497 -71.0022 
L 525.668342 -71.0022 
L 524.237186 -71.0022 
L 522.80603 -71.0022 
L 521.374874 -71.0022 
L 519.943719 -71.0022 
L 518.512563 -71.0022 
L 517.081407 -71.0022 
L 515.650251 -71.0022 
L 514.219095 -71.0022 
L 512.78794 -71.0022 
L 511.356784 -71.0022 
L 509.925628 -71.0022 
L 508.494472 -71.0022 
L 507.063317 -71.0022 
L 505.632161 -71.0022 
L 504.201005 -71.0022 
L 502.769849 -71.0022 
L 501.338693 -71.0022 
L 499.907538 -71.0022 
L 498.476382 -71.0022 
L 497.045226 -71.0022 
L 495.61407 -71.0022 
L 494.182915 -71.0022 
L 492.751759 -71.0022 
L 491.320603 -71.0022 
L 489.889447 -71.0022 
L 488.458291 -71.0022 
L 487.027136 -71.0022 
L 485.59598 -71.0022 
L 484.164824 -71.0022 
L 482.733668 -71.0022 
L 481.302513 -71.0022 
L 479.871357 -71.0022 
L 478.440201 -71.0022 
L 477.009045 -71.0022 
L 475.577889 -71.0022 
L 474.146734 -71.0022 
L 472.715578 -71.0022 
L 471.284422 -71.0022 
L 469.853266 -71.0022 
L 468.422111 -71.0022 
L 466.990955 -71.0022 
L 465.559799 -71.0022 
L 464.128643 -71.0022 
L 462.697487 -71.0022 
L 461.266332 -71.0022 
L 459.835176 -71.0022 
L 458.40402 -71.0022 
L 456.972864 -71.0022 
L 455.541709 -71.0022 
L 454.110553 -71.0022 
L 452.679397 -71.0022 
L 451.248241 -71.0022 
L 449.817085 -71.0022 
L 448.38593 -71.0022 
L 446.954774 -71.0022 
L 445.523618 -71.0022 
L 444.092462 -71.0022 
L 442.661307 -71.0022 
L 441.230151 -71.0022 
L 439.798995 -71.0022 
L 438.367839 -71.0022 
L 436.936683 -71.0022 
L 435.505528 -71.0022 
L 434.074372 -71.0022 
L 432.643216 -71.0022 
L 431.21206 -71.0022 
L 429.780905 -71.0022 
L 428.349749 -71.0022 
L 426.918593 -71.0022 
L 425.487437 -71.0022 
L 424.056281 -71.0022 
L 422.625126 -71.0022 
L 421.19397 -71.0022 
L 419.762814 -71.0022 
L 418.331658 -71.0022 
L 416.900503 -71.0022 
L 415.469347 -71.0022 
L 414.038191 -71.0022 
L 412.607035 -71.0022 
L 411.175879 -71.0022 
L 409.744724 -71.0022 
L 408.313568 -71.0022 
L 406.882412 -71.0022 
L 405.451256 -71.0022 
L 404.020101 -71.0022 
L 402.588945 -71.0022 
L 401.157789 -71.0022 
L 399.726633 -71.0022 
L 398.295477 -71.0022 
L 396.864322 -71.0022 
L 395.433166 -71.0022 
L 394.00201 -71.0022 
L 392.570854 -71.0022 
L 391.139698 -71.0022 
L 389.708543 -71.0022 
L 388.277387 -71.0022 
L 386.846231 -71.0022 
L 385.415075 -71.0022 
L 383.98392 -71.0022 
L 382.552764 -71.0022 
L 381.121608 -71.0022 
L 379.690452 -71.0022 
L 378.259296 -71.0022 
L 376.828141 -71.0022 
L 375.396985 -71.0022 
L 373.965829 -71.0022 
L 372.534673 -71.0022 
L 371.103518 -71.0022 
L 369.672362 -71.0022 
L 368.241206 -71.0022 
L 366.81005 -71.0022 
L 365.378894 -71.0022 
L 363.947739 -71.0022 
L 362.516583 -71.0022 
L 361.085427 -71.0022 
L 359.654271 -71.0022 
L 358.223116 -71.0022 
L 356.79196 -71.0022 
L 355.360804 -71.0022 
L 353.929648 -71.0022 
L 352.498492 -71.0022 
L 351.067337 -71.0022 
L 349.636181 -71.0022 
L 348.205025 -71.0022 
L 346.773869 -71.0022 
L 345.342714 -71.0022 
L 343.911558 -71.0022 
L 342.480402 -71.0022 
L 341.049246 -71.0022 
L 339.61809 -71.0022 
L 338.186935 -71.0022 
L 336.755779 -71.0022 
L 335.324623 -71.0022 
L 333.893467 -71.0022 
L 332.462312 -71.0022 
L 331.031156 -71.0022 
L 329.6 -71.0022 
z
"/>
    </defs>
    <g clip-path="url(#analisi1_lez40a_g1-p101a5b98b2)">
     <use xlink:href="#analisi1_lez40a_g1-m3ebc5c659b" x="0" y="400" style="fill: #7c4dff; fill-opacity: 0.15"/>
    </g>
   </g>
   <g id="analisi1_lez40a_g1-matplotlib.axis_1">
    <g id="analisi1_lez40a_g1-xtick_1">
     <g id="analisi1_lez40a_g1-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez40a_g1-p101a5b98b2)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g1-line2d_2">
      <defs>
       <path id="analisi1_lez40a_g1-md2bc588c05" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez40a_g1-md2bc588c05" x="44.8" y="328.9978" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g1-text_1">
      <!-- -2 -->
      <g style="fill: currentColor" transform="translate(39.316328 343.855222) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez40a_g1-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez40a_g1-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-15" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g1-xtick_2">
     <g id="analisi1_lez40a_g1-line2d_3">
      <path d="M 187.2 364 
L 187.2 24 
" clip-path="url(#analisi1_lez40a_g1-p101a5b98b2)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g1-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez40a_g1-md2bc588c05" x="187.2" y="328.9978" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g1-text_2">
      <!-- -1 -->
      <g style="fill: currentColor" transform="translate(181.716328 343.855222) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez40a_g1-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-14" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g1-xtick_3">
     <g id="analisi1_lez40a_g1-line2d_5">
      <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez40a_g1-p101a5b98b2)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g1-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez40a_g1-md2bc588c05" x="329.6" y="328.9978" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g1-text_3">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(326.100625 343.855222) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez40a_g1-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g1-xtick_4">
     <g id="analisi1_lez40a_g1-line2d_7">
      <path d="M 472 364 
L 472 24 
" clip-path="url(#analisi1_lez40a_g1-p101a5b98b2)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g1-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez40a_g1-md2bc588c05" x="472" y="328.9978" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g1-text_4">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(468.500625 343.855222) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g1-xtick_5">
     <g id="analisi1_lez40a_g1-line2d_9">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez40a_g1-p101a5b98b2)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g1-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez40a_g1-md2bc588c05" x="614.4" y="328.9978" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g1-text_5">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(610.900625 343.855222) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez40a_g1-matplotlib.axis_2">
    <g id="analisi1_lez40a_g1-ytick_1">
     <g id="analisi1_lez40a_g1-line2d_11">
      <path d="M 44.8 328.9978 
L 614.4 328.9978 
" clip-path="url(#analisi1_lez40a_g1-p101a5b98b2)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g1-line2d_12">
      <defs>
       <path id="analisi1_lez40a_g1-mfe5d5615e7" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez40a_g1-mfe5d5615e7" x="329.6" y="328.9978" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g1-text_6">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(316.10125 333.176511) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g1-ytick_2">
     <g id="analisi1_lez40a_g1-line2d_13">
      <path d="M 44.8 258.749828 
L 614.4 258.749828 
" clip-path="url(#analisi1_lez40a_g1-p101a5b98b2)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g1-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez40a_g1-mfe5d5615e7" x="329.6" y="258.749828" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g1-text_7">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(316.10125 262.928538) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g1-ytick_3">
     <g id="analisi1_lez40a_g1-line2d_15">
      <path d="M 44.8 188.501855 
L 614.4 188.501855 
" clip-path="url(#analisi1_lez40a_g1-p101a5b98b2)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g1-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez40a_g1-mfe5d5615e7" x="329.6" y="188.501855" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g1-text_8">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(316.10125 192.680566) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g1-ytick_4">
     <g id="analisi1_lez40a_g1-line2d_17">
      <path d="M 44.8 118.253882 
L 614.4 118.253882 
" clip-path="url(#analisi1_lez40a_g1-p101a5b98b2)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g1-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez40a_g1-mfe5d5615e7" x="329.6" y="118.253882" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g1-text_9">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(316.10125 122.432593) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez40a_g1-DejaVuSans-16" d="M 2597 2516 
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
       <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g1-ytick_5">
     <g id="analisi1_lez40a_g1-line2d_19">
      <path d="M 44.8 48.00591 
L 614.4 48.00591 
" clip-path="url(#analisi1_lez40a_g1-p101a5b98b2)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g1-line2d_20">
      <g>
       <use xlink:href="#analisi1_lez40a_g1-mfe5d5615e7" x="329.6" y="48.00591" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g1-text_10">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(316.10125 52.184621) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez40a_g1-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez40a_g1-line2d_21">
    <defs>
     <path id="analisi1_lez40a_g1-m7130d41a90" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez40a_g1-m7130d41a90" x="614.4" y="328.9978" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez40a_g1-line2d_22">
    <defs>
     <path id="analisi1_lez40a_g1-m2d907477cd" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez40a_g1-m2d907477cd" x="329.6" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez40a_g1-line2d_23">
    <path d="M 44.8 48.00591 
L 53.351126 64.62617 
L 61.902252 80.7398 
L 69.978315 95.493037 
L 78.054379 109.794373 
L 86.130442 123.643808 
L 94.206505 137.041342 
L 101.807506 149.237976 
L 109.408507 161.034311 
L 117.009508 172.430346 
L 124.610509 183.426081 
L 132.21151 194.021516 
L 139.81251 204.216652 
L 146.938449 213.411038 
L 154.064387 222.253598 
L 161.190325 230.744332 
L 168.316264 238.88324 
L 175.442202 246.670322 
L 182.093078 253.62084 
L 188.743953 260.264878 
L 195.394829 266.602437 
L 202.045705 272.633517 
L 208.69658 278.358116 
L 215.347456 283.776237 
L 221.523269 288.532924 
L 227.699083 293.025351 
L 233.874896 297.253518 
L 240.050709 301.217424 
L 246.226522 304.91707 
L 252.402335 308.352455 
L 258.578148 311.52358 
L 264.753962 314.430445 
L 270.454712 316.879154 
L 276.155463 319.102694 
L 281.856214 321.101066 
L 287.556964 322.874269 
L 293.257715 324.422303 
L 298.958465 325.745169 
L 304.659216 326.842866 
L 310.359967 327.715394 
L 316.060717 328.362754 
L 321.761468 328.784945 
L 327.462219 328.981968 
L 333.162969 328.953822 
L 338.86372 328.700507 
L 344.56447 328.222024 
L 350.265221 327.518372 
L 355.965972 326.589551 
L 361.666722 325.435562 
L 367.367473 324.056404 
L 373.068224 322.452078 
L 378.768974 320.622582 
L 384.469725 318.567919 
L 390.170475 316.288086 
L 395.871226 313.783085 
L 402.047039 310.815237 
L 408.222852 307.583129 
L 414.398666 304.086761 
L 420.574479 300.326132 
L 426.750292 296.301242 
L 432.926105 292.012092 
L 439.101918 287.458682 
L 445.277731 282.641012 
L 451.928607 277.157217 
L 458.579483 271.366943 
L 465.230359 265.270189 
L 471.881234 258.866956 
L 478.53211 252.157244 
L 485.182986 245.141051 
L 491.833862 237.81838 
L 498.9598 229.632562 
L 506.085738 221.094917 
L 513.211676 212.205447 
L 520.337615 202.964151 
L 527.463553 193.371029 
L 535.064554 182.750575 
L 542.665555 171.729821 
L 550.266555 160.308767 
L 557.867556 148.487414 
L 565.468557 136.265761 
L 573.544621 122.841644 
L 581.620684 108.965627 
L 589.696747 94.637709 
L 597.772811 79.85789 
L 605.848874 64.62617 
L 614.4 48.00591 
L 614.4 48.00591 
" clip-path="url(#analisi1_lez40a_g1-p101a5b98b2)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez40a_g1-patch_3">
    <path d="M 329.6 364 
L 329.6 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez40a_g1-patch_4">
    <path d="M 44.8 328.9978 
L 614.4 328.9978 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez40a_g1-legend_1">
    <g id="analisi1_lez40a_g1-line2d_24">
     <path d="M 525.85 40.39 
L 536.85 40.39 
L 547.85 40.39 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez40a_g1-text_11">
     <g style="fill: currentColor" transform="translate(556.65 44.24) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez40a_g1-DejaVuSans-Oblique-4b" d="M 3566 2113 
L 3156 0 
L 2578 0 
L 2988 2091 
Q 3016 2238 3031 2350 
Q 3047 2463 3047 2528 
Q 3047 2791 2881 2937 
Q 2716 3084 2419 3084 
Q 1956 3084 1617 2771 
Q 1278 2459 1178 1941 
L 800 0 
L 225 0 
L 1172 4863 
L 1747 4863 
L 1375 2950 
Q 1594 3244 1934 3414 
Q 2275 3584 2650 3584 
Q 3113 3584 3367 3334 
Q 3622 3084 3622 2631 
Q 3622 2519 3608 2391 
Q 3594 2263 3566 2113 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez40a_g1-DejaVuSans-b" d="M 1984 4856 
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
       <path id="analisi1_lez40a_g1-DejaVuSans-Oblique-5b" d="M 3841 3500 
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
       <path id="analisi1_lez40a_g1-DejaVuSans-c" d="M 513 4856 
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
       <path id="analisi1_lez40a_g1-DejaVuSans-20" d="M 678 2906 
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
      <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-Oblique-4b" transform="translate(0 0.746875)"/>
      <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-b" transform="translate(63.378906 0.746875)"/>
      <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-Oblique-5b" transform="translate(102.392578 0.746875)"/>
      <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-c" transform="translate(161.572266 0.746875)"/>
      <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-20" transform="translate(220.068359 0.746875)"/>
      <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-Oblique-5b" transform="translate(323.339844 0.746875)"/>
      <use xlink:href="#analisi1_lez40a_g1-DejaVuSans-15" transform="translate(386.985677 42.046875) scale(0.7)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez40a_g1-p101a5b98b2">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>
<p>Nel caso dispari, invece, le aree hanno lo stesso valore assoluto ma <strong>segni opposti</strong> e si cancellano: è il caso di $h(x) = x^3$ su $[-2, 2]$.</p>
<figure class="figura" data-id="analisi1_lez40a_g2"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez40a_g2-figure_1">
  <g id="analisi1_lez40a_g2-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez40a_g2-axes_1">
   <g id="analisi1_lez40a_g2-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez40a_g2-FillBetweenPolyCollection_1">
    <defs>
     <path id="analisi1_lez40a_g2-m651d19fa94" d="M 44.8 -206 
L 44.8 -51.042194 
L 46.231156 -53.366522 
L 47.662312 -55.66749 
L 49.093467 -57.945216 
L 50.524623 -60.199818 
L 51.955779 -62.431415 
L 53.386935 -64.640123 
L 54.81809 -66.826062 
L 56.249246 -68.989348 
L 57.680402 -71.130101 
L 59.111558 -73.248437 
L 60.542714 -75.344475 
L 61.973869 -77.418333 
L 63.405025 -79.47013 
L 64.836181 -81.499982 
L 66.267337 -83.508007 
L 67.698492 -85.494325 
L 69.129648 -87.459052 
L 70.560804 -89.402308 
L 71.99196 -91.324209 
L 73.423116 -93.224873 
L 74.854271 -95.10442 
L 76.285427 -96.962966 
L 77.716583 -98.80063 
L 79.147739 -100.617529 
L 80.578894 -102.413782 
L 82.01005 -104.189507 
L 83.441206 -105.944821 
L 84.872362 -107.679843 
L 86.303518 -109.394691 
L 87.734673 -111.089482 
L 89.165829 -112.764334 
L 90.596985 -114.419366 
L 92.028141 -116.054696 
L 93.459296 -117.670441 
L 94.890452 -119.266719 
L 96.321608 -120.843649 
L 97.752764 -122.401348 
L 99.18392 -123.939935 
L 100.615075 -125.459526 
L 102.046231 -126.960242 
L 103.477387 -128.442198 
L 104.908543 -129.905514 
L 106.339698 -131.350307 
L 107.770854 -132.776695 
L 109.20201 -134.184797 
L 110.633166 -135.57473 
L 112.064322 -136.946612 
L 113.495477 -138.300561 
L 114.926633 -139.636695 
L 116.357789 -140.955132 
L 117.788945 -142.255991 
L 119.220101 -143.539388 
L 120.651256 -144.805443 
L 122.082412 -146.054272 
L 123.513568 -147.285995 
L 124.944724 -148.500728 
L 126.375879 -149.698591 
L 127.807035 -150.8797 
L 129.238191 -152.044175 
L 130.669347 -153.192132 
L 132.100503 -154.323691 
L 133.531658 -155.438968 
L 134.962814 -156.538082 
L 136.39397 -157.62115 
L 137.825126 -158.688292 
L 139.256281 -159.739625 
L 140.687437 -160.775266 
L 142.118593 -161.795334 
L 143.549749 -162.799946 
L 144.980905 -163.789222 
L 146.41206 -164.763278 
L 147.843216 -165.722232 
L 149.274372 -166.666204 
L 150.705528 -167.595309 
L 152.136683 -168.509668 
L 153.567839 -169.409397 
L 154.998995 -170.294615 
L 156.430151 -171.165439 
L 157.861307 -172.021988 
L 159.292462 -172.864379 
L 160.723618 -173.692731 
L 162.154774 -174.507161 
L 163.58593 -175.307787 
L 165.017085 -176.094728 
L 166.448241 -176.868102 
L 167.879397 -177.628025 
L 169.310553 -178.374618 
L 170.741709 -179.107996 
L 172.172864 -179.828279 
L 173.60402 -180.535584 
L 175.035176 -181.230029 
L 176.466332 -181.911733 
L 177.897487 -182.580812 
L 179.328643 -183.237386 
L 180.759799 -183.881572 
L 182.190955 -184.513489 
L 183.622111 -185.133253 
L 185.053266 -185.740984 
L 186.484422 -186.336798 
L 187.915578 -186.920815 
L 189.346734 -187.493152 
L 190.777889 -188.053927 
L 192.209045 -188.603258 
L 193.640201 -189.141263 
L 195.071357 -189.668059 
L 196.502513 -190.183766 
L 197.933668 -190.688501 
L 199.364824 -191.182382 
L 200.79598 -191.665526 
L 202.227136 -192.138052 
L 203.658291 -192.600079 
L 205.089447 -193.051723 
L 206.520603 -193.493103 
L 207.951759 -193.924336 
L 209.382915 -194.345542 
L 210.81407 -194.756837 
L 212.245226 -195.15834 
L 213.676382 -195.550169 
L 215.107538 -195.932441 
L 216.538693 -196.305275 
L 217.969849 -196.668788 
L 219.401005 -197.0231 
L 220.832161 -197.368326 
L 222.263317 -197.704587 
L 223.694472 -198.031999 
L 225.125628 -198.35068 
L 226.556784 -198.660749 
L 227.98794 -198.962324 
L 229.419095 -199.255522 
L 230.850251 -199.540461 
L 232.281407 -199.81726 
L 233.712563 -200.086037 
L 235.143719 -200.346908 
L 236.574874 -200.599993 
L 238.00603 -200.84541 
L 239.437186 -201.083275 
L 240.868342 -201.313709 
L 242.299497 -201.536827 
L 243.730653 -201.752748 
L 245.161809 -201.961591 
L 246.592965 -202.163473 
L 248.024121 -202.358513 
L 249.455276 -202.546827 
L 250.886432 -202.728535 
L 252.317588 -202.903754 
L 253.748744 -203.072602 
L 255.179899 -203.235197 
L 256.611055 -203.391657 
L 258.042211 -203.5421 
L 259.473367 -203.686644 
L 260.904523 -203.825407 
L 262.335678 -203.958507 
L 263.766834 -204.086063 
L 265.19799 -204.208191 
L 266.629146 -204.32501 
L 268.060302 -204.436638 
L 269.491457 -204.543193 
L 270.922613 -204.644792 
L 272.353769 -204.741555 
L 273.784925 -204.833599 
L 275.21608 -204.921041 
L 276.647236 -205.004 
L 278.078392 -205.082594 
L 279.509548 -205.15694 
L 280.940704 -205.227158 
L 282.371859 -205.293364 
L 283.803015 -205.355676 
L 285.234171 -205.414214 
L 286.665327 -205.469094 
L 288.096482 -205.520434 
L 289.527638 -205.568353 
L 290.958794 -205.612969 
L 292.38995 -205.6544 
L 293.821106 -205.692762 
L 295.252261 -205.728176 
L 296.683417 -205.760758 
L 298.114573 -205.790626 
L 299.545729 -205.817899 
L 300.976884 -205.842694 
L 302.40804 -205.86513 
L 303.839196 -205.885324 
L 305.270352 -205.903395 
L 306.701508 -205.91946 
L 308.132663 -205.933637 
L 309.563819 -205.946044 
L 310.994975 -205.9568 
L 312.426131 -205.966022 
L 313.857286 -205.973828 
L 315.288442 -205.980337 
L 316.719598 -205.985666 
L 318.150754 -205.989932 
L 319.58191 -205.993256 
L 321.013065 -205.995753 
L 322.444221 -205.997542 
L 323.875377 -205.998742 
L 325.306533 -205.999469 
L 326.737688 -205.999843 
L 328.168844 -205.99998 
L 329.6 -206 
L 329.6 -206 
L 329.6 -206 
L 328.168844 -206 
L 326.737688 -206 
L 325.306533 -206 
L 323.875377 -206 
L 322.444221 -206 
L 321.013065 -206 
L 319.58191 -206 
L 318.150754 -206 
L 316.719598 -206 
L 315.288442 -206 
L 313.857286 -206 
L 312.426131 -206 
L 310.994975 -206 
L 309.563819 -206 
L 308.132663 -206 
L 306.701508 -206 
L 305.270352 -206 
L 303.839196 -206 
L 302.40804 -206 
L 300.976884 -206 
L 299.545729 -206 
L 298.114573 -206 
L 296.683417 -206 
L 295.252261 -206 
L 293.821106 -206 
L 292.38995 -206 
L 290.958794 -206 
L 289.527638 -206 
L 288.096482 -206 
L 286.665327 -206 
L 285.234171 -206 
L 283.803015 -206 
L 282.371859 -206 
L 280.940704 -206 
L 279.509548 -206 
L 278.078392 -206 
L 276.647236 -206 
L 275.21608 -206 
L 273.784925 -206 
L 272.353769 -206 
L 270.922613 -206 
L 269.491457 -206 
L 268.060302 -206 
L 266.629146 -206 
L 265.19799 -206 
L 263.766834 -206 
L 262.335678 -206 
L 260.904523 -206 
L 259.473367 -206 
L 258.042211 -206 
L 256.611055 -206 
L 255.179899 -206 
L 253.748744 -206 
L 252.317588 -206 
L 250.886432 -206 
L 249.455276 -206 
L 248.024121 -206 
L 246.592965 -206 
L 245.161809 -206 
L 243.730653 -206 
L 242.299497 -206 
L 240.868342 -206 
L 239.437186 -206 
L 238.00603 -206 
L 236.574874 -206 
L 235.143719 -206 
L 233.712563 -206 
L 232.281407 -206 
L 230.850251 -206 
L 229.419095 -206 
L 227.98794 -206 
L 226.556784 -206 
L 225.125628 -206 
L 223.694472 -206 
L 222.263317 -206 
L 220.832161 -206 
L 219.401005 -206 
L 217.969849 -206 
L 216.538693 -206 
L 215.107538 -206 
L 213.676382 -206 
L 212.245226 -206 
L 210.81407 -206 
L 209.382915 -206 
L 207.951759 -206 
L 206.520603 -206 
L 205.089447 -206 
L 203.658291 -206 
L 202.227136 -206 
L 200.79598 -206 
L 199.364824 -206 
L 197.933668 -206 
L 196.502513 -206 
L 195.071357 -206 
L 193.640201 -206 
L 192.209045 -206 
L 190.777889 -206 
L 189.346734 -206 
L 187.915578 -206 
L 186.484422 -206 
L 185.053266 -206 
L 183.622111 -206 
L 182.190955 -206 
L 180.759799 -206 
L 179.328643 -206 
L 177.897487 -206 
L 176.466332 -206 
L 175.035176 -206 
L 173.60402 -206 
L 172.172864 -206 
L 170.741709 -206 
L 169.310553 -206 
L 167.879397 -206 
L 166.448241 -206 
L 165.017085 -206 
L 163.58593 -206 
L 162.154774 -206 
L 160.723618 -206 
L 159.292462 -206 
L 157.861307 -206 
L 156.430151 -206 
L 154.998995 -206 
L 153.567839 -206 
L 152.136683 -206 
L 150.705528 -206 
L 149.274372 -206 
L 147.843216 -206 
L 146.41206 -206 
L 144.980905 -206 
L 143.549749 -206 
L 142.118593 -206 
L 140.687437 -206 
L 139.256281 -206 
L 137.825126 -206 
L 136.39397 -206 
L 134.962814 -206 
L 133.531658 -206 
L 132.100503 -206 
L 130.669347 -206 
L 129.238191 -206 
L 127.807035 -206 
L 126.375879 -206 
L 124.944724 -206 
L 123.513568 -206 
L 122.082412 -206 
L 120.651256 -206 
L 119.220101 -206 
L 117.788945 -206 
L 116.357789 -206 
L 114.926633 -206 
L 113.495477 -206 
L 112.064322 -206 
L 110.633166 -206 
L 109.20201 -206 
L 107.770854 -206 
L 106.339698 -206 
L 104.908543 -206 
L 103.477387 -206 
L 102.046231 -206 
L 100.615075 -206 
L 99.18392 -206 
L 97.752764 -206 
L 96.321608 -206 
L 94.890452 -206 
L 93.459296 -206 
L 92.028141 -206 
L 90.596985 -206 
L 89.165829 -206 
L 87.734673 -206 
L 86.303518 -206 
L 84.872362 -206 
L 83.441206 -206 
L 82.01005 -206 
L 80.578894 -206 
L 79.147739 -206 
L 77.716583 -206 
L 76.285427 -206 
L 74.854271 -206 
L 73.423116 -206 
L 71.99196 -206 
L 70.560804 -206 
L 69.129648 -206 
L 67.698492 -206 
L 66.267337 -206 
L 64.836181 -206 
L 63.405025 -206 
L 61.973869 -206 
L 60.542714 -206 
L 59.111558 -206 
L 57.680402 -206 
L 56.249246 -206 
L 54.81809 -206 
L 53.386935 -206 
L 51.955779 -206 
L 50.524623 -206 
L 49.093467 -206 
L 47.662312 -206 
L 46.231156 -206 
L 44.8 -206 
z
"/>
    </defs>
    <g clip-path="url(#analisi1_lez40a_g2-p045a60f718)">
     <use xlink:href="#analisi1_lez40a_g2-m651d19fa94" x="0" y="400" style="fill: #7c4dff; fill-opacity: 0.15"/>
    </g>
   </g>
   <g id="analisi1_lez40a_g2-FillBetweenPolyCollection_2">
    <defs>
     <path id="analisi1_lez40a_g2-m26b2666cd9" d="M 329.6 -206 
L 329.6 -206 
L 331.031156 -206.00002 
L 332.462312 -206.000157 
L 333.893467 -206.000531 
L 335.324623 -206.001258 
L 336.755779 -206.002458 
L 338.186935 -206.004247 
L 339.61809 -206.006744 
L 341.049246 -206.010068 
L 342.480402 -206.014334 
L 343.911558 -206.019663 
L 345.342714 -206.026172 
L 346.773869 -206.033978 
L 348.205025 -206.0432 
L 349.636181 -206.053956 
L 351.067337 -206.066363 
L 352.498492 -206.08054 
L 353.929648 -206.096605 
L 355.360804 -206.114676 
L 356.79196 -206.13487 
L 358.223116 -206.157306 
L 359.654271 -206.182101 
L 361.085427 -206.209374 
L 362.516583 -206.239242 
L 363.947739 -206.271824 
L 365.378894 -206.307238 
L 366.81005 -206.3456 
L 368.241206 -206.387031 
L 369.672362 -206.431647 
L 371.103518 -206.479566 
L 372.534673 -206.530906 
L 373.965829 -206.585786 
L 375.396985 -206.644324 
L 376.828141 -206.706636 
L 378.259296 -206.772842 
L 379.690452 -206.84306 
L 381.121608 -206.917406 
L 382.552764 -206.996 
L 383.98392 -207.078959 
L 385.415075 -207.166401 
L 386.846231 -207.258445 
L 388.277387 -207.355208 
L 389.708543 -207.456807 
L 391.139698 -207.563362 
L 392.570854 -207.67499 
L 394.00201 -207.791809 
L 395.433166 -207.913937 
L 396.864322 -208.041493 
L 398.295477 -208.174593 
L 399.726633 -208.313356 
L 401.157789 -208.4579 
L 402.588945 -208.608343 
L 404.020101 -208.764803 
L 405.451256 -208.927398 
L 406.882412 -209.096246 
L 408.313568 -209.271465 
L 409.744724 -209.453173 
L 411.175879 -209.641487 
L 412.607035 -209.836527 
L 414.038191 -210.038409 
L 415.469347 -210.247252 
L 416.900503 -210.463173 
L 418.331658 -210.686291 
L 419.762814 -210.916725 
L 421.19397 -211.15459 
L 422.625126 -211.400007 
L 424.056281 -211.653092 
L 425.487437 -211.913963 
L 426.918593 -212.18274 
L 428.349749 -212.459539 
L 429.780905 -212.744478 
L 431.21206 -213.037676 
L 432.643216 -213.339251 
L 434.074372 -213.64932 
L 435.505528 -213.968001 
L 436.936683 -214.295413 
L 438.367839 -214.631674 
L 439.798995 -214.9769 
L 441.230151 -215.331212 
L 442.661307 -215.694725 
L 444.092462 -216.067559 
L 445.523618 -216.449831 
L 446.954774 -216.84166 
L 448.38593 -217.243163 
L 449.817085 -217.654458 
L 451.248241 -218.075664 
L 452.679397 -218.506897 
L 454.110553 -218.948277 
L 455.541709 -219.399921 
L 456.972864 -219.861948 
L 458.40402 -220.334474 
L 459.835176 -220.817618 
L 461.266332 -221.311499 
L 462.697487 -221.816234 
L 464.128643 -222.331941 
L 465.559799 -222.858737 
L 466.990955 -223.396742 
L 468.422111 -223.946073 
L 469.853266 -224.506848 
L 471.284422 -225.079185 
L 472.715578 -225.663202 
L 474.146734 -226.259016 
L 475.577889 -226.866747 
L 477.009045 -227.486511 
L 478.440201 -228.118428 
L 479.871357 -228.762614 
L 481.302513 -229.419188 
L 482.733668 -230.088267 
L 484.164824 -230.769971 
L 485.59598 -231.464416 
L 487.027136 -232.171721 
L 488.458291 -232.892004 
L 489.889447 -233.625382 
L 491.320603 -234.371975 
L 492.751759 -235.131898 
L 494.182915 -235.905272 
L 495.61407 -236.692213 
L 497.045226 -237.492839 
L 498.476382 -238.307269 
L 499.907538 -239.135621 
L 501.338693 -239.978012 
L 502.769849 -240.834561 
L 504.201005 -241.705385 
L 505.632161 -242.590603 
L 507.063317 -243.490332 
L 508.494472 -244.404691 
L 509.925628 -245.333796 
L 511.356784 -246.277768 
L 512.78794 -247.236722 
L 514.219095 -248.210778 
L 515.650251 -249.200054 
L 517.081407 -250.204666 
L 518.512563 -251.224734 
L 519.943719 -252.260375 
L 521.374874 -253.311708 
L 522.80603 -254.37885 
L 524.237186 -255.461918 
L 525.668342 -256.561032 
L 527.099497 -257.676309 
L 528.530653 -258.807868 
L 529.961809 -259.955825 
L 531.392965 -261.1203 
L 532.824121 -262.301409 
L 534.255276 -263.499272 
L 535.686432 -264.714005 
L 537.117588 -265.945728 
L 538.548744 -267.194557 
L 539.979899 -268.460612 
L 541.411055 -269.744009 
L 542.842211 -271.044868 
L 544.273367 -272.363305 
L 545.704523 -273.699439 
L 547.135678 -275.053388 
L 548.566834 -276.42527 
L 549.99799 -277.815203 
L 551.429146 -279.223305 
L 552.860302 -280.649693 
L 554.291457 -282.094486 
L 555.722613 -283.557802 
L 557.153769 -285.039758 
L 558.584925 -286.540474 
L 560.01608 -288.060065 
L 561.447236 -289.598652 
L 562.878392 -291.156351 
L 564.309548 -292.733281 
L 565.740704 -294.329559 
L 567.171859 -295.945304 
L 568.603015 -297.580634 
L 570.034171 -299.235666 
L 571.465327 -300.910518 
L 572.896482 -302.605309 
L 574.327638 -304.320157 
L 575.758794 -306.055179 
L 577.18995 -307.810493 
L 578.621106 -309.586218 
L 580.052261 -311.382471 
L 581.483417 -313.19937 
L 582.914573 -315.037034 
L 584.345729 -316.89558 
L 585.776884 -318.775127 
L 587.20804 -320.675791 
L 588.639196 -322.597692 
L 590.070352 -324.540948 
L 591.501508 -326.505675 
L 592.932663 -328.491993 
L 594.363819 -330.500018 
L 595.794975 -332.52987 
L 597.226131 -334.581667 
L 598.657286 -336.655525 
L 600.088442 -338.751563 
L 601.519598 -340.869899 
L 602.950754 -343.010652 
L 604.38191 -345.173938 
L 605.813065 -347.359877 
L 607.244221 -349.568585 
L 608.675377 -351.800182 
L 610.106533 -354.054784 
L 611.537688 -356.33251 
L 612.968844 -358.633478 
L 614.4 -360.957806 
L 614.4 -206 
L 614.4 -206 
L 612.968844 -206 
L 611.537688 -206 
L 610.106533 -206 
L 608.675377 -206 
L 607.244221 -206 
L 605.813065 -206 
L 604.38191 -206 
L 602.950754 -206 
L 601.519598 -206 
L 600.088442 -206 
L 598.657286 -206 
L 597.226131 -206 
L 595.794975 -206 
L 594.363819 -206 
L 592.932663 -206 
L 591.501508 -206 
L 590.070352 -206 
L 588.639196 -206 
L 587.20804 -206 
L 585.776884 -206 
L 584.345729 -206 
L 582.914573 -206 
L 581.483417 -206 
L 580.052261 -206 
L 578.621106 -206 
L 577.18995 -206 
L 575.758794 -206 
L 574.327638 -206 
L 572.896482 -206 
L 571.465327 -206 
L 570.034171 -206 
L 568.603015 -206 
L 567.171859 -206 
L 565.740704 -206 
L 564.309548 -206 
L 562.878392 -206 
L 561.447236 -206 
L 560.01608 -206 
L 558.584925 -206 
L 557.153769 -206 
L 555.722613 -206 
L 554.291457 -206 
L 552.860302 -206 
L 551.429146 -206 
L 549.99799 -206 
L 548.566834 -206 
L 547.135678 -206 
L 545.704523 -206 
L 544.273367 -206 
L 542.842211 -206 
L 541.411055 -206 
L 539.979899 -206 
L 538.548744 -206 
L 537.117588 -206 
L 535.686432 -206 
L 534.255276 -206 
L 532.824121 -206 
L 531.392965 -206 
L 529.961809 -206 
L 528.530653 -206 
L 527.099497 -206 
L 525.668342 -206 
L 524.237186 -206 
L 522.80603 -206 
L 521.374874 -206 
L 519.943719 -206 
L 518.512563 -206 
L 517.081407 -206 
L 515.650251 -206 
L 514.219095 -206 
L 512.78794 -206 
L 511.356784 -206 
L 509.925628 -206 
L 508.494472 -206 
L 507.063317 -206 
L 505.632161 -206 
L 504.201005 -206 
L 502.769849 -206 
L 501.338693 -206 
L 499.907538 -206 
L 498.476382 -206 
L 497.045226 -206 
L 495.61407 -206 
L 494.182915 -206 
L 492.751759 -206 
L 491.320603 -206 
L 489.889447 -206 
L 488.458291 -206 
L 487.027136 -206 
L 485.59598 -206 
L 484.164824 -206 
L 482.733668 -206 
L 481.302513 -206 
L 479.871357 -206 
L 478.440201 -206 
L 477.009045 -206 
L 475.577889 -206 
L 474.146734 -206 
L 472.715578 -206 
L 471.284422 -206 
L 469.853266 -206 
L 468.422111 -206 
L 466.990955 -206 
L 465.559799 -206 
L 464.128643 -206 
L 462.697487 -206 
L 461.266332 -206 
L 459.835176 -206 
L 458.40402 -206 
L 456.972864 -206 
L 455.541709 -206 
L 454.110553 -206 
L 452.679397 -206 
L 451.248241 -206 
L 449.817085 -206 
L 448.38593 -206 
L 446.954774 -206 
L 445.523618 -206 
L 444.092462 -206 
L 442.661307 -206 
L 441.230151 -206 
L 439.798995 -206 
L 438.367839 -206 
L 436.936683 -206 
L 435.505528 -206 
L 434.074372 -206 
L 432.643216 -206 
L 431.21206 -206 
L 429.780905 -206 
L 428.349749 -206 
L 426.918593 -206 
L 425.487437 -206 
L 424.056281 -206 
L 422.625126 -206 
L 421.19397 -206 
L 419.762814 -206 
L 418.331658 -206 
L 416.900503 -206 
L 415.469347 -206 
L 414.038191 -206 
L 412.607035 -206 
L 411.175879 -206 
L 409.744724 -206 
L 408.313568 -206 
L 406.882412 -206 
L 405.451256 -206 
L 404.020101 -206 
L 402.588945 -206 
L 401.157789 -206 
L 399.726633 -206 
L 398.295477 -206 
L 396.864322 -206 
L 395.433166 -206 
L 394.00201 -206 
L 392.570854 -206 
L 391.139698 -206 
L 389.708543 -206 
L 388.277387 -206 
L 386.846231 -206 
L 385.415075 -206 
L 383.98392 -206 
L 382.552764 -206 
L 381.121608 -206 
L 379.690452 -206 
L 378.259296 -206 
L 376.828141 -206 
L 375.396985 -206 
L 373.965829 -206 
L 372.534673 -206 
L 371.103518 -206 
L 369.672362 -206 
L 368.241206 -206 
L 366.81005 -206 
L 365.378894 -206 
L 363.947739 -206 
L 362.516583 -206 
L 361.085427 -206 
L 359.654271 -206 
L 358.223116 -206 
L 356.79196 -206 
L 355.360804 -206 
L 353.929648 -206 
L 352.498492 -206 
L 351.067337 -206 
L 349.636181 -206 
L 348.205025 -206 
L 346.773869 -206 
L 345.342714 -206 
L 343.911558 -206 
L 342.480402 -206 
L 341.049246 -206 
L 339.61809 -206 
L 338.186935 -206 
L 336.755779 -206 
L 335.324623 -206 
L 333.893467 -206 
L 332.462312 -206 
L 331.031156 -206 
L 329.6 -206 
z
"/>
    </defs>
    <g clip-path="url(#analisi1_lez40a_g2-p045a60f718)">
     <use xlink:href="#analisi1_lez40a_g2-m26b2666cd9" x="0" y="400" style="fill: #7c4dff; fill-opacity: 0.15"/>
    </g>
   </g>
   <g id="analisi1_lez40a_g2-matplotlib.axis_1">
    <g id="analisi1_lez40a_g2-xtick_1">
     <g id="analisi1_lez40a_g2-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez40a_g2-p045a60f718)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g2-line2d_2">
      <defs>
       <path id="analisi1_lez40a_g2-m1265a540fd" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez40a_g2-m1265a540fd" x="44.8" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g2-text_1">
      <!-- -2 -->
      <g style="fill: currentColor" transform="translate(39.316328 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez40a_g2-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez40a_g2-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-15" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g2-xtick_2">
     <g id="analisi1_lez40a_g2-line2d_3">
      <path d="M 187.2 364 
L 187.2 24 
" clip-path="url(#analisi1_lez40a_g2-p045a60f718)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g2-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez40a_g2-m1265a540fd" x="187.2" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g2-text_2">
      <!-- -1 -->
      <g style="fill: currentColor" transform="translate(181.716328 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez40a_g2-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-14" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g2-xtick_3">
     <g id="analisi1_lez40a_g2-line2d_5">
      <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez40a_g2-p045a60f718)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g2-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez40a_g2-m1265a540fd" x="329.6" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g2-text_3">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(326.100625 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez40a_g2-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g2-xtick_4">
     <g id="analisi1_lez40a_g2-line2d_7">
      <path d="M 472 364 
L 472 24 
" clip-path="url(#analisi1_lez40a_g2-p045a60f718)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g2-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez40a_g2-m1265a540fd" x="472" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g2-text_4">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(468.500625 208.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g2-xtick_5">
     <g id="analisi1_lez40a_g2-line2d_9">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez40a_g2-p045a60f718)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g2-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez40a_g2-m1265a540fd" x="614.4" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g2-text_5">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(610.900625 208.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-15"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez40a_g2-matplotlib.axis_2">
    <g id="analisi1_lez40a_g2-ytick_1">
     <g id="analisi1_lez40a_g2-line2d_11">
      <path d="M 44.8 310.218355 
L 614.4 310.218355 
" clip-path="url(#analisi1_lez40a_g2-p045a60f718)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g2-line2d_12">
      <defs>
       <path id="analisi1_lez40a_g2-m36b451276f" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez40a_g2-m36b451276f" x="329.6" y="310.218355" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g2-text_6">
      <!-- -6 -->
      <g style="fill: currentColor" transform="translate(312.132656 314.397066) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez40a_g2-DejaVuSans-19" d="M 2113 2584 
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
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-19" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g2-ytick_2">
     <g id="analisi1_lez40a_g2-line2d_13">
      <path d="M 44.8 252.109177 
L 614.4 252.109177 
" clip-path="url(#analisi1_lez40a_g2-p045a60f718)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g2-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez40a_g2-m36b451276f" x="329.6" y="252.109177" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g2-text_7">
      <!-- -3 -->
      <g style="fill: currentColor" transform="translate(312.132656 256.287888) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez40a_g2-DejaVuSans-16" d="M 2597 2516 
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
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-16" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g2-ytick_3">
     <g id="analisi1_lez40a_g2-line2d_15">
      <path d="M 44.8 194 
L 614.4 194 
" clip-path="url(#analisi1_lez40a_g2-p045a60f718)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g2-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez40a_g2-m36b451276f" x="329.6" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g2-text_8">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(316.10125 198.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g2-ytick_4">
     <g id="analisi1_lez40a_g2-line2d_17">
      <path d="M 44.8 135.890823 
L 614.4 135.890823 
" clip-path="url(#analisi1_lez40a_g2-p045a60f718)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g2-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez40a_g2-m36b451276f" x="329.6" y="135.890823" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g2-text_9">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(316.10125 140.069534) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez40a_g2-ytick_5">
     <g id="analisi1_lez40a_g2-line2d_19">
      <path d="M 44.8 77.781645 
L 614.4 77.781645 
" clip-path="url(#analisi1_lez40a_g2-p045a60f718)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez40a_g2-line2d_20">
      <g>
       <use xlink:href="#analisi1_lez40a_g2-m36b451276f" x="329.6" y="77.781645" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez40a_g2-text_10">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(316.10125 81.960356) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-19"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez40a_g2-line2d_21">
    <defs>
     <path id="analisi1_lez40a_g2-mf82decdf71" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez40a_g2-mf82decdf71" x="614.4" y="194" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez40a_g2-line2d_22">
    <defs>
     <path id="analisi1_lez40a_g2-m30e2ed63cd" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez40a_g2-m30e2ed63cd" x="329.6" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez40a_g2-line2d_23">
    <path d="M 44.8 348.957806 
L 50.975813 339.094165 
L 57.151626 329.658236 
L 63.32744 320.640538 
L 69.503253 312.031593 
L 75.679066 303.821919 
L 81.854879 296.002035 
L 88.030692 288.562462 
L 94.206505 281.493718 
L 100.382319 274.786325 
L 106.558132 268.4308 
L 112.733945 262.417664 
L 118.909758 256.737437 
L 125.085571 251.380637 
L 131.261384 246.337785 
L 137.437198 241.5994 
L 143.613011 237.156001 
L 149.788824 232.998109 
L 155.964637 229.116243 
L 162.14045 225.500922 
L 168.316264 222.142666 
L 174.492077 219.031994 
L 180.66789 216.159427 
L 187.318766 213.321302 
L 193.969641 210.736484 
L 200.620517 208.393135 
L 207.271393 206.279413 
L 214.397331 204.256074 
L 221.523269 202.46818 
L 228.649208 200.90117 
L 236.250209 199.456744 
L 244.326272 198.159482 
L 252.402335 197.086072 
L 260.953461 196.169949 
L 269.97965 195.421599 
L 279.955963 194.82072 
L 290.882402 194.389331 
L 303.709091 194.116422 
L 320.33628 194.005333 
L 358.816347 193.83271 
L 371.643036 193.501488 
L 382.569475 193.003057 
L 392.545788 192.327009 
L 401.571977 191.499172 
L 410.123103 190.497687 
L 418.199166 189.33467 
L 425.800167 188.027984 
L 433.401168 186.4976 
L 440.527106 184.843984 
L 447.653044 182.96366 
L 454.778982 180.842064 
L 461.429858 178.63138 
L 468.080734 176.185995 
L 474.73161 173.494067 
L 480.907423 170.763313 
L 487.083236 167.800289 
L 493.259049 164.595515 
L 499.434862 161.13951 
L 505.610676 157.422793 
L 511.786489 153.435885 
L 517.962302 149.169305 
L 524.138115 144.613572 
L 530.313928 139.759206 
L 536.014679 135.004995 
L 541.71543 129.980793 
L 547.41618 124.679144 
L 553.116931 119.09259 
L 558.817681 113.213675 
L 564.518432 107.034943 
L 570.219183 100.548937 
L 575.919933 93.7482 
L 581.620684 86.625276 
L 587.796497 78.536547 
L 593.97231 70.051463 
L 600.148123 61.160546 
L 606.323937 51.854313 
L 612.49975 42.123285 
L 614.4 39.042194 
L 614.4 39.042194 
" clip-path="url(#analisi1_lez40a_g2-p045a60f718)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez40a_g2-patch_3">
    <path d="M 329.6 364 
L 329.6 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez40a_g2-patch_4">
    <path d="M 44.8 194 
L 614.4 194 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez40a_g2-legend_1">
    <g id="analisi1_lez40a_g2-line2d_24">
     <path d="M 54.7 40.39 
L 65.7 40.39 
L 76.7 40.39 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez40a_g2-text_11">
     <g style="fill: currentColor" transform="translate(85.5 44.24) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez40a_g2-DejaVuSans-Oblique-4b" d="M 3566 2113 
L 3156 0 
L 2578 0 
L 2988 2091 
Q 3016 2238 3031 2350 
Q 3047 2463 3047 2528 
Q 3047 2791 2881 2937 
Q 2716 3084 2419 3084 
Q 1956 3084 1617 2771 
Q 1278 2459 1178 1941 
L 800 0 
L 225 0 
L 1172 4863 
L 1747 4863 
L 1375 2950 
Q 1594 3244 1934 3414 
Q 2275 3584 2650 3584 
Q 3113 3584 3367 3334 
Q 3622 3084 3622 2631 
Q 3622 2519 3608 2391 
Q 3594 2263 3566 2113 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez40a_g2-DejaVuSans-b" d="M 1984 4856 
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
       <path id="analisi1_lez40a_g2-DejaVuSans-Oblique-5b" d="M 3841 3500 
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
       <path id="analisi1_lez40a_g2-DejaVuSans-c" d="M 513 4856 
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
       <path id="analisi1_lez40a_g2-DejaVuSans-20" d="M 678 2906 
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
      <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-Oblique-4b" transform="translate(0 0.746875)"/>
      <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-b" transform="translate(63.378906 0.746875)"/>
      <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-Oblique-5b" transform="translate(102.392578 0.746875)"/>
      <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-c" transform="translate(161.572266 0.746875)"/>
      <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-20" transform="translate(220.068359 0.746875)"/>
      <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-Oblique-5b" transform="translate(323.339844 0.746875)"/>
      <use xlink:href="#analisi1_lez40a_g2-DejaVuSans-16" transform="translate(386.985677 42.046875) scale(0.7)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez40a_g2-p045a60f718">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>`,
        formulas: [
          { label: "Funzione pari", latex: "\\int_{-a}^a h(x)\\,dx = 2 \\int_0^a h(x)\\,dx" },
          { label: "Funzione dispari", latex: "\\int_{-a}^a h(x)\\,dx = 0" }
        ]
      },
      {
        id: "s40-parti",
        type: "section",
        title: "Integrazione per parti",
        icon: "🧩",
        content: `<p>Il metodo di integrazione per parti discende direttamente dalla <strong>formula per la derivata del prodotto</strong> di due funzioni.</p>`,
        subsections: [
          {
            subtitle: "Teorema (formula di integrazione per parti)",
            content: `<p>Siano $h, g \\colon I \\to \\R$ due funzioni derivabili con derivata continua su un intervallo $I$ (cioè $h, g \\in C^1(I)$). Allora</p>
<p>$$\\int h'(x) g(x)\\,dx = h(x) g(x) - \\int h(x) g'(x)\\,dx.$$</p>`
          },
          {
            subtitle: "Dimostrazione",
            content: `<p>Dalla regola di Leibniz per la derivata del prodotto:</p>
<p>$$(h(x) g(x))' = h'(x) g(x) + h(x) g'(x).$$</p>
<p>Isolando il termine $h'(x) g(x)$:</p>
<p>$$h'(x) g(x) = (h(x) g(x))' - h(x) g'(x).$$</p>
<p>Integrando entrambi i membri rispetto a $x$:</p>
<p>$$\\int h'(x) g(x)\\,dx = \\int (h(x) g(x))'\\,dx - \\int h(x) g'(x)\\,dx.$$</p>
<p>Poiché una primitiva di $(h(x) g(x))'$ è banalmente $h(x) g(x)$, otteniamo</p>
<p>$$\\int h'(x) g(x)\\,dx = h(x) g(x) - \\int h(x) g'(x)\\,dx. \\qquad \\blacksquare$$</p>`
          },
          {
            subtitle: "Osservazione — scelta del fattore finito e del fattore differenziale",
            content: `<p>Nell'applicazione pratica della formula</p>
<p>$$\\int \\underbrace{g(x)}_{\\text{f. finito}} \\cdot \\underbrace{h'(x)\\,dx}_{\\text{f. differenziale}} = g(x) h(x) - \\int g'(x) h(x)\\,dx,$$</p>
<p>l'obiettivo è scegliere come:</p>
<ul>
<li><strong>fattore differenziale</strong> $h'(x)$: una quantità di cui sia <em>immediato</em> calcolare una primitiva $h(x)$;</li>
<li><strong>fattore finito</strong> $g(x)$: una quantità la cui derivata $g'(x)$ <em>semplifichi</em> l'integrale rimanente.</li>
</ul>`
          }
        ],
        formulas: [
          { label: "Integrazione per parti", latex: "\\int h'(x) g(x)\\,dx = h(x) g(x) - \\int h(x) g'(x)\\,dx" },
          { label: "Regola di Leibniz (origine)", latex: "(h(x) g(x))' = h'(x) g(x) + h(x) g'(x)" }
        ]
      },
      {
        id: "s40-es-xex",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale per parti elementare",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int x e^x\\,dx.$$</p>`,
        steps: [
          `Scegliamo i fattori:
<p>$$\\begin{aligned} g(x) &= x \\ (\\text{da derivare}) \\Rightarrow g'(x) = 1, \\\\ h'(x) &= e^x \\ (\\text{da integrare}) \\Rightarrow h(x) = e^x. \\end{aligned}$$</p>`,
          `Applichiamo la formula di integrazione per parti:
<p>$$\\begin{aligned} \\int x e^x\\,dx &= g(x) h(x) - \\int g'(x) h(x)\\,dx \\\\ &= x e^x - \\int 1 \\cdot e^x\\,dx \\\\ &= x e^x - e^x + c. \\end{aligned}$$</p>`
        ]
      },
      {
        id: "s40-es-x2ex",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrazione per parti ripetuta",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int x^2 e^x\\,dx.$$</p>`,
        steps: [
          `Scegliamo i fattori per la prima integrazione per parti:
<p>$$\\begin{aligned} g(x) &= x^2 \\Rightarrow g'(x) = 2x, \\\\ h'(x) &= e^x \\Rightarrow h(x) = e^x. \\end{aligned}$$</p>`,
          `Applicando la formula:
<p>$$\\int x^2 e^x\\,dx = x^2 e^x - \\int 2x e^x\\,dx = x^2 e^x - 2 \\int x e^x\\,dx.$$</p>`,
          `L'integrale $\\int x e^x\\,dx$ è stato calcolato nell'esercizio precedente; sostituendo il risultato:
<p>$$\\begin{aligned} \\int x^2 e^x\\,dx &= x^2 e^x - 2 (x e^x - e^x) + c \\\\ &= x^2 e^x - 2x e^x + 2e^x + c. \\end{aligned}$$</p>`
        ]
      },
      {
        id: "s40-es-log",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrazione del logaritmo naturale con il fattore 1",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int \\log(x)\\,dx.$$</p>`,
        steps: [
          `Riconosciamo la presenza <strong>implicita del fattore $1$</strong> davanti alla funzione:
<p>$$\\int \\log(x)\\,dx = \\int 1 \\cdot \\log(x)\\,dx.$$</p>`,
          `Scegliamo:
<p>$$\\begin{aligned} g(x) &= \\log(x) \\Rightarrow g'(x) = \\frac{1}{x}, \\\\ h'(x) &= 1 \\Rightarrow h(x) = x. \\end{aligned}$$</p>`,
          `Applichiamo la formula di integrazione per parti:
<p>$$\\begin{aligned} \\int 1 \\cdot \\log(x)\\,dx &= x \\log(x) - \\int x \\cdot \\frac{1}{x}\\,dx \\\\ &= x \\log(x) - \\int 1\\,dx \\\\ &= x \\log(x) - x + c. \\end{aligned}$$</p>`
        ]
      },
      {
        id: "s40-es-cos2",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale ciclico per parti: $\\cos^2(x)$",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int \\cos^2(x)\\,dx.$$</p>`,
        steps: [
          `Riscriviamo il prodotto:
<p>$$\\int \\cos^2(x)\\,dx = \\int \\cos(x) \\cdot \\cos(x)\\,dx.$$</p>`,
          `Scegliamo:
<p>$$\\begin{aligned} g(x) &= \\cos(x) \\Rightarrow g'(x) = -\\sin(x), \\\\ h'(x) &= \\cos(x) \\Rightarrow h(x) = \\sin(x). \\end{aligned}$$</p>`,
          `Applichiamo la formula per parti:
<p>$$\\begin{aligned} \\int \\cos^2(x)\\,dx &= \\sin(x) \\cos(x) - \\int \\sin(x)(-\\sin(x))\\,dx \\\\ &= \\sin(x) \\cos(x) + \\int \\sin^2(x)\\,dx. \\end{aligned}$$</p>`,
          `Utilizziamo la relazione fondamentale della trigonometria $\\sin^2(x) = 1 - \\cos^2(x)$:
<p>$$\\begin{aligned} \\int \\cos^2(x)\\,dx &= \\sin(x) \\cos(x) + \\int (1 - \\cos^2(x))\\,dx \\\\ &= \\sin(x) \\cos(x) + \\int 1\\,dx - \\int \\cos^2(x)\\,dx \\\\ &= \\sin(x) \\cos(x) + x - \\int \\cos^2(x)\\,dx. \\end{aligned}$$</p>`,
          `Portiamo l'integrale a primo membro, ricavando un'<strong>equazione algebrica</strong> nell'incognita $\\int \\cos^2(x)\\,dx$:
<p>$$2 \\int \\cos^2(x)\\,dx = \\sin(x) \\cos(x) + x + c,$$</p>
da cui, dividendo per $2$:
<p>$$\\int \\cos^2(x)\\,dx = \\frac{\\sin(x) \\cos(x) + x}{2} + c.$$</p>`
        ]
      },
      {
        id: "s40-alert-estremi",
        type: "alert_box",
        title: "Trappola d'esame: gli estremi vanno cambiati",
        icon: "⚠️",
        content: `<p>Quando si usa la sostituzione in un <strong>integrale definito</strong>, cambiando variabile <strong>si devono cambiare anche gli estremi</strong>: $x = \\alpha \\Rightarrow s = g(\\alpha)$ e $x = \\beta \\Rightarrow s = g(\\beta)$. Scrivere $\\int_1^2 \\sin(2x)\\,dx = \\frac{1}{2}\\int_1^2 \\sin(s)\\,ds$ è <strong>sbagliato</strong>: gli estremi corretti sono $2$ e $4$.</p>
<p>In alternativa si può calcolare l'indefinito, tornare alla variabile $x$ e solo allora valutare agli estremi originali. Le due strade sono equivalenti, ma non vanno mescolate.</p>`
      },
      {
        id: "s40-note-dominio",
        type: "note_box",
        title: "Nota: le primitive si scrivono su un intervallo",
        icon: "📝",
        content: `<p>La definizione di primitiva è data <strong>su un intervallo</strong> $I$. Quando l'integranda ha dominio disconnesso (ad esempio $\\frac{1}{2x+3}$, non definita in $x = -3/2$, oppure $\\tan(x)$, non definita dove $\\cos(x) = 0$), la scrittura $F(x) + c$ con <em>una sola</em> costante descrive le primitive solo su <strong>ciascun intervallo massimale separatamente</strong>: su intervalli diversi le costanti possono essere diverse.</p>
<p>Allo stesso modo, prima di sostituire conviene sempre esplicitare il dominio: per $\\int \\frac{x}{\\sqrt{1-x^4}}\\,dx$ serve $1 - x^4 \\gt 0$, cioè $-1 \\lt x \\lt 1$.</p>`
      },
      {
        id: "s40-integrazione-esercizi",
        type: "integrazione_box",
        title: "Integrazione — non detto dal docente",
        content: `<p>Esercizi sui contenuti di questa lezione, generati dal verificatore e non svolti dal docente. Le soluzioni sono nel box sotto ogni traccia.</p>`
      },
      {
        id: "s40-ex-teoria1",
        type: "esercizio",
        title: "Teoria 1",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Enunciare la formula di integrazione per parti per l'integrale indefinito, precisando le ipotesi su $h$ e $g$, e dimostrarla a partire dalla regola di derivazione del prodotto.</p>`,
        solution: `<p><strong>Passo 1 — Ipotesi e tesi.</strong> Sia $I \\subseteq \\R$ un intervallo e siano $h, g \\colon I \\to \\R$ derivabili con derivata continua, cioè $h, g \\in C^1(I)$. La tesi è</p>
<p>$$\\int h'(x)g(x)\\,dx = h(x)g(x) - \\int h(x)g'(x)\\,dx.$$</p>
<p><strong>Passo 2 — Regola di Leibniz.</strong> Per ogni $x \\in I$ vale</p>
<p>$$(h(x)g(x))' = h'(x)g(x) + h(x)g'(x);$$</p>
<p>isolando il primo addendo si ottiene</p>
<p>$$h'(x)g(x) = (h(x)g(x))' - h(x)g'(x).$$</p>
<p><strong>Passo 3 — Esistenza delle primitive.</strong> Le funzioni $h'g$ e $hg'$ sono continue su $I$ (prodotti di funzioni continue), quindi ammettono primitiva su $I$.</p>
<p><strong>Passo 4 — Integrazione dei due membri.</strong></p>
<p>$$\\int h'(x)g(x)\\,dx = \\int (h(x)g(x))'\\,dx - \\int h(x)g'(x)\\,dx.$$</p>
<p>Poiché una primitiva di $(hg)'$ è $hg$, si conclude</p>
<p>$$\\int h'(x)g(x)\\,dx = h(x)g(x) - \\int h(x)g'(x)\\,dx,$$</p>
<p>uguaglianza fra <em>insiemi</em> di primitive, cioè a meno di costanti additive.</p>
<p><strong>Passo 5 — Versione per l'integrale definito.</strong> Per $[a,b] \\subseteq I$ la formula diventa</p>
<p>$$\\int_a^b h'(x)g(x)\\,dx = \\left[h(x)g(x)\\right]_a^b - \\int_a^b h(x)g'(x)\\,dx.$$</p>`
      },
      {
        id: "s40-ex-teoria2",
        type: "esercizio",
        title: "Teoria 2",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Enunciare e dimostrare la proposizione sull'integrale di una funzione continua e dispari su un intervallo simmetrico $[-a,a]$, con $a \\gt 0$.</p>`,
        solution: `<p><strong>Passo 1 — Enunciato.</strong> Se $h \\colon [-a,a] \\to \\R$ è continua e dispari, cioè $h(-x) = -h(x)$ per ogni $x \\in [-a,a]$, allora</p>
<p>$$\\int_{-a}^{a} h(x)\\,dx = 0.$$</p>
<p><strong>Passo 2 — Additività rispetto al dominio.</strong></p>
<p>$$\\int_{-a}^{a} h(x)\\,dx = \\int_{-a}^{0} h(x)\\,dx + \\int_{0}^{a} h(x)\\,dx.$$</p>
<p><strong>Passo 3 — Sostituzione nel primo integrale.</strong> Poniamo $s = -x$, cioè $x = -s$ con $dx = -ds$; gli estremi si trasformano come $x = -a \\Rightarrow s = a$ e $x = 0 \\Rightarrow s = 0$, dunque</p>
<p>$$\\int_{-a}^{0} h(x)\\,dx = \\int_{a}^{0} h(-s)(-ds) = -\\int_{a}^{0} h(-s)\\,ds = \\int_{0}^{a} h(-s)\\,ds.$$</p>
<p><strong>Passo 4 — Uso della disparità.</strong> Essendo $h$ dispari, $h(-s) = -h(s)$, quindi</p>
<p>$$\\int_{-a}^{0} h(x)\\,dx = -\\int_{0}^{a} h(s)\\,ds.$$</p>
<p><strong>Passo 5 — Somma dei contributi.</strong></p>
<p>$$\\int_{-a}^{a} h(x)\\,dx = -\\int_{0}^{a} h(s)\\,ds + \\int_{0}^{a} h(x)\\,dx = 0.$$</p>
<p>Geometricamente, le aree sottese sui due semintervalli hanno lo stesso valore assoluto e segni opposti, quindi si cancellano.</p>`
      },
      {
        id: "s40-ex-teoria3",
        type: "esercizio",
        title: "Teoria 3",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Enunciare il teorema di integrazione per sostituzione per l'integrale definito, specificando tutte le ipotesi, e spiegare perché non si richiede che $g$ sia invertibile.</p>`,
        solution: `<p><strong>Passo 1 — Enunciato.</strong> Siano $I \\subseteq \\R$ un intervallo, $g \\in C^1(I)$, $J = g(I)$ (che è un intervallo, essendo $g$ continua su un intervallo) e $h \\colon J \\to \\R$ continua, con $F$ primitiva di $h$ su $J$, cioè $F'(s) = h(s)$ per ogni $s \\in J$. Allora, per ogni $\\alpha, \\beta \\in I$,</p>
<p>$$\\int_{\\alpha}^{\\beta} h(g(x))g'(x)\\,dx = \\int_{g(\\alpha)}^{g(\\beta)} h(s)\\,ds = F(g(\\beta)) - F(g(\\alpha)).$$</p>
<p><strong>Passo 2 — Idea della dimostrazione.</strong> La funzione composta $F \\circ g$ è derivabile su $I$ e per la regola della catena</p>
<p>$$(F \\circ g)'(x) = F'(g(x))g'(x) = h(g(x))g'(x),$$</p>
<p>cioè $F \\circ g$ è una primitiva dell'integranda. Applicando la formula fondamentale del calcolo si ottiene</p>
<p>$$\\left[F(g(x))\\right]_{\\alpha}^{\\beta} = F(g(\\beta)) - F(g(\\alpha)),$$</p>
<p>che coincide con $\\int_{g(\\alpha)}^{g(\\beta)} h(s)\\,ds$.</p>
<p><strong>Passo 3 — Perché non serve l'invertibilità di $g$.</strong> La dimostrazione usa <em>solo</em> la derivazione della funzione composta e il teorema fondamentale: non occorre mai esprimere $x$ in funzione di $s$. Inoltre, nell'integrale definito, cambiando gli estremi in $g(\\alpha)$ e $g(\\beta)$ non occorre affatto ritornare alla variabile iniziale.</p>
<p><strong>Passo 4 — Dove serve invece l'invertibilità: la sostituzione inversa.</strong> Quando si pone $x = \\varphi(s)$ (come in $x = \\sin t$) e al termine si deve tornare alla variabile originaria tramite $s = \\varphi^{-1}(x)$, occorre <strong>scegliere un intervallo sul quale $\\varphi$ sia invertibile</strong>. La condizione $\\varphi'(s) \\neq 0$ è una <em>condizione sufficiente</em> comoda (garantisce stretta monotonia e quindi invertibilità, con inversa derivabile), ma non è necessaria: una funzione strettamente monotona e invertibile può avere derivata nulla in qualche punto — si pensi a $\\varphi(s) = s^3$, invertibile su $\\R$ con $\\varphi'(0) = 0$.</p>`
      },
      {
        id: "s40-ex-scritto1",
        type: "esercizio",
        title: "Scritto 1",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare con il metodo di sostituzione l'integrale indefinito $\\int \\frac{\\log(x)}{x}\\,dx$ per $x \\gt 0$ e, successivamente, l'integrale definito $\\int_1^e \\frac{\\log(x)}{x}\\,dx$.</p>`,
        solution: `<p><strong>Passo 1 — Scelta della sostituzione.</strong> Poniamo $s = g(x) = \\log(x)$, con $g \\in C^1((0,+\\infty))$ e</p>
<p>$$ds = \\frac{1}{x}\\,dx.$$</p>
<p>L'integranda è esattamente della forma $h(g(x))g'(x)$ con $h(s) = s$.</p>
<p><strong>Passo 2 — Integrale indefinito.</strong></p>
<p>$$\\int \\frac{\\log(x)}{x}\\,dx = \\int s\\,ds = \\frac{s^2}{2} + c = \\frac{\\log^2(x)}{2} + c, \\qquad x \\gt 0.$$</p>
<p><strong>Passo 3 — Verifica per derivazione.</strong></p>
<p>$$\\frac{d}{dx}\\left(\\frac{\\log^2(x)}{2}\\right) = \\frac{2\\log(x)}{2}\\cdot\\frac{1}{x} = \\frac{\\log(x)}{x}.$$</p>
<p><strong>Passo 4 — Integrale definito con cambio degli estremi.</strong> $x = 1 \\Rightarrow s = \\log(1) = 0$ e $x = e \\Rightarrow s = \\log(e) = 1$, quindi</p>
<p>$$\\int_1^e \\frac{\\log(x)}{x}\\,dx = \\int_0^1 s\\,ds = \\left[\\frac{s^2}{2}\\right]_0^1 = \\frac{1}{2}.$$</p>
<p><strong>Passo 5 — Controllo alternativo (barra di valutazione).</strong></p>
<p>$$\\left[\\frac{\\log^2(x)}{2}\\right]_1^e = \\frac{1}{2} - 0 = \\frac{1}{2}.$$</p>`
      },
      {
        id: "s40-ex-scritto2",
        type: "esercizio",
        title: "Scritto 2",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare $\\int x^2 \\log(x)\\,dx$ per $x \\gt 0$ con il metodo di integrazione per parti e verificare il risultato per derivazione.</p>`,
        solution: `<p><strong>Passo 1 — Scelta dei fattori.</strong> Prendiamo come fattore finito $g(x) = \\log(x)$ (da derivare), perché la sua derivata semplifica l'integrale, e come fattore differenziale $h'(x) = x^2$ (da integrare):</p>
<p>$$g'(x) = \\frac{1}{x}, \\qquad h(x) = \\frac{x^3}{3}.$$</p>
<p>Entrambe sono di classe $C^1$ su $(0,+\\infty)$.</p>
<p><strong>Passo 2 — Applicazione della formula.</strong></p>
<p>$$\\begin{aligned} \\int x^2\\log(x)\\,dx &= \\frac{x^3}{3}\\log(x) - \\int \\frac{x^3}{3}\\cdot\\frac{1}{x}\\,dx \\\\ &= \\frac{x^3}{3}\\log(x) - \\frac{1}{3}\\int x^2\\,dx \\\\ &= \\frac{x^3}{3}\\log(x) - \\frac{x^3}{9} + c. \\end{aligned}$$</p>
<p><strong>Passo 3 — Verifica per derivazione.</strong></p>
<p>$$\\frac{d}{dx}\\left(\\frac{x^3}{3}\\log(x) - \\frac{x^3}{9}\\right) = x^2\\log(x) + \\frac{x^3}{3}\\cdot\\frac{1}{x} - \\frac{3x^2}{9} = x^2\\log(x) + \\frac{x^2}{3} - \\frac{x^2}{3} = x^2\\log(x),$$</p>
<p>come richiesto.</p>
<p><strong>Passo 4 — Perché l'altra scelta sarebbe sconveniente.</strong> La scelta opposta ($g(x) = x^2$ da derivare e $h'(x) = \\log(x)$ da integrare) richiederebbe di conoscere già una primitiva del logaritmo e lascerebbe un integrale più complicato.</p>`
      },
      {
        id: "s40-ex-scritto3",
        type: "esercizio",
        title: "Scritto 3",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare $\\int_{-1}^{1}\\left(x^3\\cos(x) + \\frac{x^2}{1+x^6}\\right)dx$ sfruttando le simmetrie dell'integranda e una sostituzione opportuna.</p>`,
        solution: `<p><strong>Passo 1 — Continuità e linearità.</strong> L'integranda è continua su $[-1,1]$: il denominatore soddisfa $1+x^6 \\ge 1 \\gt 0$ e dunque non si annulla mai. Per linearità</p>
<p>$$\\int_{-1}^{1}\\left(x^3\\cos(x) + \\frac{x^2}{1+x^6}\\right)dx = \\int_{-1}^{1} x^3\\cos(x)\\,dx + \\int_{-1}^{1} \\frac{x^2}{1+x^6}\\,dx.$$</p>
<p><strong>Passo 2 — Primo addendo: termine dispari.</strong> Posto $u(x) = x^3\\cos(x)$,</p>
<p>$$u(-x) = (-x)^3\\cos(-x) = -x^3\\cos(x) = -u(x),$$</p>
<p>dunque $u$ è dispari (prodotto di una funzione dispari per una pari). Poiché $[-1,1]$ è simmetrico rispetto all'origine, per la proposizione sulle funzioni dispari</p>
<p>$$\\int_{-1}^{1} x^3\\cos(x)\\,dx = 0.$$</p>
<p><strong>Passo 3 — Secondo addendo: termine pari.</strong> Posto $v(x) = \\frac{x^2}{1+x^6}$,</p>
<p>$$v(-x) = \\frac{x^2}{1+x^6} = v(x),$$</p>
<p>quindi $v$ è pari e</p>
<p>$$\\int_{-1}^{1} v(x)\\,dx = 2\\int_0^1 \\frac{x^2}{1+x^6}\\,dx.$$</p>
<p><strong>Passo 4 — Sostituzione.</strong> Osservando che $x^6 = (x^3)^2$, poniamo $s = x^3$, da cui $ds = 3x^2\\,dx$, cioè $x^2\\,dx = \\frac{ds}{3}$, con estremi $x = 0 \\Rightarrow s = 0$ e $x = 1 \\Rightarrow s = 1$:</p>
<p>$$2\\int_0^1 \\frac{x^2}{1+(x^3)^2}\\,dx = \\frac{2}{3}\\int_0^1 \\frac{ds}{1+s^2} = \\frac{2}{3}\\left[\\arctan(s)\\right]_0^1 = \\frac{2}{3}\\cdot\\frac{\\pi}{4} = \\frac{\\pi}{6}.$$</p>
<p><strong>Passo 5 — Conclusione.</strong></p>
<p>$$\\int_{-1}^{1}\\left(x^3\\cos(x) + \\frac{x^2}{1+x^6}\\right)dx = 0 + \\frac{\\pi}{6} = \\frac{\\pi}{6}.$$</p>`
      },
      {
        id: "s40-oral",
        type: "oral_box",
        title: "Domande tipiche dell'orale",
        icon: "🎤",
        content: `<p>Gli snodi più richiesti di questa lezione sono tre: la <strong>dimostrazione</strong> della formula di sostituzione a partire dalla regola della catena, la <strong>dimostrazione</strong> della formula per parti a partire dalla regola di Leibniz, e le due proposizioni sulle <strong>simmetrie</strong> con la sostituzione $s = -x$.</p>
<p>Una domanda ricorrente è: <em>perché nel teorema di sostituzione non si chiede che $g$ sia invertibile?</em> La risposta sta tutta nella struttura della dimostrazione: si deriva $F \\circ g$ e si applica la formula fondamentale, senza mai esprimere $x$ in funzione di $s$.</p>`
      }
    ],

    oral_cards: [
      {
        type: "definizione",
        front: "Che cos'è una primitiva e che cos'è l'integrale indefinito?",
        back: "Sia $h \\colon I \\to \\R$ definita su un <strong>intervallo</strong> $I$. Una funzione derivabile $F \\colon I \\to \\R$ è una primitiva di $h$ su $I$ se $F'(x) = h(x)$ per ogni $x \\in I$. L'integrale indefinito $\\int h(x)\\,dx = F(x) + c$, con $c \\in \\R$, rappresenta la totalità delle primitive di $h$."
      },
      {
        type: "formula",
        front: "Enuncia la formula fondamentale del calcolo integrale.",
        back: "Se $h \\colon [a,b] \\to \\R$ è continua e $F$ è una <em>qualunque</em> primitiva di $h$ su $[a,b]$, allora $\\int_a^b h(x)\\,dx = F(b) - F(a) = \\left[F(x)\\right]_a^b$. La costante additiva si elide sempre nella differenza, quindi la scelta della primitiva è irrilevante."
      },
      {
        type: "dimostrazione",
        front: "Enuncia e dimostra il teorema di integrazione per sostituzione.",
        back: "Ipotesi: $I$ intervallo, $g \\in C^1(I)$, $J = g(I)$, $h \\colon J \\to \\R$ continua con primitiva $F \\in C^1(J)$. Tesi: $\\int h(g(x))g'(x)\\,dx = F(g(x)) + c$ e, per $\\alpha, \\beta \\in I$, $\\int_\\alpha^\\beta h(g(x))g'(x)\\,dx = \\int_{g(\\alpha)}^{g(\\beta)} h(s)\\,ds$.<br>Dimostrazione: per la regola della catena $(F \\circ g)'(x) = F'(g(x))g'(x) = h(g(x))g'(x)$, dunque $F \\circ g$ è primitiva dell'integranda. Per il teorema fondamentale $\\int_\\alpha^\\beta h(g(x))g'(x)\\,dx = \\left[F(g(x))\\right]_\\alpha^\\beta = F(g(\\beta)) - F(g(\\alpha))$, che è anche il valore di $\\int_{g(\\alpha)}^{g(\\beta)} h(s)\\,ds$."
      },
      {
        type: "domanda",
        front: "Perché nel teorema di integrazione per sostituzione non si richiede che $g$ sia invertibile?",
        back: "Perché la dimostrazione usa soltanto la derivazione della funzione composta e il teorema fondamentale: non si deve mai esprimere $x$ in funzione di $s$. L'invertibilità serve solo nella sostituzione <em>inversa</em>, quando si pone $x = \\varphi(s)$ e alla fine bisogna tornare alla variabile originaria con $s = \\varphi^{-1}(x)$ (come per $x = \\sin t$): in quel caso si sceglie un intervallo su cui $\\varphi$ sia invertibile. Nell'integrale definito, cambiando gli estremi in $g(\\alpha)$ e $g(\\beta)$, non occorre affatto ritornare alla variabile iniziale."
      },
      {
        type: "dimostrazione",
        front: "Enuncia e dimostra la formula di integrazione per parti.",
        back: "Ipotesi: $h, g \\in C^1(I)$ su un intervallo $I$. Tesi: $\\int h'(x)g(x)\\,dx = h(x)g(x) - \\int h(x)g'(x)\\,dx$.<br>Dimostrazione: dalla regola di Leibniz $(hg)' = h'g + hg'$, da cui $h'g = (hg)' - hg'$. Integrando entrambi i membri e osservando che una primitiva di $(hg)'$ è $hg$, si ottiene la tesi."
      },
      {
        type: "domanda",
        front: "Come si scelgono il fattore finito e il fattore differenziale nell'integrazione per parti?",
        back: "Si sceglie come <strong>fattore differenziale</strong> $h'(x)$ una quantità di cui sia immediato calcolare una primitiva $h(x)$, e come <strong>fattore finito</strong> $g(x)$ una quantità la cui derivata $g'(x)$ semplifichi l'integrale rimanente. Esempio: in $\\int x^2\\log(x)\\,dx$ conviene derivare $\\log(x)$ e integrare $x^2$."
      },
      {
        type: "dimostrazione",
        front: "Dimostra che l'integrale di una funzione continua e dispari su $[-a,a]$ è nullo.",
        back: "Si spezza $\\int_{-a}^a h = \\int_{-a}^0 h + \\int_0^a h$. Nel primo si pone $s = -x$, $dx = -ds$, con $x = -a \\Rightarrow s = a$ e $x = 0 \\Rightarrow s = 0$: $\\int_{-a}^0 h(x)\\,dx = \\int_a^0 h(-s)(-ds) = \\int_0^a h(-s)\\,ds$. Essendo $h$ dispari, $h(-s) = -h(s)$, quindi $\\int_{-a}^0 h = -\\int_0^a h$. Sommando i due contributi si ottiene $0$."
      },
      {
        type: "formula",
        front: "Che cosa vale $\\int_{-a}^a h(x)\\,dx$ se $h$ è continua e pari?",
        back: "Vale $\\int_{-a}^a h(x)\\,dx = 2\\int_0^a h(x)\\,dx$. Si dimostra con la stessa sostituzione $s = -x$: poiché $h(-s) = h(s)$, l'integrale su $[-a,0]$ coincide con quello su $[0,a]$."
      },
      {
        type: "tranello",
        front: "Qual è l'errore più comune nell'applicare la sostituzione a un integrale definito?",
        back: "Dimenticare di <strong>cambiare gli estremi</strong>. Con $s = g(x)$ i nuovi estremi sono $g(\\alpha)$ e $g(\\beta)$: ad esempio $\\int_1^2 \\sin(2x)\\,dx = \\frac{1}{2}\\int_2^4 \\sin(s)\\,ds$, non $\\frac{1}{2}\\int_1^2 \\sin(s)\\,ds$. In alternativa si calcola l'indefinito, si torna alla variabile $x$ e solo allora si valuta agli estremi originali — ma le due strade non vanno mescolate."
      },
      {
        type: "tranello",
        front: "Perché scrivere $\\int \\frac{1}{2x+3}\\,dx = \\frac{1}{2}\\log|2x+3| + c$ con una sola costante è impreciso?",
        back: "Perché il dominio dell'integranda è <strong>disconnesso</strong>: manca il punto $x = -3/2$. La formula vale separatamente su $\\left(-\\infty,-\\frac{3}{2}\\right)$ e su $\\left(-\\frac{3}{2},+\\infty\\right)$, con costanti additive eventualmente diverse sui due intervalli. La nozione di primitiva è definita su un intervallo."
      },
      {
        type: "domanda",
        front: "Come si calcola $\\int \\cos^2(x)\\,dx$ per parti?",
        back: "Si scrive $\\int \\cos(x)\\cos(x)\\,dx$ con $g(x) = \\cos(x)$ (da derivare) e $h'(x) = \\cos(x)$ (da integrare), ottenendo $\\sin(x)\\cos(x) + \\int \\sin^2(x)\\,dx$. Usando $\\sin^2 = 1 - \\cos^2$ si arriva a $\\int \\cos^2 = \\sin(x)\\cos(x) + x - \\int \\cos^2$: l'integrale <em>ricompare</em> e si tratta come incognita algebrica. Risolvendo: $\\int \\cos^2(x)\\,dx = \\frac{\\sin(x)\\cos(x) + x}{2} + c$."
      },
      {
        type: "domanda",
        front: "Come si integra $\\log(x)$?",
        back: "Si riconosce il fattore $1$ implicito: $\\int \\log(x)\\,dx = \\int 1 \\cdot \\log(x)\\,dx$. Con $g(x) = \\log(x)$ (da derivare, $g' = 1/x$) e $h'(x) = 1$ (da integrare, $h = x$) si ottiene $x\\log(x) - \\int x \\cdot \\frac{1}{x}\\,dx = x\\log(x) - x + c$."
      },
      {
        type: "formula",
        front: "Quanto vale $\\int \\tan(x)\\,dx$ e su quale insieme?",
        back: "$\\int \\tan(x)\\,dx = -\\log|\\cos(x)| + c$, valida <strong>su ogni intervallo in cui $\\cos(x) \\neq 0$</strong>. Si ottiene scrivendo $\\tan = \\frac{\\sin}{\\cos}$ e ponendo $s = \\cos(x)$, da cui $\\sin(x)\\,dx = -ds$ e quindi $-\\int \\frac{ds}{s} = -\\log|s| + c$."
      }
    ]
};

