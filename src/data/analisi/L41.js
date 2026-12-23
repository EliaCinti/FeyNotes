const LESSON = {
    id: "L41", date: "Lezione 44 — 16 Dic 2026",
    title: "Integrali impropri: campioni notevoli e criteri di convergenza",
    abstract: "Analisi dei principali integrali impropri campione (potenze all'infinito e al finito, esponenziali, logaritmi), definizione di integrabilità impropria in presenza di più singolarità, e criteri di convergenza per funzioni a segno definitivamente costante: confronto e confronto asintotico.",

    sections: [
      {
        id: "s44-campioni-potenze",
        type: "section",
        title: "Integrali campioni di potenze",
        icon: "📐",
        content: `<p>Nello studio della convergenza degli integrali impropri è fondamentale disporre di una <strong>famiglia di funzioni di riferimento</strong> di cui si conosca a priori il comportamento. Le potenze $1/x^\\alpha$ sono il primo e più importante di questi campioni.</p>`,
        subsections: [
          {
            subtitle: "Proposizione — Integrali campioni di potenze",
            content: `<p>Si hanno i seguenti comportamenti notevoli al variare del parametro reale $\\alpha$.</p>
<p><strong>All'infinito:</strong></p>
<p>$$\\int_1^{+\\infty} \\frac{1}{x^\\alpha} \\, dx = \\begin{cases} \\text{converge}, & \\text{se } \\alpha \\gt 1, \\\\ \\text{diverge a } +\\infty, & \\text{se } \\alpha \\le 1. \\end{cases}$$</p>
<p><strong>Nell'origine:</strong></p>
<p>$$\\int_0^1 \\frac{1}{x^\\alpha} \\, dx = \\begin{cases} \\text{converge}, & \\text{se } \\alpha \\lt 1, \\\\ \\text{diverge a } +\\infty, & \\text{se } \\alpha \\ge 1. \\end{cases}$$</p>`
          },
          {
            subtitle: "Osservazione — Come memorizzare i due campioni",
            content: `<p>Le due condizioni sono <em>opposte</em> e questo non è un caso: all'infinito la convergenza richiede che la funzione si schiacci <em>rapidamente</em> verso zero, quindi serve un esponente grande ($\\alpha \\gt 1$); vicino all'origine la convergenza richiede invece che la funzione esploda <em>lentamente</em>, quindi serve un esponente piccolo ($\\alpha \\lt 1$).</p>
<p>Il valore $\\alpha = 1$ è il <strong>caso critico</strong> e in entrambe le situazioni produce divergenza, poiché la primitiva $\\log x$ è illimitata sia per $x \\to +\\infty$ sia per $x \\to 0^+$.</p>`
          }
        ],
        formulas: [
          { label: "Campione all'infinito", latex: "\\int_1^{+\\infty} \\frac{dx}{x^\\alpha} \\ \\text{converge} \\iff \\alpha \\gt 1" },
          { label: "Campione nell'origine", latex: "\\int_0^1 \\frac{dx}{x^\\alpha} \\ \\text{converge} \\iff \\alpha \\lt 1" }
        ]
      },
      {
        id: "s44-cambi-variabile",
        type: "section",
        title: "Cambiamenti di variabile: traslazioni e riflessioni",
        icon: "🔁",
        content: `<p>Tramite opportuni cambiamenti di variabile, i comportamenti dei campioni si estendono immediatamente a intervalli traslati o riflessi rispetto all'origine.</p>`,
        subsections: [
          {
            subtitle: "Esempio — Riflessione $t = -x$",
            content: `<p>Consideriamo l'integrale</p>
<p>$$\\int_{-1}^0 \\frac{1}{(-x)^\\alpha} \\, dx.$$</p>
<p>Effettuando la sostituzione $t = -x$, da cui $dt = -dx$ (ossia $dx = -dt$), per $x = -1$ si ha $t = 1$ e per $x = 0$ si ha $t = 0$. Pertanto</p>
<p>$$\\int_{-1}^0 \\frac{1}{(-x)^\\alpha} \\, dx = \\int_1^0 \\frac{1}{t^\\alpha} (-dt) = \\int_0^1 \\frac{1}{t^\\alpha} \\, dt.$$</p>
<p>Il segno meno differenziale <strong>inverte gli estremi di integrazione</strong>, riconducendo l'espressione al campione nell'origine. Di conseguenza</p>
<p>$$\\int_{-1}^0 \\frac{1}{(-x)^\\alpha} \\, dx = \\begin{cases} \\text{converge}, & \\text{se } \\alpha \\lt 1, \\\\ \\text{diverge a } +\\infty, & \\text{se } \\alpha \\ge 1. \\end{cases}$$</p>
<p>Analogamente, per l'intervallo illimitato a sinistra la stessa sostituzione $t = -x$ fornisce</p>
<p>$$\\int_{-\\infty}^0 \\frac{1}{(-x)^\\alpha} \\, dx = \\int_0^{+\\infty} \\frac{1}{t^\\alpha} \\, dt.$$</p>
<p>Se ci limitiamo a studiare il comportamento <em>relativamente al solo estremo</em> $-\\infty$, cioè se integriamo su una semiretta che non si avvicina all'origine, ad esempio $(-\\infty, -1]$, ritroviamo esattamente il campione all'infinito:</p>
<p>$$\\int_{-\\infty}^{-1} \\frac{1}{(-x)^\\alpha} \\, dx = \\begin{cases} \\text{converge}, & \\text{se } \\alpha \\gt 1, \\\\ \\text{diverge a } +\\infty, & \\text{se } \\alpha \\le 1. \\end{cases}$$</p>`
          },
          {
            subtitle: "Osservazione — Il campione su tutta la semiretta diverge sempre",
            content: `<p>L'integrale $\\int_0^{+\\infty} \\frac{1}{t^\\alpha} \\, dt$ comparso nell'esempio precedente presenta <em>due</em> punti problematici: l'estremo $t = 0$ (dove la funzione è illimitata se $\\alpha \\gt 0$) e l'estremo $t = +\\infty$. Per la definizione che verrà data nella sezione successiva, esso converge se e solo se convergono separatamente</p>
<p>$$\\int_0^1 \\frac{1}{t^\\alpha} \\, dt \\qquad \\text{e} \\qquad \\int_1^{+\\infty} \\frac{1}{t^\\alpha} \\, dt.$$</p>
<p>Il primo richiede $\\alpha \\lt 1$, il secondo richiede $\\alpha \\gt 1$: le due condizioni sono <strong>incompatibili</strong>. Pertanto</p>
<p>$$\\int_0^{+\\infty} \\frac{1}{t^\\alpha} \\, dt = +\\infty \\qquad \\text{per ogni } \\alpha \\in \\mathbb{R},$$</p>
<p>e allo stesso modo $\\int_{-\\infty}^0 \\frac{1}{(-x)^\\alpha} \\, dx = +\\infty$ per ogni $\\alpha$. Questo mostra perché, in presenza di più singolarità, sia indispensabile <strong>spezzare l'intervallo e studiare ciascun estremo separatamente</strong>.</p>`
          },
          {
            subtitle: "Esempio — Traslazione $t = x - 1$",
            content: `<p>Consideriamo una singolarità nell'estremo sinistro di un intervallo limitato, ad esempio</p>
<p>$$\\int_1^2 \\frac{1}{(x-1)^\\alpha} \\, dx.$$</p>
<p>Ponendo $t = x - 1$ si ha $dt = dx$; per $x = 1$ risulta $t = 0$, mentre per $x = 2$ risulta $t = 1$. L'integrale diventa</p>
<p>$$\\int_0^1 \\frac{1}{t^\\alpha} \\, dt = \\begin{cases} \\text{converge}, & \\text{se } \\alpha \\lt 1, \\\\ \\text{diverge a } +\\infty, & \\text{se } \\alpha \\ge 1. \\end{cases}$$</p>`
          },
          {
            subtitle: "Proposizione — Campioni con singolarità in un punto al finito",
            content: `<p>Sia $x_0 \\in \\mathbb{R}$. Allora:</p>
<p><strong>Singolarità nell'estremo inferiore</strong> ($x \\to x_0^+$ con $b \\gt x_0$):</p>
<p>$$\\int_{x_0}^b \\frac{1}{(x-x_0)^\\alpha} \\, dx = \\begin{cases} \\text{converge}, & \\text{se } \\alpha \\lt 1, \\\\ \\text{diverge a } +\\infty, & \\text{se } \\alpha \\ge 1. \\end{cases}$$</p>
<p><strong>Singolarità nell'estremo superiore</strong> ($x \\to x_0^-$ con $a \\lt x_0$):</p>
<p>$$\\int_a^{x_0} \\frac{1}{(x_0-x)^\\alpha} \\, dx = \\begin{cases} \\text{converge}, & \\text{se } \\alpha \\lt 1, \\\\ \\text{diverge a } +\\infty, & \\text{se } \\alpha \\ge 1. \\end{cases}$$</p>
<p>In entrambi i casi la dimostrazione consiste nella <strong>sostituzione lineare</strong> $t = x - x_0$ (rispettivamente $t = x_0 - x$), che riconduce l'integrale al campione $\\int_0^{c} t^{-\\alpha} \\, dt$ con $c \\gt 0$.</p>`
          }
        ]
      },
      {
        id: "s44-esponenziali",
        type: "section",
        title: "Campione esponenziale all'infinito",
        icon: "📉",
        content: `<p>Un altro campione fondamentale è dato dalla funzione esponenziale su una semiretta illimitata.</p>`,
        subsections: [
          {
            subtitle: "Esempio — Calcolo del campione esponenziale",
            content: `<p>Studiamo</p>
<p>$$\\int_0^{+\\infty} e^{-ax} \\, dx$$</p>
<p>al variare del parametro reale $a$. Applichiamo la definizione con il limite per $\\omega \\to +\\infty$:</p>
<p>$$\\int_0^{+\\infty} e^{-ax} \\, dx = \\lim_{\\omega \\to +\\infty} \\int_0^\\omega e^{-ax} \\, dx.$$</p>
<p>Assumendo inizialmente $a \\neq 0$, una primitiva immediata è $-\\frac{1}{a} e^{-ax}$:</p>
<p>$$\\int_0^\\omega e^{-ax} \\, dx = \\left[ \\frac{e^{-ax}}{-a} \\right]_0^\\omega = -\\frac{e^{-a\\omega}}{a} - \\left( -\\frac{1}{a} \\right) = \\frac{1}{a} - \\frac{e^{-a\\omega}}{a}.$$</p>
<p>Passando al limite per $\\omega \\to +\\infty$:</p>
<p>$$\\lim_{\\omega \\to +\\infty} \\left( \\frac{1}{a} - \\frac{e^{-a\\omega}}{a} \\right) = \\begin{cases} \\dfrac{1}{a}, & \\text{se } a \\gt 0 \\quad (-a\\omega \\to -\\infty \\Rightarrow e^{-a\\omega} \\to 0), \\\\[2mm] +\\infty, & \\text{se } a \\lt 0 \\quad (-a\\omega \\to +\\infty \\Rightarrow e^{-a\\omega} \\to +\\infty). \\end{cases}$$</p>
<p>Per $a = 0$ l'integrando è costantemente pari a $1$, e $\\int_0^\\omega 1 \\, dx = \\omega \\to +\\infty$.</p>`
          },
          {
            subtitle: "Proposizione — Campione esponenziale",
            content: `<p>Per ogni $a \\in \\mathbb{R}$ vale</p>
<p>$$\\int_0^{+\\infty} e^{-ax} \\, dx = \\begin{cases} \\dfrac{1}{a} \\lt +\\infty, & \\text{se } a \\gt 0, \\\\[2mm] +\\infty, & \\text{se } a \\le 0. \\end{cases}$$</p>
<p>In particolare l'integrale converge <strong>se e solo se</strong> $a \\gt 0$, ossia se e solo se l'esponenziale è <em>decrescente</em> e infinitesimo all'infinito.</p>`
          }
        ],
        formulas: [
          { label: "Campione esponenziale", latex: "\\int_0^{+\\infty} e^{-ax}\\,dx = \\frac{1}{a} \\quad (a \\gt 0)" }
        ]
      },
      {
        id: "s44-logaritmici",
        type: "section",
        title: "Campioni logaritmici",
        icon: "🪵",
        content: `<p>I campioni logaritmici si riconducono per sostituzione ai campioni di potenze, sfruttando il fatto che $\\frac{1}{x}$ è la derivata di $\\log x$.</p>`,
        subsections: [
          {
            subtitle: "Esempio — Campione logaritmico all'infinito",
            content: `<p>Consideriamo integrali della forma</p>
<p>$$\\int_2^{+\\infty} \\frac{1}{x \\log^\\alpha(x)} \\, dx.$$</p>
<p>Eseguiamo la sostituzione $u = \\log x$, da cui $du = \\frac{1}{x} \\, dx$. Quando $x = 2$ la nuova variabile vale $u = \\log 2 \\gt 0$; quando $x \\to +\\infty$ si ha $u \\to +\\infty$. Riscrivendo l'integrale:</p>
<p>$$\\int_2^{+\\infty} \\frac{1}{x \\log^\\alpha(x)} \\, dx = \\int_2^{+\\infty} \\frac{1}{\\log^\\alpha(x)} \\cdot \\frac{1}{x} \\, dx = \\int_{\\log 2}^{+\\infty} \\frac{1}{u^\\alpha} \\, du.$$</p>
<p>Poiché l'estremo inferiore $\\log 2$ è <strong>strettamente positivo</strong>, l'integrale ottenuto è esattamente un campione all'infinito nella variabile $u$: la singolarità in $u = 0$ non viene mai raggiunta e l'unico estremo problematico è $u = +\\infty$.</p>`
          },
          {
            subtitle: "Esempio — Campione logaritmico nell'origine",
            content: `<p>Un analogo comportamento si riscontra vicino allo zero per la funzione $\\frac{1}{x (-\\log x)^\\alpha}$:</p>
<p>$$\\int_0^{1/2} \\frac{1}{x (-\\log x)^\\alpha} \\, dx.$$</p>
<p>Posto $u = -\\log x$, si ha $du = -\\frac{1}{x} \\, dx$. Per $x = 1/2$ si ha $u = -\\log(1/2) = \\log 2$; per $x \\to 0^+$ si ha $u \\to +\\infty$. L'inversione degli estremi dovuta al segno meno restituisce</p>
<p>$$\\int_0^{1/2} \\frac{1}{x (-\\log x)^\\alpha} \\, dx = \\int_{\\log 2}^{+\\infty} \\frac{1}{u^\\alpha} \\, du.$$</p>
<p>Anche in questo caso ci si riconduce al campione di potenze all'infinito.</p>`
          },
          {
            subtitle: "Proposizione — Campioni logaritmici",
            content: `<p>Per ogni $\\alpha \\in \\mathbb{R}$ si ha</p>
<p>$$\\int_2^{+\\infty} \\frac{1}{x \\log^\\alpha(x)} \\, dx = \\int_0^{1/2} \\frac{1}{x (-\\log x)^\\alpha} \\, dx = \\begin{cases} \\text{converge}, & \\text{se } \\alpha \\gt 1, \\\\ \\text{diverge a } +\\infty, & \\text{se } \\alpha \\le 1. \\end{cases}$$</p>`
          },
          {
            subtitle: "Osservazione — I logaritmi stanno «tra» le potenze",
            content: `<p>Si noti che il fattore $\\frac{1}{x}$ è esattamente la derivata di $\\log x$: è questo che rende possibile la sostituzione e che colloca i campioni logaritmici <em>tra</em> i campioni di potenze. Infatti, se $\\alpha \\gt 0$, $\\frac{1}{x\\log^\\alpha x}$ tende a zero più lentamente di $\\frac{1}{x^\\beta}$ per ogni $\\beta \\gt 1$, ma più rapidamente di $\\frac{1}{x}$ (per $\\alpha \\le 0$ si ha invece $\\frac{1}{x\\log^\\alpha x} \\ge \\frac{1}{x}$ definitivamente): la soglia di convergenza si sposta dunque dall'esponente della potenza a quello del logaritmo.</p>`
          }
        ],
        formulas: [
          { label: "Campione logaritmico", latex: "\\int_2^{+\\infty} \\frac{dx}{x \\log^\\alpha x} \\ \\text{converge} \\iff \\alpha \\gt 1" }
        ]
      },
      {
        id: "s44-singolarita-multiple",
        type: "section",
        title: "Integrazione impropria con singolarità multiple",
        icon: "✂️",
        content: `<p>Spesso una funzione presenta comportamenti singolari in più di un punto dell'intervallo di integrazione, oppure agli estremi di un intervallo aperto o non limitato. In questi casi la definizione richiede di <strong>spezzare</strong> l'intervallo.</p>`,
        subsections: [
          {
            subtitle: "Definizione — Integrabilità in senso improprio su $(a,b)$",
            content: `<p>Sia $f \\colon (a, b) \\to \\mathbb{R}$, con $-\\infty \\le a \\lt b \\le +\\infty$, localmente integrabile secondo Riemann in $(a, b)$. La funzione $f$ si dice <strong>integrabile in senso improprio</strong> (abbreviato con <em>ISI</em>) in $(a, b)$ se, scelto un arbitrario punto intermedio $c \\in (a, b)$, $f$ risulta integrabile in senso improprio sia in $(a, c]$ sia in $[c, b)$. In tal caso si pone</p>
<p>$$\\int_a^b f(x) \\, dx = \\int_a^c f(x) \\, dx + \\int_c^b f(x) \\, dx.$$</p>`
          },
          {
            subtitle: "Osservazione — Indipendenza dalla scelta di $c$",
            content: `<p>La definizione è <strong>ben posta</strong>: se $c' \\in (a,b)$ è un altro punto intermedio, gli integrali su $(a,c']$ e $[c',b)$ differiscono da quelli su $(a,c]$ e $[c,b)$ per il solo integrale <em>proprio</em> $\\int_c^{c'} f(x)\\,dx$, che è un numero reale finito. Dunque né la convergenza né il valore finale dipendono dalla scelta di $c$.</p>
<figure class="figura" data-id="analisi1_lez44a_g1"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez44a_g1-figure_1">
  <g id="analisi1_lez44a_g1-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez44a_g1-axes_1">
   <g id="analisi1_lez44a_g1-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez44a_g1-matplotlib.axis_1">
    <g id="analisi1_lez44a_g1-xtick_1">
     <g id="analisi1_lez44a_g1-line2d_1">
      <path d="M 104.757895 364 
L 104.757895 24 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g1-line2d_2">
      <defs>
       <path id="analisi1_lez44a_g1-m4c37b21bb5" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez44a_g1-m4c37b21bb5" x="104.757895" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g1-text_1">
      <!-- 1.25 -->
      <g style="fill: currentColor" transform="translate(92.511801 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g1-DejaVuSans-14" d="M 794 531 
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
        <path id="analisi1_lez44a_g1-DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez44a_g1-DejaVuSans-15" d="M 1228 531 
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
        <path id="analisi1_lez44a_g1-DejaVuSans-18" d="M 691 4666 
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
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-14"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-15" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-18" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g1-xtick_2">
     <g id="analisi1_lez44a_g1-line2d_3">
      <path d="M 179.705263 364 
L 179.705263 24 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g1-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez44a_g1-m4c37b21bb5" x="179.705263" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g1-text_2">
      <!-- 1.5 -->
      <g style="fill: currentColor" transform="translate(170.958544 378.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-14"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-18" transform="translate(95.40625 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g1-xtick_3">
     <g id="analisi1_lez44a_g1-line2d_5">
      <path d="M 254.652632 364 
L 254.652632 24 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g1-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez44a_g1-m4c37b21bb5" x="254.652632" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g1-text_3">
      <!-- 1.75 -->
      <g style="fill: currentColor" transform="translate(242.406538 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g1-DejaVuSans-1a" d="M 525 4666 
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
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-14"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-1a" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-18" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g1-xtick_4">
     <g id="analisi1_lez44a_g1-line2d_7">
      <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g1-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez44a_g1-m4c37b21bb5" x="329.6" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g1-text_4">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(326.100625 378.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g1-xtick_5">
     <g id="analisi1_lez44a_g1-line2d_9">
      <path d="M 404.547368 364 
L 404.547368 24 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g1-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez44a_g1-m4c37b21bb5" x="404.547368" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g1-text_5">
      <!-- 2.25 -->
      <g style="fill: currentColor" transform="translate(392.301275 378.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-15"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-15" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-18" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g1-xtick_6">
     <g id="analisi1_lez44a_g1-line2d_11">
      <path d="M 479.494737 364 
L 479.494737 24 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g1-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez44a_g1-m4c37b21bb5" x="479.494737" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g1-text_6">
      <!-- 2.5 -->
      <g style="fill: currentColor" transform="translate(470.748018 378.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-15"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-18" transform="translate(95.40625 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g1-xtick_7">
     <g id="analisi1_lez44a_g1-line2d_13">
      <path d="M 554.442105 364 
L 554.442105 24 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g1-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez44a_g1-m4c37b21bb5" x="554.442105" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g1-text_7">
      <!-- 2.75 -->
      <g style="fill: currentColor" transform="translate(542.196012 378.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-15"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-1a" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-18" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez44a_g1-matplotlib.axis_2">
    <g id="analisi1_lez44a_g1-ytick_1">
     <g id="analisi1_lez44a_g1-line2d_15">
      <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g1-line2d_16">
      <defs>
       <path id="analisi1_lez44a_g1-m6760d17f49" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez44a_g1-m6760d17f49" x="44.8" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g1-text_8">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(31.30125 368.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g1-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g1-ytick_2">
     <g id="analisi1_lez44a_g1-line2d_17">
      <path d="M 44.8 321.5 
L 614.4 321.5 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g1-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez44a_g1-m6760d17f49" x="44.8" y="321.5" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g1-text_9">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(31.30125 325.678711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g1-ytick_3">
     <g id="analisi1_lez44a_g1-line2d_19">
      <path d="M 44.8 279 
L 614.4 279 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g1-line2d_20">
      <g>
       <use xlink:href="#analisi1_lez44a_g1-m6760d17f49" x="44.8" y="279" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g1-text_10">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(31.30125 283.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g1-ytick_4">
     <g id="analisi1_lez44a_g1-line2d_21">
      <path d="M 44.8 194 
L 614.4 194 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g1-line2d_22">
      <g>
       <use xlink:href="#analisi1_lez44a_g1-m6760d17f49" x="44.8" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g1-text_11">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(31.30125 198.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g1-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g1-ytick_5">
     <g id="analisi1_lez44a_g1-line2d_23">
      <path d="M 44.8 109 
L 614.4 109 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g1-line2d_24">
      <g>
       <use xlink:href="#analisi1_lez44a_g1-m6760d17f49" x="44.8" y="109" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g1-text_12">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(31.30125 113.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g1-DejaVuSans-19" d="M 2113 2584 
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
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-19"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g1-ytick_6">
     <g id="analisi1_lez44a_g1-line2d_25">
      <path d="M 44.8 24 
L 614.4 24 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g1-line2d_26">
      <g>
       <use xlink:href="#analisi1_lez44a_g1-m6760d17f49" x="44.8" y="24" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g1-text_13">
      <!-- 8 -->
      <g style="fill: currentColor" transform="translate(31.30125 28.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g1-DejaVuSans-1b" d="M 2034 2216 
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
       </defs>
       <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-1b"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez44a_g1-line2d_27">
    <defs>
     <path id="analisi1_lez44a_g1-m8cd4a6f9dc" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez44a_g1-m8cd4a6f9dc" x="614.4" y="364" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g1-line2d_28">
    <defs>
     <path id="analisi1_lez44a_g1-mb41017a14b" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez44a_g1-mb41017a14b" x="44.8" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g1-line2d_29">
    <path d="M 47.806758 -1 
L 49.075563 22.344144 
L 50.500751 45.094947 
L 51.925938 64.909864 
L 53.351126 82.322101 
L 55.251376 102.498786 
L 57.151626 119.865516 
L 59.051877 134.970057 
L 60.952127 148.226475 
L 62.852377 159.953583 
L 64.752627 170.400843 
L 66.652877 179.76625 
L 68.553128 188.20895 
L 70.92844 197.659601 
L 73.303753 206.072298 
L 75.679066 213.608223 
L 78.054379 220.396815 
L 80.429691 226.543215 
L 82.805004 232.133711 
L 85.180317 237.239786 
L 88.030692 242.811038 
L 90.881068 247.855825 
L 93.731443 252.444477 
L 96.581818 256.635315 
L 99.432193 260.477105 
L 102.757631 264.572501 
L 106.083069 268.3032 
L 109.408507 271.714772 
L 113.209008 275.271736 
L 117.009508 278.509445 
L 120.810008 281.4677 
L 125.085571 284.503099 
L 129.361134 287.266828 
L 134.11176 290.059317 
L 138.862385 292.595494 
L 144.088073 295.126963 
L 149.313761 297.421763 
L 155.014512 299.689516 
L 161.190325 301.904164 
L 167.841201 304.044511 
L 174.967139 306.093783 
L 182.56814 308.03907 
L 190.644204 309.87072 
L 199.195329 311.581722 
L 208.221518 313.167115 
L 218.197832 314.691047 
L 228.649208 316.064437 
L 240.050709 317.336392 
L 252.402335 318.481706 
L 265.229024 319.445833 
L 279.005838 320.254034 
L 293.257715 320.866115 
L 307.984654 321.277902 
L 323.186656 321.480541 
L 338.388657 321.463443 
L 353.590659 321.226076 
L 368.317598 320.779095 
L 382.569475 320.130437 
L 396.346289 319.283384 
L 409.172977 318.278813 
L 421.524604 317.089354 
L 432.926105 315.770749 
L 443.377481 314.348209 
L 453.353795 312.770136 
L 462.379983 311.128128 
L 470.931109 309.355155 
L 479.007173 307.455749 
L 486.608173 305.436571 
L 493.734112 303.307046 
L 500.384987 301.080028 
L 506.560801 298.772463 
L 512.261551 296.40602 
L 517.487239 294.007596 
L 522.712927 291.357328 
L 527.463553 288.697326 
L 531.739116 286.069777 
L 536.014679 283.189773 
L 540.290242 280.021282 
L 544.090742 276.927844 
L 547.891243 273.535939 
L 551.216681 270.289144 
L 554.542118 266.745878 
L 557.867556 262.864946 
L 561.192994 258.597112 
L 564.043369 254.586376 
L 566.893745 250.203274 
L 569.74412 245.394529 
L 572.594495 240.096168 
L 574.969808 235.251431 
L 577.345121 229.959354 
L 579.720434 224.155826 
L 582.095746 217.763856 
L 584.471059 210.690168 
L 586.846372 202.820651 
L 589.221685 194.014202 
L 591.121935 186.177263 
L 593.022185 177.51705 
L 594.922435 167.89744 
L 596.822686 157.150541 
L 598.722936 145.066846 
L 600.623186 131.381488 
L 602.523436 115.754663 
L 604.423686 97.74311 
L 605.848874 82.322101 
L 607.274062 64.909864 
L 608.699249 45.094947 
L 610.124437 22.344144 
L 611.393242 -1 
L 611.393242 -1 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g1-line2d_30">
    <path d="M 29.810526 364 
L 29.810526 24 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez44a_g1-line2d_31">
    <path d="M 629.389474 364 
L 629.389474 24 
" clip-path="url(#analisi1_lez44a_g1-p4128c42233)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez44a_g1-patch_3">
    <path d="M 44.8 364 
L 44.8 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g1-patch_4">
    <path d="M 44.8 364 
L 614.4 364 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g1-text_14">
    <!-- c -->
    <g style="fill: currentColor" transform="translate(335.6 315.5) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez44a_g1-DejaVuSans-46" d="M 3122 3366 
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
     </defs>
     <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-46"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g1-line2d_32">
    <defs>
     <path id="analisi1_lez44a_g1-m89b25e6db4" d="M 0 2.75 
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
    <g clip-path="url(#analisi1_lez44a_g1-p4128c42233)">
     <use xlink:href="#analisi1_lez44a_g1-m89b25e6db4" x="329.6" y="321.5" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g1-legend_1">
    <g id="analisi1_lez44a_g1-line2d_33">
     <path d="M 54.7 347.607422 
L 65.7 347.607422 
L 76.7 347.607422 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez44a_g1-text_15">
     <!-- f(x) -->
     <g style="fill: currentColor" transform="translate(85.5 351.457422) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez44a_g1-DejaVuSans-49" d="M 2375 4863 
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
       <path id="analisi1_lez44a_g1-DejaVuSans-b" d="M 1984 4856 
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
       <path id="analisi1_lez44a_g1-DejaVuSans-5b" d="M 3513 3500 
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
       <path id="analisi1_lez44a_g1-DejaVuSans-c" d="M 513 4856 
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
      <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-49"/>
      <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-b" transform="translate(35.203125 0)"/>
      <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-5b" transform="translate(74.21875 0)"/>
      <use xlink:href="#analisi1_lez44a_g1-DejaVuSans-c" transform="translate(133.40625 0)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez44a_g1-p4128c42233">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>
<p>Nella figura, una funzione con asintoti verticali ad <em>entrambi</em> gli estremi dell'intervallo $(a,b)$: il punto intermedio $c$ serve proprio a separare i due problemi.</p>`
          }
        ]
      },
      {
        id: "s44-es-retta-reale",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale improprio su tutta la retta reale",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare il seguente integrale improprio:</p>
<p>$$\\int_{-\\infty}^{+\\infty} \\frac{1}{1+x^2} \\, dx.$$</p>
<figure class="figura" data-id="analisi1_lez44a_g2"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez44a_g2-figure_1">
  <g id="analisi1_lez44a_g2-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez44a_g2-axes_1">
   <g id="analisi1_lez44a_g2-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez44a_g2-FillBetweenPolyCollection_1">
    <defs>
     <path id="analisi1_lez44a_g2-m8f794506c4" d="M 44.8 -36 
L 44.8 -46.897436 
L 47.662312 -47.111106 
L 50.524623 -47.331033 
L 53.386935 -47.557461 
L 56.249246 -47.790644 
L 59.111558 -48.03085 
L 61.973869 -48.278359 
L 64.836181 -48.533465 
L 67.698492 -48.796477 
L 70.560804 -49.067719 
L 73.423116 -49.347533 
L 76.285427 -49.636277 
L 79.147739 -49.934328 
L 82.01005 -50.242083 
L 84.872362 -50.559959 
L 87.734673 -50.888397 
L 90.596985 -51.22786 
L 93.459296 -51.578837 
L 96.321608 -51.941843 
L 99.18392 -52.317422 
L 102.046231 -52.706148 
L 104.908543 -53.108628 
L 107.770854 -53.525504 
L 110.633166 -53.957453 
L 113.495477 -54.405192 
L 116.357789 -54.86948 
L 119.220101 -55.351121 
L 122.082412 -55.850968 
L 124.944724 -56.369923 
L 127.807035 -56.908945 
L 130.669347 -57.469049 
L 133.531658 -58.051317 
L 136.39397 -58.656895 
L 139.256281 -59.287003 
L 142.118593 -59.942938 
L 144.980905 -60.626082 
L 147.843216 -61.337905 
L 150.705528 -62.079975 
L 153.567839 -62.853962 
L 156.430151 -63.661647 
L 159.292462 -64.504934 
L 162.154774 -65.385855 
L 165.017085 -66.306579 
L 167.879397 -67.269427 
L 170.741709 -68.276882 
L 173.60402 -69.3316 
L 176.466332 -70.436427 
L 179.328643 -71.59441 
L 182.190955 -72.808813 
L 185.053266 -74.08314 
L 187.915578 -75.421147 
L 190.777889 -76.826863 
L 193.640201 -78.304613 
L 196.502513 -79.859042 
L 199.364824 -81.495136 
L 202.227136 -83.218248 
L 205.089447 -85.034128 
L 207.951759 -86.948949 
L 210.81407 -88.96934 
L 213.676382 -91.10241 
L 216.538693 -93.355788 
L 219.401005 -95.737647 
L 222.263317 -98.256741 
L 225.125628 -100.922427 
L 227.98794 -103.744698 
L 230.850251 -106.734201 
L 233.712563 -109.902252 
L 236.574874 -113.260844 
L 239.437186 -116.822636 
L 242.299497 -120.600933 
L 245.161809 -124.609633 
L 248.024121 -128.863153 
L 250.886432 -133.376316 
L 253.748744 -138.164181 
L 256.611055 -143.241826 
L 259.473367 -148.624047 
L 262.335678 -154.324967 
L 265.19799 -160.357539 
L 268.060302 -166.732917 
L 270.922613 -173.459674 
L 273.784925 -180.542851 
L 276.647236 -187.982815 
L 279.509548 -195.77392 
L 282.371859 -203.902962 
L 285.234171 -212.347458 
L 288.096482 -221.073786 
L 290.958794 -230.035267 
L 293.821106 -239.170306 
L 296.683417 -248.400775 
L 299.545729 -257.630848 
L 302.40804 -266.746583 
L 305.270352 -275.616524 
L 308.132663 -284.093648 
L 310.994975 -292.018878 
L 313.857286 -299.226278 
L 316.719598 -305.549881 
L 319.58191 -310.831807 
L 322.444221 -314.931122 
L 325.306533 -317.73262 
L 328.168844 -319.154579 
L 331.031156 -319.154579 
L 333.893467 -317.73262 
L 336.755779 -314.931122 
L 339.61809 -310.831807 
L 342.480402 -305.549881 
L 345.342714 -299.226278 
L 348.205025 -292.018878 
L 351.067337 -284.093648 
L 353.929648 -275.616524 
L 356.79196 -266.746583 
L 359.654271 -257.630848 
L 362.516583 -248.400775 
L 365.378894 -239.170306 
L 368.241206 -230.035267 
L 371.103518 -221.073786 
L 373.965829 -212.347458 
L 376.828141 -203.902962 
L 379.690452 -195.77392 
L 382.552764 -187.982815 
L 385.415075 -180.542851 
L 388.277387 -173.459674 
L 391.139698 -166.732917 
L 394.00201 -160.357539 
L 396.864322 -154.324967 
L 399.726633 -148.624047 
L 402.588945 -143.241826 
L 405.451256 -138.164181 
L 408.313568 -133.376316 
L 411.175879 -128.863153 
L 414.038191 -124.609633 
L 416.900503 -120.600933 
L 419.762814 -116.822636 
L 422.625126 -113.260844 
L 425.487437 -109.902252 
L 428.349749 -106.734201 
L 431.21206 -103.744698 
L 434.074372 -100.922427 
L 436.936683 -98.256741 
L 439.798995 -95.737647 
L 442.661307 -93.355788 
L 445.523618 -91.10241 
L 448.38593 -88.96934 
L 451.248241 -86.948949 
L 454.110553 -85.034128 
L 456.972864 -83.218248 
L 459.835176 -81.495136 
L 462.697487 -79.859042 
L 465.559799 -78.304613 
L 468.422111 -76.826863 
L 471.284422 -75.421147 
L 474.146734 -74.08314 
L 477.009045 -72.808813 
L 479.871357 -71.59441 
L 482.733668 -70.436427 
L 485.59598 -69.3316 
L 488.458291 -68.276882 
L 491.320603 -67.269427 
L 494.182915 -66.306579 
L 497.045226 -65.385855 
L 499.907538 -64.504934 
L 502.769849 -63.661647 
L 505.632161 -62.853962 
L 508.494472 -62.079975 
L 511.356784 -61.337905 
L 514.219095 -60.626082 
L 517.081407 -59.942938 
L 519.943719 -59.287003 
L 522.80603 -58.656895 
L 525.668342 -58.051317 
L 528.530653 -57.469049 
L 531.392965 -56.908945 
L 534.255276 -56.369923 
L 537.117588 -55.850968 
L 539.979899 -55.351121 
L 542.842211 -54.86948 
L 545.704523 -54.405192 
L 548.566834 -53.957453 
L 551.429146 -53.525504 
L 554.291457 -53.108628 
L 557.153769 -52.706148 
L 560.01608 -52.317422 
L 562.878392 -51.941843 
L 565.740704 -51.578837 
L 568.603015 -51.22786 
L 571.465327 -50.888397 
L 574.327638 -50.559959 
L 577.18995 -50.242083 
L 580.052261 -49.934328 
L 582.914573 -49.636277 
L 585.776884 -49.347533 
L 588.639196 -49.067719 
L 591.501508 -48.796477 
L 594.363819 -48.533465 
L 597.226131 -48.278359 
L 600.088442 -48.03085 
L 602.950754 -47.790644 
L 605.813065 -47.557461 
L 608.675377 -47.331033 
L 611.537688 -47.111106 
L 614.4 -46.897436 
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
    <g clip-path="url(#analisi1_lez44a_g2-p41d666f4ea)">
     <use xlink:href="#analisi1_lez44a_g2-m8f794506c4" x="0" y="400" style="fill: #7c4dff; fill-opacity: 0.15"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g2-matplotlib.axis_1">
    <g id="analisi1_lez44a_g2-xtick_1">
     <g id="analisi1_lez44a_g2-line2d_1">
      <path d="M 101.76 364 
L 101.76 24 
" clip-path="url(#analisi1_lez44a_g2-p41d666f4ea)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g2-line2d_2">
      <defs>
       <path id="analisi1_lez44a_g2-mc353343505" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez44a_g2-mc353343505" x="101.76" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g2-text_1">
      <!-- -4 -->
      <g style="fill: currentColor" transform="translate(96.276328 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g2-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez44a_g2-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-17" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g2-xtick_2">
     <g id="analisi1_lez44a_g2-line2d_3">
      <path d="M 215.68 364 
L 215.68 24 
" clip-path="url(#analisi1_lez44a_g2-p41d666f4ea)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g2-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez44a_g2-mc353343505" x="215.68" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g2-text_2">
      <!-- -2 -->
      <g style="fill: currentColor" transform="translate(210.196328 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g2-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-15" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g2-xtick_3">
     <g id="analisi1_lez44a_g2-line2d_5">
      <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez44a_g2-p41d666f4ea)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g2-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez44a_g2-mc353343505" x="329.6" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g2-text_3">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(326.100625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g2-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g2-xtick_4">
     <g id="analisi1_lez44a_g2-line2d_7">
      <path d="M 443.52 364 
L 443.52 24 
" clip-path="url(#analisi1_lez44a_g2-p41d666f4ea)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g2-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez44a_g2-mc353343505" x="443.52" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g2-text_4">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(440.020625 378.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g2-xtick_5">
     <g id="analisi1_lez44a_g2-line2d_9">
      <path d="M 557.44 364 
L 557.44 24 
" clip-path="url(#analisi1_lez44a_g2-p41d666f4ea)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g2-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez44a_g2-mc353343505" x="557.44" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g2-text_5">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(553.940625 378.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-17"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez44a_g2-matplotlib.axis_2">
    <g id="analisi1_lez44a_g2-ytick_1">
     <g id="analisi1_lez44a_g2-line2d_11">
      <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez44a_g2-p41d666f4ea)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g2-line2d_12">
      <defs>
       <path id="analisi1_lez44a_g2-m400454dc31" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez44a_g2-m400454dc31" x="329.6" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g2-text_6">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(316.10125 368.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g2-ytick_2">
     <g id="analisi1_lez44a_g2-line2d_13">
      <path d="M 44.8 80.666667 
L 614.4 80.666667 
" clip-path="url(#analisi1_lez44a_g2-p41d666f4ea)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g2-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez44a_g2-m400454dc31" x="329.6" y="80.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g2-text_7">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(316.10125 84.845378) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g2-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-14"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez44a_g2-line2d_15">
    <defs>
     <path id="analisi1_lez44a_g2-m8df7862970" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez44a_g2-m8df7862970" x="614.4" y="364" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g2-line2d_16">
    <defs>
     <path id="analisi1_lez44a_g2-mb12b81a956" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez44a_g2-mb12b81a956" x="329.6" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g2-line2d_17">
    <path d="M 44.8 353.102564 
L 61.427189 351.769491 
L 76.629191 350.328426 
L 89.930942 348.85214 
L 102.282569 347.261149 
L 113.68407 345.564735 
L 124.135446 343.778796 
L 133.636697 341.926879 
L 142.187823 340.040866 
L 150.263887 338.036562 
L 157.864887 335.920228 
L 164.990826 333.702056 
L 171.641701 331.396709 
L 177.817515 329.023754 
L 183.518265 326.607929 
L 189.219016 323.947368 
L 194.444704 321.266443 
L 199.670392 318.325159 
L 204.421018 315.398551 
L 209.171643 312.203294 
L 213.447206 309.072704 
L 217.722769 305.674957 
L 221.998332 301.98248 
L 225.798832 298.428253 
L 229.599333 294.593586 
L 233.399833 290.452932 
L 237.200334 285.978651 
L 241.000834 281.141029 
L 244.801334 275.908389 
L 248.601835 270.247331 
L 251.927273 264.915222 
L 255.252711 259.204909 
L 258.578148 253.092904 
L 261.903586 246.556591 
L 265.229024 239.575193 
L 268.554462 232.131036 
L 272.354962 223.040484 
L 276.155463 213.32067 
L 279.955963 202.980038 
L 284.231526 190.644631 
L 288.982152 176.175874 
L 295.157965 156.525016 
L 304.184153 127.711486 
L 307.984654 116.332577 
L 310.835029 108.406603 
L 313.210342 102.331312 
L 315.585655 96.839212 
L 317.485905 92.927702 
L 319.386155 89.493229 
L 321.286405 86.576577 
L 322.711593 84.750704 
L 324.136781 83.249391 
L 325.561968 82.083504 
L 326.987156 81.261605 
L 328.412344 80.789793 
L 329.362469 80.671594 
L 330.312594 80.711004 
L 331.262719 80.907893 
L 332.212844 81.261605 
L 333.638032 82.083504 
L 335.063219 83.249391 
L 336.488407 84.750704 
L 337.913595 86.576577 
L 339.338782 88.714027 
L 341.239033 92.022695 
L 343.139283 95.818995 
L 345.514595 101.183217 
L 347.889908 107.149448 
L 350.740284 114.969792 
L 354.065721 124.797472 
L 358.341284 138.165884 
L 373.543286 186.381098 
L 377.818849 198.94773 
L 382.094412 210.792936 
L 385.894912 220.66952 
L 389.695413 229.917178 
L 393.495913 238.540436 
L 397.296414 246.556591 
L 401.096914 253.991513 
L 404.897415 260.876398 
L 408.697915 267.24534 
L 412.498415 273.133556 
L 416.298916 278.576137 
L 420.099416 283.607194 
L 423.899917 288.259304 
L 427.700417 292.563186 
L 431.500917 296.547523 
L 435.301418 300.238905 
L 439.576981 304.071986 
L 443.852544 307.597151 
L 448.128107 310.843251 
L 452.878732 314.154316 
L 457.629358 317.184945 
L 462.379983 319.963594 
L 467.605671 322.759167 
L 472.831359 325.310124 
L 478.53211 327.844614 
L 484.707923 330.331117 
L 490.883736 332.579757 
L 497.534612 334.76752 
L 504.66055 336.875741 
L 512.261551 338.890293 
L 520.337615 340.801212 
L 528.888741 342.602212 
L 538.389992 344.373536 
L 548.841368 346.08465 
L 560.242869 347.712808 
L 572.594495 349.24246 
L 585.896247 350.664311 
L 600.623186 352.014572 
L 614.4 353.102564 
L 614.4 353.102564 
" clip-path="url(#analisi1_lez44a_g2-p41d666f4ea)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g2-line2d_18">
    <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez44a_g2-p41d666f4ea)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez44a_g2-patch_3">
    <path d="M 329.6 364 
L 329.6 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g2-patch_4">
    <path d="M 44.8 364 
L 614.4 364 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g2-text_8">
    <!-- (0,1) -->
    <g style="fill: currentColor" transform="translate(335.6 74.666667) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez44a_g2-DejaVuSans-b" d="M 1984 4856 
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
      <path id="analisi1_lez44a_g2-DejaVuSans-f" d="M 750 794 
L 1409 794 
L 1409 256 
L 897 -744 
L 494 -744 
L 750 256 
L 750 794 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez44a_g2-DejaVuSans-c" d="M 513 4856 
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
     <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-b"/>
     <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-13" transform="translate(39.015625 0)"/>
     <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-f" transform="translate(102.640625 0)"/>
     <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-14" transform="translate(134.421875 0)"/>
     <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-c" transform="translate(198.046875 0)"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g2-line2d_19">
    <defs>
     <path id="analisi1_lez44a_g2-ma1941d87a9" d="M 0 2.75 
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
    <g clip-path="url(#analisi1_lez44a_g2-p41d666f4ea)">
     <use xlink:href="#analisi1_lez44a_g2-ma1941d87a9" x="329.6" y="80.666667" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g2-legend_1">
    <g id="analisi1_lez44a_g2-line2d_20">
     <path d="M 554.733594 38.408281 
L 565.733594 38.408281 
L 576.733594 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez44a_g2-text_9">
     <!-- f(x) -->
     <g style="fill: currentColor" transform="translate(585.533594 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez44a_g2-DejaVuSans-49" d="M 2375 4863 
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
       <path id="analisi1_lez44a_g2-DejaVuSans-5b" d="M 3513 3500 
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
      </defs>
      <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-49"/>
      <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-b" transform="translate(35.203125 0)"/>
      <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-5b" transform="translate(74.21875 0)"/>
      <use xlink:href="#analisi1_lez44a_g2-DejaVuSans-c" transform="translate(133.40625 0)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez44a_g2-p41d666f4ea">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>`,
        steps: [
          `La funzione integranda $f(x) = \\frac{1}{1+x^2}$ è definita e continua su tutto $\\mathbb{R}$, ma l'intervallo di integrazione $(-\\infty, +\\infty)$ è <strong>doppiamente illimitato</strong>. Fissiamo un punto intermedio, ad esempio $c = 0$, e spezziamo l'integrale: $$\\int_{-\\infty}^{+\\infty} \\frac{1}{1+x^2} \\, dx = \\int_{-\\infty}^0 \\frac{1}{1+x^2} \\, dx + \\int_0^{+\\infty} \\frac{1}{1+x^2} \\, dx.$$`,
          `Esprimiamo ciascun termine mediante il rispettivo limite: $$\\int_{-\\infty}^{+\\infty} \\frac{1}{1+x^2} \\, dx = \\lim_{\\omega \\to -\\infty} \\int_\\omega^0 \\frac{1}{1+x^2} \\, dx + \\lim_{\\gamma \\to +\\infty} \\int_0^\\gamma \\frac{1}{1+x^2} \\, dx.$$`,
          `Determiniamo la primitiva $\\arctan x$: $$\\lim_{\\omega \\to -\\infty} \\left[ \\arctan x \\right]_\\omega^0 + \\lim_{\\gamma \\to +\\infty} \\left[ \\arctan x \\right]_0^\\gamma.$$`,
          `Valutiamo i limiti separatamente: $$\\begin{aligned} \\lim_{\\omega \\to -\\infty} (\\arctan 0 - \\arctan \\omega) &= 0 - \\left( -\\frac{\\pi}{2} \\right) = \\frac{\\pi}{2}, \\\\ \\lim_{\\gamma \\to +\\infty} (\\arctan \\gamma - \\arctan 0) &= \\frac{\\pi}{2} - 0 = \\frac{\\pi}{2}. \\end{aligned}$$`,
          `Entrambi gli integrali convergono. Essendo i due limiti <em>finiti</em>, la loro somma è lecita e otteniamo: $$\\int_{-\\infty}^{+\\infty} \\frac{1}{1+x^2} \\, dx = \\frac{\\pi}{2} + \\frac{\\pi}{2} = \\pi.$$`
        ]
      },
      {
        id: "s44-errore-comune",
        type: "alert_box",
        title: "Errore comune — separare sempre i punti di singolarità",
        icon: "⚠️",
        content: `<p>Si consideri l'integrale</p>
<p>$$\\int_{-1}^1 \\frac{1}{x} \\, dx.$$</p>
<p>Applicare ingenuamente la formula fondamentale del calcolo integrale condurrebbe al seguente calcolo <strong>errato</strong>:</p>
<p>$$\\left[ \\log |x| \\right]_{-1}^1 = \\log(1) - \\log(1) = 0 \\qquad \\boldsymbol{[ERRORE!]}$$</p>
<p>Tale procedimento è privo di significato matematico: il teorema fondamentale del calcolo integrale presuppone la <strong>continuità</strong> della funzione integranda sull'intero intervallo compatto $[-1, 1]$, mentre $f(x) = \\frac{1}{x}$ non è nemmeno definita in $x = 0$, dove presenta un asintoto verticale.</p>
<figure class="figura" data-id="analisi1_lez44a_g3"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez44a_g3-figure_1">
  <g id="analisi1_lez44a_g3-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez44a_g3-axes_1">
   <g id="analisi1_lez44a_g3-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez44a_g3-matplotlib.axis_1">
    <g id="analisi1_lez44a_g3-xtick_1">
     <g id="analisi1_lez44a_g3-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez44a_g3-p512ae1dfd9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g3-line2d_2">
      <defs>
       <path id="analisi1_lez44a_g3-m1d88d409d3" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez44a_g3-m1d88d409d3" x="44.8" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g3-text_1">
      <!-- -1 -->
      <g style="fill: currentColor" transform="translate(39.316328 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g3-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez44a_g3-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-14" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g3-xtick_2">
     <g id="analisi1_lez44a_g3-line2d_3">
      <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez44a_g3-p512ae1dfd9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g3-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez44a_g3-m1d88d409d3" x="329.6" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g3-text_2">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(326.100625 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g3-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g3-xtick_3">
     <g id="analisi1_lez44a_g3-line2d_5">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez44a_g3-p512ae1dfd9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g3-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez44a_g3-m1d88d409d3" x="614.4" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g3-text_3">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(610.900625 208.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-14"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez44a_g3-matplotlib.axis_2">
    <g id="analisi1_lez44a_g3-ytick_1">
     <g id="analisi1_lez44a_g3-line2d_7">
      <path d="M 44.8 347 
L 614.4 347 
" clip-path="url(#analisi1_lez44a_g3-p512ae1dfd9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g3-line2d_8">
      <defs>
       <path id="analisi1_lez44a_g3-mcdac515269" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez44a_g3-mcdac515269" x="329.6" y="347" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g3-text_4">
      <!-- -9 -->
      <g style="fill: currentColor" transform="translate(312.132656 351.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g3-DejaVuSans-1c" d="M 703 97 
L 703 672 
Q 941 559 1184 500 
Q 1428 441 1663 441 
Q 2288 441 2617 861 
Q 2947 1281 2994 2138 
Q 2813 1869 2534 1725 
Q 2256 1581 1919 1581 
Q 1219 1581 811 2004 
Q 403 2428 403 3163 
Q 403 3881 828 4315 
Q 1253 4750 1959 4750 
Q 2769 4750 3195 4129 
Q 3622 3509 3622 2328 
Q 3622 1225 3098 567 
Q 2575 -91 1691 -91 
Q 1453 -91 1209 -44 
Q 966 3 703 97 
z
M 1959 2075 
Q 2384 2075 2632 2365 
Q 2881 2656 2881 3163 
Q 2881 3666 2632 3958 
Q 2384 4250 1959 4250 
Q 1534 4250 1286 3958 
Q 1038 3666 1038 3163 
Q 1038 2656 1286 2365 
Q 1534 2075 1959 2075 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-1c" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g3-ytick_2">
     <g id="analisi1_lez44a_g3-line2d_9">
      <path d="M 44.8 296 
L 614.4 296 
" clip-path="url(#analisi1_lez44a_g3-p512ae1dfd9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g3-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez44a_g3-mcdac515269" x="329.6" y="296" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g3-text_5">
      <!-- -6 -->
      <g style="fill: currentColor" transform="translate(312.132656 300.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g3-DejaVuSans-19" d="M 2113 2584 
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
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-19" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g3-ytick_3">
     <g id="analisi1_lez44a_g3-line2d_11">
      <path d="M 44.8 245 
L 614.4 245 
" clip-path="url(#analisi1_lez44a_g3-p512ae1dfd9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g3-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez44a_g3-mcdac515269" x="329.6" y="245" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g3-text_6">
      <!-- -3 -->
      <g style="fill: currentColor" transform="translate(312.132656 249.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g3-DejaVuSans-16" d="M 2597 2516 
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
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-16" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g3-ytick_4">
     <g id="analisi1_lez44a_g3-line2d_13">
      <path d="M 44.8 194 
L 614.4 194 
" clip-path="url(#analisi1_lez44a_g3-p512ae1dfd9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g3-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez44a_g3-mcdac515269" x="329.6" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g3-text_7">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(316.10125 198.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g3-ytick_5">
     <g id="analisi1_lez44a_g3-line2d_15">
      <path d="M 44.8 143 
L 614.4 143 
" clip-path="url(#analisi1_lez44a_g3-p512ae1dfd9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g3-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez44a_g3-mcdac515269" x="329.6" y="143" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g3-text_8">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(316.10125 147.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g3-ytick_6">
     <g id="analisi1_lez44a_g3-line2d_17">
      <path d="M 44.8 92 
L 614.4 92 
" clip-path="url(#analisi1_lez44a_g3-p512ae1dfd9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g3-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez44a_g3-mcdac515269" x="329.6" y="92" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g3-text_9">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(316.10125 96.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-19"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g3-ytick_7">
     <g id="analisi1_lez44a_g3-line2d_19">
      <path d="M 44.8 41 
L 614.4 41 
" clip-path="url(#analisi1_lez44a_g3-p512ae1dfd9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g3-line2d_20">
      <g>
       <use xlink:href="#analisi1_lez44a_g3-mcdac515269" x="329.6" y="41" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g3-text_10">
      <!-- 9 -->
      <g style="fill: currentColor" transform="translate(316.10125 45.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-1c"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez44a_g3-line2d_21">
    <defs>
     <path id="analisi1_lez44a_g3-m1845062ce8" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez44a_g3-m1845062ce8" x="614.4" y="194" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g3-line2d_22">
    <defs>
     <path id="analisi1_lez44a_g3-m051275e4ac" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez44a_g3-m051275e4ac" x="329.6" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g3-line2d_23">
    <path d="M 44.8 211 
L 67.12794 212.446154 
L 86.605505 213.924731 
L 104.182819 215.478398 
L 119.859883 217.083805 
L 134.11176 218.766707 
L 146.938449 220.505852 
L 158.33995 222.270458 
L 168.791326 224.107829 
L 178.292577 225.99843 
L 186.843703 227.915141 
L 194.919766 229.948854 
L 202.520767 232.099065 
L 209.171643 234.203156 
L 215.347456 236.376299 
L 221.048207 238.601751 
L 226.748957 241.073903 
L 231.974646 243.593674 
L 236.725271 246.130435 
L 241.000834 248.646113 
L 245.276397 251.416901 
L 249.076897 254.126844 
L 252.877398 257.105263 
L 256.677898 260.394137 
L 260.003336 263.566553 
L 263.328774 267.057348 
L 266.179149 270.340824 
L 269.029525 273.933333 
L 271.8799 277.880658 
L 274.730275 282.238095 
L 277.580651 287.073059 
L 279.955963 291.526316 
L 282.331276 296.427136 
L 284.706589 301.846561 
L 287.081902 307.871508 
L 289.457214 314.609467 
L 291.357465 320.602484 
L 293.257715 327.222222 
L 295.157965 334.572414 
L 297.058215 342.781022 
L 298.958465 352.007752 
L 300.858716 362.454545 
L 302.758966 374.380531 
L 304.659216 388.12381 
L 306.208745 401 
L 306.208745 401 
" clip-path="url(#analisi1_lez44a_g3-p512ae1dfd9)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g3-line2d_24">
    <path d="M 354.430356 -1 
L 355.965972 10.369369 
L 357.866222 22.714286 
L 359.766472 33.503937 
L 361.666722 43.014815 
L 363.566972 51.461538 
L 365.467223 59.013245 
L 367.367473 65.805031 
L 369.742786 73.390533 
L 372.118098 80.128492 
L 374.493411 86.153439 
L 376.868724 91.572864 
L 379.244037 96.473684 
L 381.619349 100.926941 
L 384.469725 105.761905 
L 387.3201 110.119342 
L 390.170475 114.066667 
L 393.020851 117.659176 
L 396.346289 121.462633 
L 399.671726 124.905085 
L 402.997164 128.035599 
L 406.797665 131.283077 
L 410.598165 134.225806 
L 414.398666 136.904762 
L 418.674229 139.645333 
L 422.949791 142.13486 
L 427.700417 144.646489 
L 432.926105 147.142529 
L 438.151793 149.398249 
L 443.852544 151.623701 
L 450.028357 153.796844 
L 456.679233 155.900935 
L 463.805171 157.923894 
L 471.406172 159.857621 
L 479.957298 161.799368 
L 488.983486 163.622951 
L 498.9598 165.412342 
L 509.886239 167.144928 
L 521.762802 168.804697 
L 535.064554 170.435838 
L 549.791493 172.011866 
L 565.94362 173.514573 
L 583.995997 174.968254 
L 604.423686 176.382887 
L 614.4 177 
L 614.4 177 
" clip-path="url(#analisi1_lez44a_g3-p512ae1dfd9)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g3-line2d_25">
    <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez44a_g3-p512ae1dfd9)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez44a_g3-patch_3">
    <path d="M 329.6 364 
L 329.6 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g3-patch_4">
    <path d="M 44.8 194 
L 614.4 194 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g3-legend_1">
    <g id="analisi1_lez44a_g3-line2d_26">
     <path d="M 556.485 38.408281 
L 567.485 38.408281 
L 578.485 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez44a_g3-text_11">
     <!-- 1/x -->
     <g style="fill: currentColor" transform="translate(587.285 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez44a_g3-DejaVuSans-12" d="M 1625 4666 
L 2156 4666 
L 531 -594 
L 0 -594 
L 1625 4666 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez44a_g3-DejaVuSans-5b" d="M 3513 3500 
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
      </defs>
      <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-14"/>
      <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-12" transform="translate(63.625 0)"/>
      <use xlink:href="#analisi1_lez44a_g3-DejaVuSans-5b" transform="translate(97.3125 0)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez44a_g3-p512ae1dfd9">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>
<p>Per stabilire se l'integrale esiste, studiamo <em>separatamente</em> i due integrali laterali rispetto alla singolarità $x = 0$, ossia</p>
<p>$$\\int_{-1}^0 \\frac{1}{x} \\, dx \\qquad \\text{e} \\qquad \\int_0^1 \\frac{1}{x} \\, dx.$$</p>
<p>Per il secondo:</p>
<p>$$\\int_0^1 \\frac{1}{x} \\, dx = \\lim_{\\varepsilon \\to 0^+} [\\log x]_\\varepsilon^1 = \\lim_{\\varepsilon \\to 0^+} (-\\log \\varepsilon) = +\\infty,$$</p>
<p>quindi la funzione non è integrabile in senso improprio in $(0, 1]$. Analogamente, per il primo si trova</p>
<p>$$\\int_{-1}^0 \\frac{1}{x} \\, dx = \\lim_{\\varepsilon \\to 0^+} [\\log|x|]_{-1}^{-\\varepsilon} = \\lim_{\\varepsilon \\to 0^+} \\log \\varepsilon = -\\infty.$$</p>
<p>I due integrali laterali divergono dunque uno a $-\\infty$ e l'altro a $+\\infty$: la scrittura $-\\infty + (+\\infty)$ <strong>non è definita</strong> e non autorizza alcuna cancellazione fra i due contributi. Pertanto $\\frac{1}{x}$ <strong>non è integrabile in senso improprio</strong> su $[-1, 1]$: l'integrale non esiste, né come numero reale né come $\\pm\\infty$.</p>`,
        extra_content: `<p><strong>Punto chiave:</strong> bisogna sempre individuare e separare tutti i punti che presentano problemi:</p>
<ul>
  <li>estremi illimitati ($+\\infty$ e $-\\infty$);</li>
  <li>asintoti verticali e punti di non limitatezza. Per ogni <strong>singolarità interna</strong> si studiano separatamente <em>entrambi</em> i lati; per una <strong>singolarità di bordo</strong> si considera <em>solo il lato interno</em> all'intervallo di integrazione.</li>
</ul>
<p>Solo dopo aver verificato che <em>tutti</em> i contributi sono finiti si possono sommare i risultati parziali.</p>
<p><strong>Definizione (singolarità interna).</strong> Sia $c \\in (a, b)$ e sia $f \\colon [a, c) \\cup (c, b] \\to \\mathbb{R}$ localmente integrabile secondo Riemann. La funzione $f$ si dice integrabile in senso improprio in $[a, c) \\cup (c, b]$ <strong>se e solo se</strong> $f$ è integrabile in senso improprio in $[a, c)$ <em>ed</em> è integrabile in senso improprio in $(c, b]$.</p>`
      },
      {
        id: "s44-lemma-monotonia",
        type: "section",
        title: "Lemma: monotonia della funzione integrale",
        icon: "📈",
        content: `<p>Nel seguito ci concentriamo su funzioni definite su intervalli del tipo $[a, b)$, con $a \\lt b \\le +\\infty$, localmente integrabili secondo Riemann, ovvero $f \\in \\mathcal{R}[a, \\omega]$ per ogni $\\omega \\in [a, b)$.</p>`,
        subsections: [
          {
            subtitle: "Enunciato",
            content: `<p>Sia $f \\colon [a, b) \\to \\mathbb{R}$ con $a \\lt b \\le +\\infty$ tale che $f \\in \\mathcal{R}[a, \\omega]$ per ogni $\\omega \\in [a, b)$. Se $f$ è <strong>definitivamente non negativa</strong> per $x \\to b^-$, allora la funzione integrale</p>
<p>$$F(\\gamma) = \\int_a^\\gamma f(x) \\, dx$$</p>
<p>è definitivamente non decrescente per $\\gamma \\to b^-$. In particolare, il limite per $\\gamma \\to b^-$ <strong>esiste sempre</strong> ed è ben definito in $\\mathbb{R} \\cup \\{+\\infty\\}$:</p>
<p>$$\\lim_{\\gamma \\to b^-} \\int_a^\\gamma f(x) \\, dx \\in \\mathbb{R} \\cup \\{+\\infty\\}.$$</p>`
          },
          {
            subtitle: "Dimostrazione",
            content: `<p>Per ipotesi $f$ è definitivamente non negativa per $x \\to b^-$, il che significa che esiste un punto $x_0 \\in [a, b)$ tale che</p>
<p>$$f(x) \\ge 0 \\quad \\forall x \\in [x_0, b).$$</p>
<p>Siano ora $\\gamma_1, \\gamma_2 \\in [x_0, b)$ con $\\gamma_1 \\lt \\gamma_2$. Valutiamo la differenza dei valori assunti dalla funzione integrale $F$:</p>
<p>$$\\begin{aligned} F(\\gamma_2) - F(\\gamma_1) &= \\int_a^{\\gamma_2} f(x) \\, dx - \\int_a^{\\gamma_1} f(x) \\, dx \\\\ &= \\int_a^{\\gamma_1} f(x) \\, dx + \\int_{\\gamma_1}^{\\gamma_2} f(x) \\, dx - \\int_a^{\\gamma_1} f(x) \\, dx \\\\ &= \\int_{\\gamma_1}^{\\gamma_2} f(x) \\, dx. \\end{aligned}$$</p>
<p>Poiché sull'intervallo $[\\gamma_1, \\gamma_2] \\subset [x_0, b)$ si ha $f(x) \\ge 0$, per la proprietà di monotonia dell'integrale di Riemann risulta</p>
<p>$$\\int_{\\gamma_1}^{\\gamma_2} f(x) \\, dx \\ge 0 \\Rightarrow F(\\gamma_2) \\ge F(\\gamma_1).$$</p>
<p>Dunque $F$ è monotona non decrescente in $[x_0, b)$. In virtù del teorema sul limite delle funzioni monotone, esiste il limite di $F(\\gamma)$ per $\\gamma \\to b^-$ ed è pari all'estremo superiore dei suoi valori:</p>
<p>$$\\lim_{\\gamma \\to b^-} F(\\gamma) = \\lim_{\\gamma \\to b^-} \\int_a^\\gamma f(x) \\, dx = \\sup_{\\gamma \\in [x_0, b)} F(\\gamma) \\in \\mathbb{R} \\cup \\{+\\infty\\}. \\qquad \\blacksquare$$</p>`
          },
          {
            subtitle: "Osservazione — Chi non può oscillare è la funzione integrale",
            content: `<p>Il lemma riguarda la <em>funzione integrale</em> $F$, non l'integranda $f$: una funzione $f$ non negativa può benissimo oscillare (si pensi a $|\\sin x|$), ma la sua funzione integrale no.</p>
<ul>
  <li>Se $f$ è definitivamente non negativa, allora $F$ è definitivamente non decrescente e dunque il suo limite per $\\gamma \\to b^-$ <strong>esiste sempre</strong>: esso è finito (l'integrale converge) oppure vale $+\\infty$ (l'integrale diverge a $+\\infty$). In nessun caso il limite può non esistere.</li>
  <li>Se $f$ è definitivamente non positiva, basta applicare il risultato precedente a $-f$: si ottiene che il limite esiste sempre ed è finito oppure vale $-\\infty$.</li>
</ul>
<p>In entrambi i casi, dunque, per funzioni a segno definitivamente costante l'integrale improprio <strong>non può essere indeterminato</strong>: o converge, o diverge. È proprio questo che rende possibili i criteri di confronto che seguono, i quali infatti richiedono tutti un'ipotesi di segno.</p>`
          }
        ]
      },
      {
        id: "s44-confronto",
        type: "section",
        title: "Criterio del confronto per integrali impropri",
        icon: "⚖️",
        content: `<p>Il primo criterio di convergenza confronta puntualmente due integrande non negative.</p>`,
        subsections: [
          {
            subtitle: "Teorema",
            content: `<p>Siano $f, g \\colon [a, b) \\to \\mathbb{R}$, con $a \\lt b \\le +\\infty$, tali che $f, g \\in \\mathcal{R}[a, \\omega]$ per ogni $\\omega \\in [a, b)$. Supponiamo che $f$ e $g$ siano definitivamente non negative per $x \\to b^-$ e che</p>
<p>$$0 \\le f(x) \\le g(x) \\quad \\text{definitivamente per } x \\to b^-.$$</p>
<p>Allora:</p>
<ol>
  <li>se $g$ è integrabile in senso improprio in $[a, b)$, allora anche $f$ lo è;</li>
  <li>se $f$ <strong>non</strong> è integrabile in senso improprio in $[a, b)$ (ossia diverge a $+\\infty$), allora anche $g$ non lo è (diverge a $+\\infty$).</li>
</ol>`
          },
          {
            subtitle: "Dimostrazione",
            content: `<p>Dall'ipotesi che la disuguaglianza sia definitivamente verificata, esiste $x_0 \\in [a, b)$ tale che</p>
<p>$$0 \\le f(x) \\le g(x) \\quad \\forall x \\in [x_0, b).$$</p>
<p>Possiamo spezzare gli integrali di $f$ e $g$ su $[a, b)$ nella somma</p>
<p>$$\\int_a^b f(x) \\, dx = \\int_a^{x_0} f(x) \\, dx + \\int_{x_0}^b f(x) \\, dx,$$</p>
<p>$$\\int_a^b g(x) \\, dx = \\int_a^{x_0} g(x) \\, dx + \\int_{x_0}^b g(x) \\, dx.$$</p>
<p>I primi termini sono integrali definiti <strong>propri</strong> secondo Riemann su intervalli chiusi e limitati, e quindi forniscono un contributo finito ben determinato. Pertanto l'integrabilità impropria su $[a, b)$ equivale a quella su $[x_0, b)$.</p>
<p>Per ogni $\\omega \\in [x_0, b)$, la disuguaglianza $0 \\le f(x) \\le g(x)$ su $[x_0, \\omega]$ implica</p>
<p>$$F(\\omega) = \\int_{x_0}^\\omega f(x) \\, dx \\le G(\\omega) = \\int_{x_0}^\\omega g(x) \\, dx.$$</p>
<p>Dal lemma precedente sappiamo che sia $F(\\omega)$ sia $G(\\omega)$ sono monotone non decrescenti su $[x_0, b)$, quindi ammettono limite per $\\omega \\to b^-$ in $\\mathbb{R} \\cup \\{+\\infty\\}$. Per il teorema di passaggio al limite nelle disuguaglianze</p>
<p>$$\\lim_{\\omega \\to b^-} F(\\omega) \\le \\lim_{\\omega \\to b^-} G(\\omega).$$</p>
<p>Ne segue direttamente che:</p>
<ul>
  <li>se $g$ è ISI in $[x_0, b)$, allora $\\lim_{\\omega \\to b^-} G(\\omega) \\lt +\\infty$, il che forza $\\lim_{\\omega \\to b^-} F(\\omega) \\lt +\\infty$, rendendo $f$ ISI in $[x_0, b)$ e quindi in $[a, b)$;</li>
  <li>se $f$ non è ISI in $[x_0, b)$, essendo $F$ monotona si ha necessariamente $\\lim_{\\omega \\to b^-} F(\\omega) = +\\infty$. La disuguaglianza precedente implica allora $\\lim_{\\omega \\to b^-} G(\\omega) = +\\infty$, cosicché $g$ diverge a $+\\infty$ in $[a, b)$. $\\blacksquare$</li>
</ul>`
          },
          {
            subtitle: "Osservazione — Perché basta la non negatività",
            content: `<p>L'ipotesi richiesta è solo $f(x) \\ge 0$ (e di conseguenza $g(x) \\ge f(x) \\ge 0$) definitivamente: nella dimostrazione la <strong>positività stretta non viene mai usata</strong>, serve unicamente la monotonia delle funzioni integrali $F$ e $G$, garantita dal lemma sotto l'ipotesi di non negatività. Questo è importante nelle applicazioni, perché molte integrande naturali (come $\\frac{|\\sin x|}{x^2}$) si annullano in infiniti punti e non sarebbero coperte da un'ipotesi di stretta positività.</p>`
          }
        ],
        formulas: [
          { label: "Ipotesi di confronto", latex: "0 \\le f(x) \\le g(x) \\quad \\text{definitivamente per } x \\to b^-" }
        ]
      },
      {
        id: "s44-es-sin-x2",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Confronto per convergenza",
        icon: "✎",
        source: "docente",
        content: `<p>Studiare il carattere dell'integrale improprio</p>
<p>$$\\int_1^{+\\infty} \\frac{|\\sin x|}{x^2} \\, dx.$$</p>
<figure class="figura" data-id="analisi1_lez44a_g4"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez44a_g4-figure_1">
  <g id="analisi1_lez44a_g4-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez44a_g4-axes_1">
   <g id="analisi1_lez44a_g4-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez44a_g4-matplotlib.axis_1">
    <g id="analisi1_lez44a_g4-xtick_1">
     <g id="analisi1_lez44a_g4-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g4-line2d_2">
      <defs>
       <path id="analisi1_lez44a_g4-m9198ab4888" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez44a_g4-m9198ab4888" x="44.8" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g4-text_1">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(41.300625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g4-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g4-xtick_2">
     <g id="analisi1_lez44a_g4-line2d_3">
      <path d="M 108.088889 364 
L 108.088889 24 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g4-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez44a_g4-m9198ab4888" x="108.088889" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g4-text_2">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(104.589514 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g4-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g4-xtick_3">
     <g id="analisi1_lez44a_g4-line2d_5">
      <path d="M 171.377778 364 
L 171.377778 24 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g4-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez44a_g4-m9198ab4888" x="171.377778" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g4-text_3">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(167.878403 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g4-DejaVuSans-16" d="M 2597 2516 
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
       <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g4-xtick_4">
     <g id="analisi1_lez44a_g4-line2d_7">
      <path d="M 234.666667 364 
L 234.666667 24 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g4-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez44a_g4-m9198ab4888" x="234.666667" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g4-text_4">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(231.167292 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g4-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-17"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g4-xtick_5">
     <g id="analisi1_lez44a_g4-line2d_9">
      <path d="M 297.955556 364 
L 297.955556 24 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g4-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez44a_g4-m9198ab4888" x="297.955556" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g4-text_5">
      <!-- 5 -->
      <g style="fill: currentColor" transform="translate(294.456181 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g4-DejaVuSans-18" d="M 691 4666 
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
       <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-18"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g4-xtick_6">
     <g id="analisi1_lez44a_g4-line2d_11">
      <path d="M 361.244444 364 
L 361.244444 24 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g4-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez44a_g4-m9198ab4888" x="361.244444" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g4-text_6">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(357.745069 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g4-DejaVuSans-19" d="M 2113 2584 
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
       <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-19"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g4-xtick_7">
     <g id="analisi1_lez44a_g4-line2d_13">
      <path d="M 424.533333 364 
L 424.533333 24 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g4-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez44a_g4-m9198ab4888" x="424.533333" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g4-text_7">
      <!-- 7 -->
      <g style="fill: currentColor" transform="translate(421.033958 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g4-DejaVuSans-1a" d="M 525 4666 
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
       <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-1a"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g4-xtick_8">
     <g id="analisi1_lez44a_g4-line2d_15">
      <path d="M 487.822222 364 
L 487.822222 24 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g4-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez44a_g4-m9198ab4888" x="487.822222" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g4-text_8">
      <!-- 8 -->
      <g style="fill: currentColor" transform="translate(484.322847 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g4-DejaVuSans-1b" d="M 2034 2216 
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
       </defs>
       <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-1b"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g4-xtick_9">
     <g id="analisi1_lez44a_g4-line2d_17">
      <path d="M 551.111111 364 
L 551.111111 24 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g4-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez44a_g4-m9198ab4888" x="551.111111" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g4-text_9">
      <!-- 9 -->
      <g style="fill: currentColor" transform="translate(547.611736 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g4-DejaVuSans-1c" d="M 703 97 
L 703 672 
Q 941 559 1184 500 
Q 1428 441 1663 441 
Q 2288 441 2617 861 
Q 2947 1281 2994 2138 
Q 2813 1869 2534 1725 
Q 2256 1581 1919 1581 
Q 1219 1581 811 2004 
Q 403 2428 403 3163 
Q 403 3881 828 4315 
Q 1253 4750 1959 4750 
Q 2769 4750 3195 4129 
Q 3622 3509 3622 2328 
Q 3622 1225 3098 567 
Q 2575 -91 1691 -91 
Q 1453 -91 1209 -44 
Q 966 3 703 97 
z
M 1959 2075 
Q 2384 2075 2632 2365 
Q 2881 2656 2881 3163 
Q 2881 3666 2632 3958 
Q 2384 4250 1959 4250 
Q 1534 4250 1286 3958 
Q 1038 3666 1038 3163 
Q 1038 2656 1286 2365 
Q 1534 2075 1959 2075 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-1c"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g4-xtick_10">
     <g id="analisi1_lez44a_g4-line2d_19">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g4-line2d_20">
      <g>
       <use xlink:href="#analisi1_lez44a_g4-m9198ab4888" x="614.4" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g4-text_10">
      <!-- 10 -->
      <g style="fill: currentColor" transform="translate(607.40125 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g4-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-14"/>
       <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-13" transform="translate(63.625 0)"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez44a_g4-matplotlib.axis_2">
    <g id="analisi1_lez44a_g4-ytick_1">
     <g id="analisi1_lez44a_g4-line2d_21">
      <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g4-line2d_22">
      <defs>
       <path id="analisi1_lez44a_g4-m7e75ecbab6" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez44a_g4-m7e75ecbab6" x="44.8" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g4-text_11">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(31.30125 368.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g4-ytick_2">
     <g id="analisi1_lez44a_g4-line2d_23">
      <path d="M 44.8 54.909091 
L 614.4 54.909091 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g4-line2d_24">
      <g>
       <use xlink:href="#analisi1_lez44a_g4-m7e75ecbab6" x="44.8" y="54.909091" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g4-text_12">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(31.30125 59.087802) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-14"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez44a_g4-line2d_25">
    <defs>
     <path id="analisi1_lez44a_g4-m617cd47d21" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez44a_g4-m617cd47d21" x="614.4" y="364" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g4-line2d_26">
    <defs>
     <path id="analisi1_lez44a_g4-mbd30dd5ca8" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez44a_g4-mbd30dd5ca8" x="44.8" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g4-line2d_27">
    <path d="M 44.8 103.908968 
L 47.650375 119.200722 
L 50.500751 133.361749 
L 53.351126 146.522018 
L 56.676564 160.756634 
L 60.002002 173.925233 
L 63.32744 186.150775 
L 66.652877 197.536836 
L 69.978315 208.171259 
L 73.303753 218.129022 
L 77.104254 228.762919 
L 80.904754 238.678976 
L 84.705254 247.947119 
L 88.505755 256.627219 
L 92.306255 264.770839 
L 96.106756 272.422633 
L 99.907256 279.621477 
L 104.182819 287.220949 
L 108.458382 294.332369 
L 112.733945 300.992536 
L 117.009508 307.233663 
L 121.285071 313.084113 
L 125.560634 318.568996 
L 129.836197 323.710672 
L 134.11176 328.529159 
L 138.387323 333.042481 
L 143.137948 337.719168 
L 147.888574 342.059495 
L 152.639199 346.081855 
L 157.389825 349.803044 
L 162.14045 353.238497 
L 166.891076 356.402495 
L 171.641701 359.308332 
L 176.392327 361.968459 
L 180.192827 363.927553 
L 180.66789 363.837802 
L 185.893578 361.402125 
L 191.119266 359.223344 
L 196.344954 357.288032 
L 201.570642 355.583341 
L 206.79633 354.096924 
L 212.497081 352.710335 
L 218.197832 351.554395 
L 223.898582 350.614631 
L 230.074395 349.824219 
L 236.250209 349.253677 
L 242.901084 348.865804 
L 250.027023 348.68825 
L 257.152961 348.733061 
L 264.753962 348.999313 
L 272.830025 349.49892 
L 281.856214 350.282966 
L 291.832527 351.377112 
L 303.234028 352.852575 
L 317.960967 354.996217 
L 371.643036 363.035261 
L 379.244037 363.990465 
L 392.070726 362.512813 
L 404.422352 361.310436 
L 416.298916 360.37424 
L 428.17548 359.660721 
L 440.052043 359.169601 
L 452.40367 358.88744 
L 465.230359 358.826085 
L 478.53211 358.988225 
L 493.259049 359.399101 
L 509.886239 360.096919 
L 530.788991 361.215277 
L 579.245371 363.931536 
L 601.098249 362.84868 
L 614.4 362.31848 
L 614.4 362.31848 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g4-line2d_28">
    <path d="M 44.8 54.909091 
L 47.175313 76.866518 
L 49.550626 96.56468 
L 51.925938 114.303222 
L 54.301251 130.333709 
L 56.676564 144.868597 
L 59.051877 158.088308 
L 61.427189 170.146857 
L 63.802502 181.176353 
L 66.177815 191.290642 
L 68.553128 200.588248 
L 71.403503 210.787111 
L 74.253878 220.06014 
L 77.104254 228.516098 
L 79.954629 236.24823 
L 82.805004 243.336853 
L 85.655379 249.851443 
L 88.505755 255.852347 
L 91.35613 261.392185 
L 94.681568 267.333713 
L 98.007006 272.773727 
L 101.332444 277.767121 
L 104.657882 282.36148 
L 107.983319 286.598216 
L 111.308757 290.513504 
L 115.109258 294.635013 
L 118.909758 298.419268 
L 122.710259 301.902084 
L 126.985822 305.498612 
L 131.261384 308.791503 
L 135.536947 311.813998 
L 140.287573 314.890113 
L 145.038198 317.702049 
L 150.263887 320.525027 
L 155.489575 323.097468 
L 161.190325 325.651755 
L 167.366138 328.157974 
L 173.541952 330.4263 
L 180.192827 332.636439 
L 187.318766 334.770719 
L 194.919766 336.815765 
L 202.99583 338.762075 
L 212.022018 340.699877 
L 221.523269 342.508106 
L 231.974646 344.264317 
L 243.376147 345.945472 
L 255.727773 347.535312 
L 269.029525 349.023517 
L 283.756464 350.447422 
L 300.383653 351.823936 
L 318.911093 353.124454 
L 339.338782 354.330738 
L 362.616847 355.475867 
L 388.745288 356.534606 
L 418.674229 357.521803 
L 453.353795 358.439079 
L 494.209174 359.290033 
L 542.665555 360.068336 
L 600.623186 360.769999 
L 614.4 360.909091 
L 614.4 360.909091 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke-dasharray: 7.4,3.2; stroke-dashoffset: 0; stroke: #2f9e8f; stroke-width: 2"/>
   </g>
   <g id="analisi1_lez44a_g4-line2d_29">
    <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez44a_g4-p7acb0463f0)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez44a_g4-patch_3">
    <path d="M 44.8 364 
L 44.8 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g4-patch_4">
    <path d="M 44.8 364 
L 614.4 364 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g4-legend_1">
    <g id="analisi1_lez44a_g4-line2d_30">
     <path d="M 519.47 40.39 
L 530.47 40.39 
L 541.47 40.39 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez44a_g4-text_13">
     <g style="fill: currentColor" transform="translate(550.27 44.24) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez44a_g4-DejaVuSans-5f" d="M 1344 4891 
L 1344 -1509 
L 813 -1509 
L 813 4891 
L 1344 4891 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez44a_g4-DejaVuSans-Oblique-56" d="M 3200 3397 
L 3091 2853 
Q 2863 2978 2609 3040 
Q 2356 3103 2088 3103 
Q 1634 3103 1373 2948 
Q 1113 2794 1113 2528 
Q 1113 2219 1719 2053 
Q 1766 2041 1788 2034 
L 1972 1978 
Q 2547 1819 2739 1644 
Q 2931 1469 2931 1166 
Q 2931 609 2489 259 
Q 2047 -91 1331 -91 
Q 1053 -91 747 -37 
Q 441 16 72 128 
L 184 722 
Q 500 559 806 475 
Q 1113 391 1394 391 
Q 1816 391 2080 572 
Q 2344 753 2344 1031 
Q 2344 1331 1650 1516 
L 1591 1531 
L 1394 1581 
Q 956 1697 753 1886 
Q 550 2075 550 2369 
Q 550 2928 970 3256 
Q 1391 3584 2113 3584 
Q 2397 3584 2667 3537 
Q 2938 3491 3200 3397 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez44a_g4-DejaVuSans-Oblique-4c" d="M 1172 4863 
L 1747 4863 
L 1606 4134 
L 1031 4134 
L 1172 4863 
z
M 909 3500 
L 1484 3500 
L 800 0 
L 225 0 
L 909 3500 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez44a_g4-DejaVuSans-Oblique-51" d="M 3566 2113 
L 3156 0 
L 2578 0 
L 2988 2091 
Q 3016 2238 3031 2350 
Q 3047 2463 3047 2528 
Q 3047 2791 2881 2937 
Q 2716 3084 2419 3084 
Q 1956 3084 1622 2776 
Q 1288 2469 1184 1941 
L 800 0 
L 225 0 
L 903 3500 
L 1478 3500 
L 1363 2950 
Q 1603 3253 1940 3418 
Q 2278 3584 2650 3584 
Q 3113 3584 3367 3334 
Q 3622 3084 3622 2631 
Q 3622 2519 3608 2391 
Q 3594 2263 3566 2113 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez44a_g4-DejaVuSans-b" d="M 1984 4856 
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
       <path id="analisi1_lez44a_g4-DejaVuSans-Oblique-5b" d="M 3841 3500 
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
       <path id="analisi1_lez44a_g4-DejaVuSans-c" d="M 513 4856 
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
       <path id="analisi1_lez44a_g4-DejaVuSans-12" d="M 1625 4666 
L 2156 4666 
L 531 -594 
L 0 -594 
L 1625 4666 
z
" transform="scale(0.015625)"/>
      </defs>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-5f" transform="translate(0 0.746875)"/>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-Oblique-56" transform="translate(33.691406 0.746875)"/>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-Oblique-4c" transform="translate(85.791016 0.746875)"/>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-Oblique-51" transform="translate(113.574219 0.746875)"/>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-b" transform="translate(176.953125 0.746875)"/>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-Oblique-5b" transform="translate(215.966797 0.746875)"/>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-c" transform="translate(275.146484 0.746875)"/>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-5f" transform="translate(314.160156 0.746875)"/>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-12" transform="translate(347.851562 0.746875)"/>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-Oblique-5b" transform="translate(381.542969 0.746875)"/>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-15" transform="translate(445.188802 42.046875) scale(0.7)"/>
     </g>
    </g>
    <g id="analisi1_lez44a_g4-line2d_31">
     <path d="M 519.47 58.872578 
L 530.47 58.872578 
L 541.47 58.872578 
" style="fill: none; stroke-dasharray: 7.4,3.2; stroke-dashoffset: 0; stroke: #2f9e8f; stroke-width: 2"/>
    </g>
    <g id="analisi1_lez44a_g4-text_14">
     <g style="fill: currentColor" transform="translate(550.27 62.722578) scale(0.11 -0.11)">
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-14" transform="translate(0 0.746875)"/>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-12" transform="translate(63.623047 0.746875)"/>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-Oblique-5b" transform="translate(97.314453 0.746875)"/>
      <use xlink:href="#analisi1_lez44a_g4-DejaVuSans-15" transform="translate(160.960286 42.046875) scale(0.7)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez44a_g4-p7acb0463f0">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>`,
        steps: [
          `La funzione $f(x) = \\frac{|\\sin x|}{x^2}$ è continua su $[1, +\\infty)$ e non negativa: $$0 \\le \\frac{|\\sin x|}{x^2}.$$ Si osservi che $f$ si annulla in tutti i multipli positivi di $\\pi$: l'ipotesi di <strong>non negatività</strong> del criterio è dunque soddisfatta, mentre non lo sarebbe quella di stretta positività.`,
          `Poiché per ogni $x \\in \\mathbb{R}$ si ha $|\\sin x| \\le 1$, per ogni $x \\ge 1$ vale la stima $$\\frac{|\\sin x|}{x^2} \\le \\frac{1}{x^2}.$$`,
          `L'integrale improprio campione $$\\int_1^{+\\infty} \\frac{1}{x^2} \\, dx$$ converge, in quanto $\\alpha = 2 \\gt 1$.`,
          `Per il teorema del confronto, la convergenza della maggiorante implica che anche $$\\int_1^{+\\infty} \\frac{|\\sin x|}{x^2} \\, dx$$ è convergente, ovvero $f$ è integrabile in senso improprio in $[1, +\\infty)$.`
        ]
      },
      {
        id: "s44-es-arctan",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Confronto per divergenza",
        icon: "✎",
        source: "docente",
        content: `<p>Studiare il carattere dell'integrale improprio</p>
<p>$$\\int_1^{+\\infty} \\frac{\\arctan x}{x} \\, dx.$$</p>
<figure class="figura" data-id="analisi1_lez44a_g5"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez44a_g5-figure_1">
  <g id="analisi1_lez44a_g5-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez44a_g5-axes_1">
   <g id="analisi1_lez44a_g5-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez44a_g5-matplotlib.axis_1">
    <g id="analisi1_lez44a_g5-xtick_1">
     <g id="analisi1_lez44a_g5-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_2">
      <defs>
       <path id="analisi1_lez44a_g5-m9f85dde709" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m9f85dde709" x="44.8" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_1">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(41.300625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g5-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-xtick_2">
     <g id="analisi1_lez44a_g5-line2d_3">
      <path d="M 108.088889 364 
L 108.088889 24 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m9f85dde709" x="108.088889" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_2">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(104.589514 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g5-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-xtick_3">
     <g id="analisi1_lez44a_g5-line2d_5">
      <path d="M 171.377778 364 
L 171.377778 24 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m9f85dde709" x="171.377778" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_3">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(167.878403 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g5-DejaVuSans-16" d="M 2597 2516 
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
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-xtick_4">
     <g id="analisi1_lez44a_g5-line2d_7">
      <path d="M 234.666667 364 
L 234.666667 24 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m9f85dde709" x="234.666667" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_4">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(231.167292 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g5-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-17"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-xtick_5">
     <g id="analisi1_lez44a_g5-line2d_9">
      <path d="M 297.955556 364 
L 297.955556 24 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m9f85dde709" x="297.955556" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_5">
      <!-- 5 -->
      <g style="fill: currentColor" transform="translate(294.456181 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g5-DejaVuSans-18" d="M 691 4666 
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
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-18"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-xtick_6">
     <g id="analisi1_lez44a_g5-line2d_11">
      <path d="M 361.244444 364 
L 361.244444 24 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m9f85dde709" x="361.244444" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_6">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(357.745069 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g5-DejaVuSans-19" d="M 2113 2584 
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
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-19"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-xtick_7">
     <g id="analisi1_lez44a_g5-line2d_13">
      <path d="M 424.533333 364 
L 424.533333 24 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m9f85dde709" x="424.533333" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_7">
      <!-- 7 -->
      <g style="fill: currentColor" transform="translate(421.033958 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g5-DejaVuSans-1a" d="M 525 4666 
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
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-1a"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-xtick_8">
     <g id="analisi1_lez44a_g5-line2d_15">
      <path d="M 487.822222 364 
L 487.822222 24 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m9f85dde709" x="487.822222" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_8">
      <!-- 8 -->
      <g style="fill: currentColor" transform="translate(484.322847 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g5-DejaVuSans-1b" d="M 2034 2216 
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
       </defs>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-1b"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-xtick_9">
     <g id="analisi1_lez44a_g5-line2d_17">
      <path d="M 551.111111 364 
L 551.111111 24 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m9f85dde709" x="551.111111" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_9">
      <!-- 9 -->
      <g style="fill: currentColor" transform="translate(547.611736 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g5-DejaVuSans-1c" d="M 703 97 
L 703 672 
Q 941 559 1184 500 
Q 1428 441 1663 441 
Q 2288 441 2617 861 
Q 2947 1281 2994 2138 
Q 2813 1869 2534 1725 
Q 2256 1581 1919 1581 
Q 1219 1581 811 2004 
Q 403 2428 403 3163 
Q 403 3881 828 4315 
Q 1253 4750 1959 4750 
Q 2769 4750 3195 4129 
Q 3622 3509 3622 2328 
Q 3622 1225 3098 567 
Q 2575 -91 1691 -91 
Q 1453 -91 1209 -44 
Q 966 3 703 97 
z
M 1959 2075 
Q 2384 2075 2632 2365 
Q 2881 2656 2881 3163 
Q 2881 3666 2632 3958 
Q 2384 4250 1959 4250 
Q 1534 4250 1286 3958 
Q 1038 3666 1038 3163 
Q 1038 2656 1286 2365 
Q 1534 2075 1959 2075 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-1c"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-xtick_10">
     <g id="analisi1_lez44a_g5-line2d_19">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_20">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m9f85dde709" x="614.4" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_10">
      <!-- 10 -->
      <g style="fill: currentColor" transform="translate(607.40125 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g5-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-14"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-13" transform="translate(63.625 0)"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez44a_g5-matplotlib.axis_2">
    <g id="analisi1_lez44a_g5-ytick_1">
     <g id="analisi1_lez44a_g5-line2d_21">
      <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_22">
      <defs>
       <path id="analisi1_lez44a_g5-m826c6f1f7e" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m826c6f1f7e" x="44.8" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_11">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(31.30125 368.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-ytick_2">
     <g id="analisi1_lez44a_g5-line2d_23">
      <path d="M 44.8 307.333333 
L 614.4 307.333333 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_24">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m826c6f1f7e" x="44.8" y="307.333333" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_12">
      <!-- 0.15 -->
      <g style="fill: currentColor" transform="translate(13.807813 311.512044) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez44a_g5-DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-13"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-14" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-18" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-ytick_3">
     <g id="analisi1_lez44a_g5-line2d_25">
      <path d="M 44.8 250.666667 
L 614.4 250.666667 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_26">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m826c6f1f7e" x="44.8" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_13">
      <!-- 0.3 -->
      <g style="fill: currentColor" transform="translate(20.806563 254.845378) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-13"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-16" transform="translate(95.40625 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-ytick_4">
     <g id="analisi1_lez44a_g5-line2d_27">
      <path d="M 44.8 194 
L 614.4 194 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_28">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m826c6f1f7e" x="44.8" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_14">
      <!-- 0.45 -->
      <g style="fill: currentColor" transform="translate(13.807813 198.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-13"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-17" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-18" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-ytick_5">
     <g id="analisi1_lez44a_g5-line2d_29">
      <path d="M 44.8 137.333333 
L 614.4 137.333333 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_30">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m826c6f1f7e" x="44.8" y="137.333333" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_15">
      <!-- 0.6 -->
      <g style="fill: currentColor" transform="translate(20.806563 141.512044) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-13"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-19" transform="translate(95.40625 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-ytick_6">
     <g id="analisi1_lez44a_g5-line2d_31">
      <path d="M 44.8 80.666667 
L 614.4 80.666667 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_32">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m826c6f1f7e" x="44.8" y="80.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_16">
      <!-- 0.75 -->
      <g style="fill: currentColor" transform="translate(13.807813 84.845378) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-13"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-1a" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-18" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-ytick_7">
     <g id="analisi1_lez44a_g5-line2d_33">
      <path d="M 44.8 67.444444 
L 614.4 67.444444 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez44a_g5-line2d_34">
      <g>
       <use xlink:href="#analisi1_lez44a_g5-m826c6f1f7e" x="44.8" y="67.444444" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez44a_g5-text_17">
      <!-- 0.79 -->
      <g style="fill: currentColor" transform="translate(13.807813 71.623155) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-13"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-1a" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-1c" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez44a_g5-line2d_35">
    <defs>
     <path id="analisi1_lez44a_g5-m31380c7f87" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez44a_g5-m31380c7f87" x="614.4" y="364" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g5-line2d_36">
    <defs>
     <path id="analisi1_lez44a_g5-mf1f9340f1b" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez44a_g5-mf1f9340f1b" x="44.8" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g5-line2d_37">
    <path d="M 44.8 67.294027 
L 52.401001 80.022164 
L 59.051877 90.729909 
L 65.22769 100.259721 
L 71.403503 109.367087 
L 77.104254 117.391549 
L 82.805004 125.050591 
L 88.505755 132.351448 
L 94.206505 139.305084 
L 99.907256 145.924873 
L 105.608007 152.225623 
L 111.78382 158.709427 
L 117.959633 164.857038 
L 124.135446 170.68824 
L 130.311259 176.22224 
L 136.962135 181.870659 
L 143.613011 187.217531 
L 150.263887 192.283319 
L 157.389825 197.420713 
L 164.515763 202.279144 
L 171.641701 206.878713 
L 179.242702 211.52041 
L 186.843703 215.909182 
L 194.919766 220.316103 
L 203.470892 224.716899 
L 212.022018 228.86636 
L 221.048207 232.99565 
L 230.549458 237.086857 
L 240.050709 240.937802 
L 250.027023 244.744362 
L 260.478399 248.493836 
L 271.404837 252.175454 
L 282.806339 255.780249 
L 294.682902 259.300926 
L 307.034529 262.731711 
L 319.861218 266.068204 
L 333.638032 269.419006 
L 347.889908 272.655635 
L 363.09191 275.875559 
L 378.768974 278.969442 
L 395.396163 282.024486 
L 412.973478 285.026452 
L 431.500917 287.96363 
L 450.978482 290.826633 
L 471.881234 293.670368 
L 493.734112 296.417851 
L 517.012177 299.119274 
L 541.71543 301.760814 
L 567.84387 304.33153 
L 595.87256 306.864215 
L 614.4 308.424066 
L 614.4 308.424066 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g5-line2d_38">
    <path d="M 44.8 67.294027 
L 47.650375 80.081036 
L 50.500751 91.81143 
L 53.351126 102.610976 
L 56.201501 112.586246 
L 59.051877 121.828141 
L 61.902252 130.414667 
L 65.22769 139.693278 
L 68.553128 148.26291 
L 71.878565 156.201833 
L 75.204003 163.577205 
L 78.529441 170.446974 
L 81.854879 176.861409 
L 85.655379 183.690592 
L 89.45588 190.038894 
L 93.25638 195.95538 
L 97.056881 201.482658 
L 101.332444 207.281735 
L 105.608007 212.681216 
L 109.88357 217.721027 
L 114.159133 222.435948 
L 118.909758 227.330595 
L 123.660384 231.898083 
L 128.411009 236.170154 
L 133.636697 240.561256 
L 138.862385 244.660697 
L 144.563136 248.83313 
L 150.263887 252.723659 
L 156.4397 256.652245 
L 162.615513 260.312894 
L 169.266389 263.985813 
L 175.917264 267.407423 
L 183.043203 270.822823 
L 190.644204 274.209374 
L 198.245204 277.358387 
L 206.321268 280.470894 
L 214.872394 283.531676 
L 223.898582 286.52821 
L 233.399833 289.450448 
L 243.376147 292.290574 
L 254.302585 295.162836 
L 265.704087 297.924506 
L 277.580651 300.575065 
L 290.407339 303.208739 
L 304.184153 305.804276 
L 318.911093 308.344421 
L 334.588157 310.815599 
L 351.215346 313.20753 
L 368.792661 315.512817 
L 387.795163 317.780634 
L 408.222852 319.993263 
L 430.07573 322.137154 
L 453.828857 324.242461 
L 479.482235 326.290602 
L 507.510926 328.300004 
L 537.914929 330.250786 
L 570.694245 332.12843 
L 606.798999 333.968727 
L 614.4 334.329403 
L 614.4 334.329403 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke-dasharray: 7.4,3.2; stroke-dashoffset: 0; stroke: #2f9e8f; stroke-width: 2"/>
   </g>
   <g id="analisi1_lez44a_g5-line2d_39">
    <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez44a_g5-p456992cb93)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez44a_g5-patch_3">
    <path d="M 44.8 364 
L 44.8 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g5-patch_4">
    <path d="M 44.8 364 
L 614.4 364 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez44a_g5-text_18">
    <!-- (1, pi/4) -->
    <g style="fill: currentColor" transform="translate(50.8 61.444444) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez44a_g5-DejaVuSans-b" d="M 1984 4856 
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
      <path id="analisi1_lez44a_g5-DejaVuSans-f" d="M 750 794 
L 1409 794 
L 1409 256 
L 897 -744 
L 494 -744 
L 750 256 
L 750 794 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez44a_g5-DejaVuSans-3" transform="scale(0.015625)"/>
      <path id="analisi1_lez44a_g5-DejaVuSans-53" d="M 1159 525 
L 1159 -1331 
L 581 -1331 
L 581 3500 
L 1159 3500 
L 1159 2969 
Q 1341 3281 1617 3432 
Q 1894 3584 2278 3584 
Q 2916 3584 3314 3078 
Q 3713 2572 3713 1747 
Q 3713 922 3314 415 
Q 2916 -91 2278 -91 
Q 1894 -91 1617 61 
Q 1341 213 1159 525 
z
M 3116 1747 
Q 3116 2381 2855 2742 
Q 2594 3103 2138 3103 
Q 1681 3103 1420 2742 
Q 1159 2381 1159 1747 
Q 1159 1113 1420 752 
Q 1681 391 2138 391 
Q 2594 391 2855 752 
Q 3116 1113 3116 1747 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez44a_g5-DejaVuSans-4c" d="M 603 3500 
L 1178 3500 
L 1178 0 
L 603 0 
L 603 3500 
z
M 603 4863 
L 1178 4863 
L 1178 4134 
L 603 4134 
L 603 4863 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez44a_g5-DejaVuSans-12" d="M 1625 4666 
L 2156 4666 
L 531 -594 
L 0 -594 
L 1625 4666 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez44a_g5-DejaVuSans-c" d="M 513 4856 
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
     <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-b"/>
     <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-14" transform="translate(39.015625 0)"/>
     <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-f" transform="translate(102.640625 0)"/>
     <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-3" transform="translate(134.421875 0)"/>
     <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-53" transform="translate(166.203125 0)"/>
     <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-4c" transform="translate(229.6875 0)"/>
     <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-12" transform="translate(257.46875 0)"/>
     <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-17" transform="translate(291.15625 0)"/>
     <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-c" transform="translate(354.78125 0)"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g5-line2d_40">
    <defs>
     <path id="analisi1_lez44a_g5-m19ece4b6f4" d="M 0 2.75 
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
    <g clip-path="url(#analisi1_lez44a_g5-p456992cb93)">
     <use xlink:href="#analisi1_lez44a_g5-m19ece4b6f4" x="44.8" y="67.444444" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez44a_g5-legend_1">
    <g id="analisi1_lez44a_g5-line2d_41">
     <path d="M 513.29625 38.408281 
L 524.29625 38.408281 
L 535.29625 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez44a_g5-text_19">
     <!-- arctan(x)/x -->
     <g style="fill: currentColor" transform="translate(544.09625 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez44a_g5-DejaVuSans-44" d="M 2194 1759 
Q 1497 1759 1228 1600 
Q 959 1441 959 1056 
Q 959 750 1161 570 
Q 1363 391 1709 391 
Q 2188 391 2477 730 
Q 2766 1069 2766 1631 
L 2766 1759 
L 2194 1759 
z
M 3341 1997 
L 3341 0 
L 2766 0 
L 2766 531 
Q 2569 213 2275 61 
Q 1981 -91 1556 -91 
Q 1019 -91 701 211 
Q 384 513 384 1019 
Q 384 1609 779 1909 
Q 1175 2209 1959 2209 
L 2766 2209 
L 2766 2266 
Q 2766 2663 2505 2880 
Q 2244 3097 1772 3097 
Q 1472 3097 1187 3025 
Q 903 2953 641 2809 
L 641 3341 
Q 956 3463 1253 3523 
Q 1550 3584 1831 3584 
Q 2591 3584 2966 3190 
Q 3341 2797 3341 1997 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez44a_g5-DejaVuSans-55" d="M 2631 2963 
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
       <path id="analisi1_lez44a_g5-DejaVuSans-46" d="M 3122 3366 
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
       <path id="analisi1_lez44a_g5-DejaVuSans-57" d="M 1172 4494 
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
       <path id="analisi1_lez44a_g5-DejaVuSans-51" d="M 3513 2113 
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
       <path id="analisi1_lez44a_g5-DejaVuSans-5b" d="M 3513 3500 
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
      </defs>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-44"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-55" transform="translate(61.28125 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-46" transform="translate(100.1875 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-57" transform="translate(155.171875 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-44" transform="translate(194.375 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-51" transform="translate(255.65625 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-b" transform="translate(319.03125 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-5b" transform="translate(358.046875 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-c" transform="translate(417.234375 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-12" transform="translate(456.25 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-5b" transform="translate(489.9375 0)"/>
     </g>
    </g>
    <g id="analisi1_lez44a_g5-line2d_42">
     <path d="M 513.29625 54.909141 
L 524.29625 54.909141 
L 535.29625 54.909141 
" style="fill: none; stroke-dasharray: 7.4,3.2; stroke-dashoffset: 0; stroke: #2f9e8f; stroke-width: 2"/>
    </g>
    <g id="analisi1_lez44a_g5-text_20">
     <!-- (pi/4)/x -->
     <g style="fill: currentColor" transform="translate(544.09625 58.759141) scale(0.11 -0.11)">
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-b"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-53" transform="translate(39.015625 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-4c" transform="translate(102.5 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-12" transform="translate(130.28125 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-17" transform="translate(163.96875 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-c" transform="translate(227.59375 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-12" transform="translate(266.609375 0)"/>
      <use xlink:href="#analisi1_lez44a_g5-DejaVuSans-5b" transform="translate(300.296875 0)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez44a_g5-p456992cb93">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>`,
        steps: [
          `La funzione arcotangente è strettamente crescente su $\\mathbb{R}$, quindi per ogni $x \\ge 1$ si ha $$\\arctan x \\ge \\arctan 1 = \\frac{\\pi}{4}.$$`,
          `Essendo $x \\gt 0$, dividendo per $x$ manteniamo il verso della disuguaglianza: $$\\frac{\\arctan x}{x} \\ge \\frac{\\arctan 1}{x} = \\frac{\\pi}{4x} \\gt 0 \\quad \\forall x \\ge 1.$$`,
          `Consideriamo l'integrale della funzione minorante: $$\\int_1^{+\\infty} \\frac{\\arctan 1}{x} \\, dx = \\arctan(1) \\int_1^{+\\infty} \\frac{1}{x} \\, dx.$$ Poiché $\\int_1^{+\\infty} \\frac{1}{x} \\, dx$ diverge a $+\\infty$ (campione con $\\alpha = 1 \\le 1$) e $\\arctan 1 = \\frac{\\pi}{4} \\gt 0$, l'integrale della minorante diverge: $$\\int_1^{+\\infty} \\frac{\\arctan 1}{x} \\, dx = +\\infty.$$`,
          `Per il teorema del confronto, applicato con $f(x) = \\frac{\\pi}{4x}$ (minorante divergente) e $g(x) = \\frac{\\arctan x}{x}$, ne segue che $$\\int_1^{+\\infty} \\frac{\\arctan x}{x} \\, dx = +\\infty.$$ Dunque $\\frac{\\arctan x}{x}$ non è integrabile in senso improprio in $[1, +\\infty)$.`
        ]
      },
      {
        id: "s44-confronto-asintotico",
        type: "section",
        title: "Criterio del confronto asintotico",
        icon: "🎯",
        content: `<p>Spesso non è agevole trovare direttamente una maggiorazione o minorazione puntuale tramite disuguaglianze elementari. In questi casi risulta più pratico analizzare il <strong>comportamento asintotico del rapporto</strong> delle funzioni.</p>`,
        subsections: [
          {
            subtitle: "Teorema",
            content: `<p>Siano $f, g \\colon [a, b) \\to \\mathbb{R}$, con $a \\lt b \\le +\\infty$, tali che $f, g \\in \\mathcal{R}[a, \\omega]$ per ogni $\\omega \\in [a, b)$. Supponiamo che $f$ e $g$ siano <strong>definitivamente positive</strong> per $x \\to b^-$ e che esista finito e strettamente positivo il limite</p>
<p>$$\\lim_{x \\to b^-} \\frac{f(x)}{g(x)} = \\ell \\in (0, +\\infty).$$</p>
<p>Allora $f$ è integrabile in senso improprio in $[a, b)$ se e solo se lo è $g$:</p>
<p>$$f \\text{ è ISI in } [a, b) \\Leftrightarrow g \\text{ è ISI in } [a, b).$$</p>
<p>Equivalentemente:</p>
<p>$$g \\text{ non è ISI in } [a, b) \\Leftrightarrow f \\text{ non è ISI in } [a, b).$$</p>`
          },
          {
            subtitle: "Dimostrazione",
            content: `<p>L'ipotesi $\\lim_{x \\to b^-} \\frac{f(x)}{g(x)} = \\ell \\gt 0$ equivale a dire che $f(x) = g(x)(\\ell + o(1))$ per $x \\to b^-$.</p>
<p>Fissiamo $\\varepsilon \\gt 0$ tale che $\\varepsilon \\lt \\ell$ (cosicché $\\ell - \\varepsilon \\gt 0$). Per la definizione di limite e per la positività definitiva di $g$, in corrispondenza di tale $\\varepsilon$ esiste un punto $x_0 \\in [a, b)$ tale che, per ogni $x \\in [x_0, b)$, si ha simultaneamente $g(x) \\gt 0$ e</p>
<p>$$\\ell - \\varepsilon \\lt \\frac{f(x)}{g(x)} \\lt \\ell + \\varepsilon.$$</p>
<p>Questa formulazione copre indifferentemente il caso $b$ finito e il caso $b = +\\infty$: nel primo $[x_0,b)$ è un intorno sinistro di $b$, nel secondo è una semiretta.</p>
<p>Poiché $g(x) \\gt 0$ su $[x_0,b)$, moltiplicando per $g(x)$ si ottiene</p>
<p>$$(\\ell - \\varepsilon) g(x) \\le f(x) \\le (\\ell + \\varepsilon) g(x) \\quad \\forall x \\in [x_0, b).$$</p>
<p>Integrando tali disuguaglianze tra $x_0$ e $b$:</p>
<p>$$\\begin{aligned} \\int_{x_0}^b f(x) \\, dx &\\le (\\ell + \\varepsilon) \\int_{x_0}^b g(x) \\, dx, \\\\ (\\ell - \\varepsilon) \\int_{x_0}^b g(x) \\, dx &\\le \\int_{x_0}^b f(x) \\, dx. \\end{aligned}$$</p>
<p>Dalla prima disuguaglianza, essendo $\\ell + \\varepsilon \\gt 0$, per il teorema del confronto standard ricaviamo</p>
<p>$$g \\text{ è ISI in } [a, b) \\Rightarrow f \\text{ è ISI in } [a, b).$$</p>
<p>Dalla seconda, essendo $\\ell - \\varepsilon \\gt 0$, per il teorema del confronto standard ricaviamo</p>
<p>$$f \\text{ è ISI in } [a, b) \\Rightarrow g \\text{ è ISI in } [a, b).$$</p>
<p>Pertanto $f$ e $g$ hanno esattamente lo stesso carattere di convergenza. $\\blacksquare$</p>`
          },
          {
            subtitle: "Nota — e se la singolarità è nell'estremo sinistro?",
            content: `<p>Lemma e criteri sono stati enunciati e dimostrati su intervalli del tipo $[a,b)$, cioè con l'estremo problematico <em>a destra</em> e limite $x \\to b^-$. Gli stessi risultati valgono presso un <strong>estremo sinistro</strong>, con limite $x \\to a^+$: lo si vede mediante il cambio di variabile $t = -x$, che trasforma un estremo sinistro in un estremo destro e riconduce esattamente alla situazione già trattata. È per questo che negli esercizi si applica il confronto asintotico anche per $x \\to 0^+$.</p>`
          }
        ],
        formulas: [
          { label: "Ipotesi del confronto asintotico", latex: "\\lim_{x \\to b^-} \\frac{f(x)}{g(x)} = \\ell \\in (0, +\\infty)" }
        ]
      },
      {
        id: "s44-integrazione-esempio-asintotico",
        type: "integrazione_box",
        title: "Integrazione — non detto dal docente",
        icon: "➕",
        content: `<p><strong>Esempio illustrativo: come si usa in pratica il confronto asintotico.</strong></p>
<p>Studiamo il carattere di</p>
<p>$$\\int_1^{+\\infty} \\frac{1}{x^2 + x} \\, dx.$$</p>
<p>Qui è possibile anche il confronto diretto, poiché per $x \\ge 1$ si ha $x^2 + x \\ge x^2$ e quindi $0 \\lt \\frac{1}{x^2+x} \\le \\frac{1}{x^2}$. Usiamo questo esempio semplice proprio per illustrare, su un caso di cui conosciamo già la risposta, i <em>passaggi</em> del confronto asintotico: esso richiede soltanto di <strong>scegliere</strong> una funzione di riferimento $g$ con lo stesso comportamento di $f$ all'estremo problematico.</p>
<ol>
  <li><strong>Scelta di $g$.</strong> Per $x \\to +\\infty$ il termine dominante del denominatore è $x^2$ (infatti $x = o(x^2)$). Si sceglie dunque $$g(x) = \\frac{1}{x^2},$$ che è un campione di potenze di cui conosciamo già il carattere.</li>
  <li><strong>Verifica delle ipotesi di segno.</strong> Per ogni $x \\ge 1$ si ha $x^2 + x \\gt 0$, quindi $$f(x) = \\frac{1}{x^2+x} \\gt 0 \\qquad \\text{e} \\qquad g(x) = \\frac{1}{x^2} \\gt 0,$$ dunque entrambe le funzioni sono positive su $[1, +\\infty)$ e continue, quindi localmente integrabili.</li>
  <li><strong>Calcolo del rapporto.</strong> $$\\frac{f(x)}{g(x)} = \\frac{\\dfrac{1}{x^2+x}}{\\dfrac{1}{x^2}} = \\frac{x^2}{x^2+x} = \\frac{x^2}{x^2\\left(1 + \\frac{1}{x}\\right)} = \\frac{1}{1 + \\frac{1}{x}}.$$</li>
  <li><strong>Limite del rapporto.</strong> Poiché $\\frac{1}{x} \\to 0$ per $x \\to +\\infty$, $$\\lim_{x \\to +\\infty} \\frac{f(x)}{g(x)} = \\lim_{x \\to +\\infty} \\frac{1}{1 + \\frac{1}{x}} = 1 = \\ell \\in (0, +\\infty).$$</li>
  <li><strong>Conclusione.</strong> Il limite è finito e strettamente positivo, quindi $f$ e $g$ hanno lo stesso carattere. Poiché $\\int_1^{+\\infty} \\frac{1}{x^2} \\, dx$ converge ($\\alpha = 2 \\gt 1$), anche $\\int_1^{+\\infty} \\frac{1}{x^2+x} \\, dx$ converge.</li>
</ol>
<p><strong>Schema operativo da memorizzare.</strong> Per applicare il criterio si procede sempre così: (i) individuare l'unico estremo problematico; (ii) scrivere il comportamento dominante dell'integranda in quell'estremo e assumerlo come $g$; (iii) controllare il segno definitivo di $f$ e $g$; (iv) calcolare $\\lim f/g$ e verificare che sia in $(0,+\\infty)$; (v) concludere leggendo il carattere di $g$ sulla tabella dei campioni.</p>`
      },
      {
        id: "s44-casi-limite",
        type: "note_box",
        title: "Casi limite $\\ell = 0$ ed $\\ell = +\\infty$",
        icon: "🧭",
        content: `<p>Nei casi in cui il limite del rapporto assuma i valori estremi $0$ oppure $+\\infty$, l'equivalenza bilaterale <strong>decade</strong> e si ottengono implicazioni unidirezionali.</p>
<p><strong>1. Caso $\\ell = 0$:</strong></p>
<p>$$\\lim_{x \\to b^-} \\frac{f(x)}{g(x)} = 0.$$</p>
<p>In tal caso $f(x) = o(g(x))$ per $x \\to b^-$, cioè $f$ è «più piccola» di $g$ vicino all'estremo problematico. Scelto un qualsiasi $\\varepsilon \\gt 0$, definitivamente per $x \\to b^-$ si ha</p>
<p>$$\\frac{f(x)}{g(x)} \\lt \\varepsilon \\Rightarrow f(x) \\le \\varepsilon g(x).$$</p>
<p>Di conseguenza, per il criterio del confronto:</p>
<p>$$g \\text{ è ISI} \\Rightarrow f \\text{ è ISI}.$$</p>
<p>Il viceversa <em>non vale</em>: se $f$ converge non si può dedurre nulla su $g$, e se $g$ diverge non si può dedurre nulla su $f$.</p>
<p><strong>2. Caso $\\ell = +\\infty$:</strong></p>
<p>$$\\lim_{x \\to b^-} \\frac{f(x)}{g(x)} = +\\infty.$$</p>
<p>In tal caso $g(x) = o(f(x))$ per $x \\to b^-$, cioè $f$ è «più grande» di $g$. Fissato un qualsiasi valore soglia $M \\gt 0$, definitivamente per $x \\to b^-$ si ha</p>
<p>$$\\frac{f(x)}{g(x)} \\gt M \\Rightarrow f(x) \\ge M g(x).$$</p>
<p>Di conseguenza, per il criterio del confronto:</p>
<p>$$f \\text{ è ISI} \\Rightarrow g \\text{ è ISI},$$</p>
<p>oppure, in forma contronominale,</p>
<p>$$g \\text{ diverge a } +\\infty \\Rightarrow f \\text{ diverge a } +\\infty.$$</p>
<p>Anche in questo caso il viceversa non è valido.</p>`,
        extra_content: `<p>In sintesi, nei casi limite l'informazione utile si ottiene solo «<strong>nel verso favorevole</strong>»: con $\\ell = 0$ si sfrutta la <em>convergenza della maggiorante</em> $g$, con $\\ell = +\\infty$ si sfrutta la <em>divergenza della minorante</em> $g$.</p>`,
        table_compare: {
          headers: ["Valore di $\\ell$", "Relazione asintotica", "Implicazione valida", "Verso che cade"],
          rows: [
            ["$\\ell \\in (0,+\\infty)$", "$f \\sim \\ell g$", "$f$ ISI $\\Leftrightarrow$ $g$ ISI", "nessuno"],
            ["$\\ell = 0$", "$f = o(g)$", "$g$ ISI $\\Rightarrow$ $f$ ISI", "$f$ ISI $\\Rightarrow$ $g$ ISI"],
            ["$\\ell = +\\infty$", "$g = o(f)$", "$f$ ISI $\\Rightarrow$ $g$ ISI", "$g$ ISI $\\Rightarrow$ $f$ ISI"]
          ]
        }
      },
      {
        id: "s44-esercizi-intro",
        type: "integrazione_box",
        title: "Integrazione — non detto dal docente",
        icon: "📝",
        content: `<p>Esercizi sui contenuti di questa lezione, generati dal verificatore e non svolti dal docente. Le soluzioni sono nel box sotto ogni traccia.</p>`
      },
      {
        id: "s44-es-teoria-1",
        type: "esercizio",
        title: "Teoria 1",
        kind: "teoria",
        source: "integrazione",
        icon: "📘",
        content: `<p>Enunciare i due integrali campione di potenze, $\\int_1^{+\\infty} \\frac{1}{x^\\alpha}\\,dx$ e $\\int_0^1 \\frac{1}{x^\\alpha}\\,dx$, giustificandoli con il calcolo diretto e spiegando perché le condizioni su $\\alpha$ risultano opposte e perché $\\alpha = 1$ diverge in entrambi i casi.</p>`,
        solution: `<p><strong>Premessa.</strong> Per $\\alpha \\ne 1$ una primitiva di $x^{-\\alpha}$ è</p>
<p>$$\\frac{x^{1-\\alpha}}{1-\\alpha}.$$</p>
<p><strong>Blocco 1 — Comportamento all'infinito.</strong></p>
<p>$$\\int_1^{\\omega} x^{-\\alpha}\\,dx = \\frac{\\omega^{1-\\alpha}-1}{1-\\alpha}.$$</p>
<p>Per $\\omega \\to +\\infty$:</p>
<ul>
  <li>se $\\alpha \\gt 1$ allora $1-\\alpha \\lt 0$ e $\\omega^{1-\\alpha} \\to 0$, quindi $$\\lim_{\\omega \\to +\\infty}\\frac{\\omega^{1-\\alpha}-1}{1-\\alpha} = \\frac{-1}{1-\\alpha} = \\frac{1}{\\alpha-1} \\lt +\\infty \\quad \\text{(convergenza)};$$</li>
  <li>se $\\alpha \\lt 1$ allora $1-\\alpha \\gt 0$ e $\\omega^{1-\\alpha} \\to +\\infty$, quindi l'integrale <strong>diverge</strong> a $+\\infty$.</li>
</ul>
<p><strong>Blocco 2 — Comportamento nell'origine.</strong></p>
<p>$$\\int_\\varepsilon^1 x^{-\\alpha}\\,dx = \\frac{1-\\varepsilon^{1-\\alpha}}{1-\\alpha}.$$</p>
<p>Per $\\varepsilon \\to 0^+$:</p>
<ul>
  <li>se $\\alpha \\lt 1$ allora $1-\\alpha \\gt 0$ e $\\varepsilon^{1-\\alpha} \\to 0$, quindi $$\\lim_{\\varepsilon \\to 0^+}\\frac{1-\\varepsilon^{1-\\alpha}}{1-\\alpha} = \\frac{1}{1-\\alpha} \\lt +\\infty \\quad \\text{(convergenza)};$$</li>
  <li>se $\\alpha \\gt 1$ allora numeratore e denominatore sono <em>entrambi negativi</em>; conviene riscrivere il rapporto cambiando segno a entrambi: $$\\frac{1-\\varepsilon^{1-\\alpha}}{1-\\alpha} = \\frac{\\varepsilon^{1-\\alpha}-1}{\\alpha-1} \\overset{\\varepsilon \\to 0^+}{\\longrightarrow} +\\infty,$$ poiché $1-\\alpha \\lt 0$ implica $\\varepsilon^{1-\\alpha} \\to +\\infty$ mentre $\\alpha - 1 \\gt 0$. Dunque <strong>divergenza</strong>.</li>
</ul>
<p>In conclusione: $\\int_1^{+\\infty} x^{-\\alpha}\\,dx$ converge se e solo se $\\alpha \\gt 1$, mentre $\\int_0^1 x^{-\\alpha}\\,dx$ converge se e solo se $\\alpha \\lt 1$. Le condizioni sono opposte perché i due estremi <em>chiedono cose diverse</em>: all'infinito l'area è finita solo se la funzione si schiaccia su zero abbastanza in fretta, e questo richiede un esponente <strong>grande</strong>; nell'origine l'area è finita solo se la funzione esplode abbastanza lentamente, e questo richiede un esponente <strong>piccolo</strong>.</p>
<p><strong>Blocco 3 — Il caso critico $\\alpha = 1$.</strong> Qui la primitiva è $\\log x$ e si ha</p>
<p>$$\\int_1^{\\omega} \\frac{dx}{x} = \\log \\omega \\overset{\\omega \\to +\\infty}{\\longrightarrow} +\\infty, \\qquad \\int_\\varepsilon^1 \\frac{dx}{x} = -\\log \\varepsilon \\overset{\\varepsilon \\to 0^+}{\\longrightarrow} +\\infty,$$</p>
<p>quindi $\\alpha = 1$ produce divergenza <em>da entrambe le parti</em>.</p>
<p>Di conseguenza $\\int_0^{+\\infty} x^{-\\alpha}\\,dx = +\\infty$ per ogni $\\alpha \\in \\mathbb{R}$, perché le condizioni $\\alpha \\lt 1$ e $\\alpha \\gt 1$ non sono mai soddisfatte simultaneamente.</p>`
      },
      {
        id: "s44-es-teoria-2",
        type: "esercizio",
        title: "Teoria 2",
        kind: "teoria",
        source: "integrazione",
        icon: "📘",
        content: `<p>Enunciare il criterio del confronto per integrali impropri su $[a,b)$ con $a \\lt b \\le +\\infty$, specificando tutte le ipotesi, e spiegare quale ruolo gioca l'ipotesi di segno, esibendo un controesempio in cui essa viene a mancare.</p>`,
        solution: `<p><strong>Enunciato.</strong> Siano $f,g \\colon [a,b) \\to \\mathbb{R}$ con $f,g \\in \\mathcal{R}[a,\\omega]$ per ogni $\\omega \\in [a,b)$ e si supponga $0 \\le f(x) \\le g(x)$ definitivamente per $x \\to b^-$. Allora:</p>
<ol>
  <li>se $g$ è integrabile in senso improprio in $[a,b)$ lo è anche $f$;</li>
  <li>se $f$ non è integrabile in senso improprio (cioè $\\int_a^b f = +\\infty$) allora neppure $g$ lo è.</li>
</ol>
<p><strong>Ruolo dell'ipotesi di segno.</strong> Serve a garantire, tramite il lemma sulla monotonia, che le funzioni integrali $F(\\omega) = \\int_{x_0}^{\\omega} f$ e $G(\\omega) = \\int_{x_0}^{\\omega} g$ siano <em>non decrescenti</em>: solo così i limiti per $\\omega \\to b^-$ esistono certamente in $\\mathbb{R} \\cup \\{+\\infty\\}$ e la disuguaglianza $F(\\omega) \\le G(\\omega)$ può essere passata al limite, con l'alternativa secca convergenza/divergenza a $+\\infty$ (nessuna indeterminazione).</p>
<p><strong>Controesempio.</strong> Senza l'ipotesi $f \\ge 0$ la tesi è falsa: su $[1,+\\infty)$ si prenda</p>
<p>$$f(x) = -\\frac{1}{x}, \\qquad g(x) = \\frac{1}{x^2}.$$</p>
<p>Vale $f(x) \\le g(x)$ per ogni $x \\ge 1$ e $\\int_1^{+\\infty} \\frac{1}{x^2}\\,dx$ converge, ma</p>
<p>$$\\int_1^{\\omega} \\left(-\\frac{1}{x}\\right) dx = -\\log \\omega \\overset{\\omega \\to +\\infty}{\\longrightarrow} -\\infty,$$</p>
<p>quindi $f$ non è integrabile in senso improprio. La disuguaglianza puntuale, da sola, non basta: serve che il membro piccolo sia <strong>non negativo</strong>.</p>`
      },
      {
        id: "s44-es-teoria-3",
        type: "esercizio",
        title: "Teoria 3",
        kind: "teoria",
        source: "integrazione",
        icon: "📘",
        content: `<p>Discutere i casi limite $\\ell = 0$ e $\\ell = +\\infty$ del criterio del confronto asintotico: quali implicazioni restano valide, come si dimostrano e perché le implicazioni inverse cadono (si forniscano controesempi espliciti).</p>`,
        solution: `<p>Siano $f,g$ definitivamente positive e localmente integrabili su $[a,b)$.</p>
<p><strong>Caso $\\ell = \\lim_{x \\to b^-} \\frac{f(x)}{g(x)} = 0$.</strong> Fissato $\\varepsilon = 1$, definitivamente $\\frac{f(x)}{g(x)} \\lt 1$, cioè $0 \\le f(x) \\le g(x)$; per il criterio del confronto si ottiene solo l'implicazione</p>
<p>$$g \\text{ ISI} \\Rightarrow f \\text{ ISI}$$</p>
<p>(equivalentemente: $f$ divergente $\\Rightarrow$ $g$ divergente).</p>
<p><strong>Caso $\\ell = +\\infty$.</strong> Fissato $M = 1$, definitivamente $\\frac{f(x)}{g(x)} \\gt 1$, cioè $0 \\le g(x) \\le f(x)$; resta solo</p>
<p>$$f \\text{ ISI} \\Rightarrow g \\text{ ISI},$$</p>
<p>ossia in forma contronominale: $g$ divergente $\\Rightarrow$ $f$ divergente.</p>
<p><strong>Le implicazioni inverse cadono.</strong></p>
<ul>
  <li>Con $\\ell = 0$: su $[1,+\\infty)$ siano $f(x) = \\frac{1}{x^2}$ e $g(x) = \\frac{1}{x}$; allora $\\frac{f}{g} = \\frac{1}{x} \\to 0$, $g$ diverge ($\\alpha = 1$) ma $f$ converge ($\\alpha = 2 \\gt 1$): dalla divergenza di $g$ non si deduce nulla su $f$.</li>
  <li>Con $\\ell = +\\infty$: scambiando i ruoli, $f(x) = \\frac{1}{x}$ e $g(x) = \\frac{1}{x^2}$ danno $\\frac{f}{g} = x \\to +\\infty$, $f$ diverge ma $g$ converge: dalla divergenza di $f$ non si deduce nulla su $g$.</li>
</ul>
<p>In sintesi, nei casi limite si sfrutta solo il verso favorevole: con $\\ell = 0$ la convergenza della maggiorante, con $\\ell = +\\infty$ la divergenza della minorante.</p>`
      },
      {
        id: "s44-es-scritto-1",
        type: "esercizio",
        title: "Scritto 1",
        kind: "scritto",
        source: "integrazione",
        icon: "✏️",
        content: `<p>Studiare il carattere dell'integrale improprio</p>
<p>$$\\int_1^{+\\infty} \\frac{2+\\sin x}{x^3}\\,dx.$$</p>`,
        solution: `<p>La funzione $f(x) = \\frac{2+\\sin x}{x^3}$ è continua su $[1,+\\infty)$, quindi localmente integrabile; l'unico estremo problematico è $+\\infty$.</p>
<p>Poiché $-1 \\le \\sin x \\le 1$ si ha $1 \\le 2+\\sin x \\le 3$ e dunque, essendo $x^3 \\gt 0$ per $x \\ge 1$,</p>
<p>$$0 \\lt \\frac{1}{x^3} \\le \\frac{2+\\sin x}{x^3} \\le \\frac{3}{x^3} \\qquad \\forall x \\ge 1.$$</p>
<p>In particolare $f$ è positiva, quindi sono soddisfatte le ipotesi di segno del criterio del confronto. L'integrale della maggiorante</p>
<p>$$\\int_1^{+\\infty} \\frac{3}{x^3}\\,dx = 3\\int_1^{+\\infty} \\frac{1}{x^3}\\,dx$$</p>
<p>converge, perché è un campione di potenze all'infinito con $\\alpha = 3 \\gt 1$ (e vale $3 \\cdot \\frac{1}{3-1} = \\frac{3}{2}$). Per il criterio del confronto anche $\\int_1^{+\\infty} \\frac{2+\\sin x}{x^3}\\,dx$ <strong>converge</strong>, e dalla minorazione $\\int_1^{+\\infty} \\frac{dx}{x^3} = \\frac{1}{2}$ si ricava la stima</p>
<p>$$\\frac{1}{2} \\le \\int_1^{+\\infty} \\frac{2+\\sin x}{x^3}\\,dx \\le \\frac{3}{2}.$$</p>
<p>Si osservi che qui il confronto <em>asintotico</em> con $g(x) = \\frac{1}{x^3}$ non è applicabile direttamente, perché $\\frac{f(x)}{g(x)} = 2+\\sin x$ non ammette limite per $x \\to +\\infty$: è il confronto puntuale a risolvere l'esercizio.</p>`
      },
      {
        id: "s44-es-scritto-2",
        type: "esercizio",
        title: "Scritto 2",
        kind: "scritto",
        source: "integrazione",
        icon: "✏️",
        content: `<p>Stabilire se la funzione $f(x) = \\frac{1}{\\sqrt{x}\\,(1+x^2)}$ è integrabile in senso improprio in $(0,+\\infty)$.</p>`,
        solution: `<p>La funzione è continua e strettamente positiva su $(0,+\\infty)$, quindi localmente integrabile; gli estremi problematici sono <em>due</em>: $x = 0$ (dove $f$ è illimitata) e $x = +\\infty$. Per la definizione di integrabilità impropria su $(a,b)$ scegliamo il punto intermedio $c = 1$ e studiamo separatamente $\\int_0^1 f$ e $\\int_1^{+\\infty} f$.</p>
<p><strong>Estremo $x \\to 0^+$.</strong> Prendiamo $g(x) = \\frac{1}{\\sqrt{x}} = \\frac{1}{x^{1/2}}$; allora</p>
<p>$$\\frac{f(x)}{g(x)} = \\frac{1}{1+x^2} \\overset{x \\to 0^+}{\\longrightarrow} 1 \\in (0,+\\infty).$$</p>
<p>Poiché $\\int_0^1 \\frac{dx}{x^{1/2}}$ converge (campione nell'origine con $\\alpha = \\frac{1}{2} \\lt 1$), per il confronto asintotico converge anche $\\int_0^1 f(x)\\,dx$.</p>
<p><strong>Estremo $x \\to +\\infty$.</strong> Prendiamo $g(x) = \\frac{1}{x^{5/2}}$; allora</p>
<p>$$\\frac{f(x)}{g(x)} = \\frac{x^{5/2}}{\\sqrt{x}\\,(1+x^2)} = \\frac{x^2}{1+x^2} \\overset{x \\to +\\infty}{\\longrightarrow} 1 \\in (0,+\\infty).$$</p>
<p>Poiché $\\int_1^{+\\infty} \\frac{dx}{x^{5/2}}$ converge (campione all'infinito con $\\alpha = \\frac{5}{2} \\gt 1$), per il confronto asintotico converge anche $\\int_1^{+\\infty} f(x)\\,dx$.</p>
<p>Entrambi i contributi sono finiti, quindi $f$ è integrabile in senso improprio in $(0,+\\infty)$ e</p>
<p>$$\\int_0^{+\\infty} \\frac{dx}{\\sqrt{x}\\,(1+x^2)} = \\int_0^1 f(x)\\,dx + \\int_1^{+\\infty} f(x)\\,dx \\lt +\\infty,$$</p>
<p>valore che non dipende dalla scelta di $c = 1$.</p>`
      },
      {
        id: "s44-es-scritto-3",
        type: "esercizio",
        title: "Scritto 3",
        kind: "scritto",
        source: "integrazione",
        icon: "✏️",
        content: `<p>Determinare per quali valori del parametro $\\alpha \\in \\mathbb{R}$ converge l'integrale improprio</p>
<p>$$\\int_0^{+\\infty} \\frac{x^\\alpha}{1+x^3}\\,dx.$$</p>`,
        solution: `<p>Per ogni $x \\gt 0$ l'integranda $f(x) = \\frac{x^\\alpha}{1+x^3}$ è continua e strettamente positiva, dunque localmente integrabile in $(0,+\\infty)$ e il suo integrale o converge o diverge a $+\\infty$ (non può essere indeterminato). Gli estremi da esaminare sono $x = 0$ (dove $f$ è illimitata se $\\alpha \\lt 0$) e $x = +\\infty$; spezziamo in $c = 1$.</p>
<p><strong>Comportamento per $x \\to 0^+$.</strong> Confrontiamo con $g(x) = x^\\alpha = \\frac{1}{x^{-\\alpha}}$:</p>
<p>$$\\frac{f(x)}{g(x)} = \\frac{1}{1+x^3} \\overset{x \\to 0^+}{\\longrightarrow} 1 \\in (0,+\\infty).$$</p>
<p>Per il confronto asintotico, $\\int_0^1 f$ ha lo stesso carattere di $\\int_0^1 \\frac{dx}{x^{-\\alpha}}$, che è il campione nell'origine con esponente $-\\alpha$: converge se e solo se $-\\alpha \\lt 1$, cioè $\\alpha \\gt -1$. (Per $\\alpha \\ge 0$ l'integrale su $[0,1]$ è in realtà proprio, in accordo con la condizione trovata.)</p>
<p><strong>Comportamento per $x \\to +\\infty$.</strong> Confrontiamo con $g(x) = x^{\\alpha-3} = \\frac{1}{x^{3-\\alpha}}$:</p>
<p>$$\\frac{f(x)}{g(x)} = \\frac{x^{\\alpha}}{1+x^3} \\cdot x^{3-\\alpha} = \\frac{x^3}{1+x^3} \\overset{x \\to +\\infty}{\\longrightarrow} 1 \\in (0,+\\infty).$$</p>
<p>Quindi $\\int_1^{+\\infty} f$ ha lo stesso carattere di $\\int_1^{+\\infty} \\frac{dx}{x^{3-\\alpha}}$, campione all'infinito con esponente $3-\\alpha$: converge se e solo se $3-\\alpha \\gt 1$, cioè $\\alpha \\lt 2$.</p>
<p>L'integrale di partenza converge se e solo se convergono <em>entrambi</em> i pezzi, cioè</p>
<p>$$\\begin{cases} \\alpha \\gt -1 \\\\ \\alpha \\lt 2 \\end{cases} \\Leftrightarrow \\alpha \\in (-1,2).$$</p>
<p>Per $\\alpha \\le -1$ diverge a $+\\infty$ il contributo vicino a $0$, per $\\alpha \\ge 2$ diverge a $+\\infty$ il contributo all'infinito; in entrambi i casi, essendo $f \\gt 0$, l'integrale vale $+\\infty$. <strong>Conclusione:</strong> convergenza se e solo se $-1 \\lt \\alpha \\lt 2$.</p>`
      }
    ],

    oral_cards: [
      {
        type: "formula",
        front: "Enuncia i due integrali campione di potenze e la condizione di convergenza di ciascuno.",
        back: "All'infinito: $\\int_1^{+\\infty} \\frac{dx}{x^\\alpha}$ converge se $\\alpha \\gt 1$, diverge a $+\\infty$ se $\\alpha \\le 1$. Nell'origine: $\\int_0^1 \\frac{dx}{x^\\alpha}$ converge se $\\alpha \\lt 1$, diverge a $+\\infty$ se $\\alpha \\ge 1$. Le condizioni sono opposte: all'infinito serve che la funzione si schiacci in fretta (esponente grande), nell'origine che esploda lentamente (esponente piccolo). Il caso critico $\\alpha = 1$ diverge in entrambi i casi perché la primitiva è $\\log x$, illimitata sia per $x \\to +\\infty$ sia per $x \\to 0^+$."
      },
      {
        type: "tranello",
        front: "Perché $\\int_0^{+\\infty} \\frac{dx}{t^\\alpha}$ diverge per ogni $\\alpha \\in \\mathbb{R}$?",
        back: "Perché ha due punti problematici, $t = 0$ e $t = +\\infty$, e per definizione converge solo se convergono separatamente $\\int_0^1 \\frac{dt}{t^\\alpha}$ (che richiede $\\alpha \\lt 1$) e $\\int_1^{+\\infty} \\frac{dt}{t^\\alpha}$ (che richiede $\\alpha \\gt 1$). Le due condizioni sono incompatibili, quindi l'integrale vale sempre $+\\infty$."
      },
      {
        type: "definizione",
        front: "Quando una funzione $f \\colon (a,b) \\to \\mathbb{R}$ localmente integrabile si dice integrabile in senso improprio (ISI) su $(a,b)$?",
        back: "Se, scelto un arbitrario punto intermedio $c \\in (a,b)$, $f$ è ISI sia in $(a,c]$ sia in $[c,b)$. In tal caso si pone $\\int_a^b f = \\int_a^c f + \\int_c^b f$. La definizione è ben posta: cambiando $c$ in $c'$ gli integrali differiscono solo per l'integrale proprio $\\int_c^{c'} f$, che è un numero reale finito."
      },
      {
        type: "tranello",
        front: "Quanto vale $\\int_{-1}^1 \\frac{dx}{x}$?",
        back: "Non esiste: né come numero reale né come $\\pm\\infty$. Scrivere $[\\log|x|]_{-1}^1 = 0$ è un ERRORE, perché il teorema fondamentale richiede la continuità su tutto $[-1,1]$ mentre $1/x$ non è definita in $x = 0$. Studiando i due lati si trova $\\int_0^1 \\frac{dx}{x} = +\\infty$ e $\\int_{-1}^0 \\frac{dx}{x} = -\\infty$: la scrittura $-\\infty + (+\\infty)$ non è definita e non autorizza cancellazioni."
      },
      {
        type: "domanda",
        front: "Come si individuano i punti da separare prima di studiare un integrale improprio?",
        back: "Si cercano: (i) gli estremi illimitati $+\\infty$ e $-\\infty$; (ii) gli asintoti verticali e i punti di non limitatezza. Per ogni singolarità interna si studiano separatamente entrambi i lati; per una singolarità di bordo si considera solo il lato interno all'intervallo di integrazione. Solo dopo aver verificato che tutti i contributi sono finiti si possono sommare i risultati parziali."
      },
      {
        type: "dimostrazione",
        front: "Dimostra il lemma di monotonia della funzione integrale per $f \\ge 0$ definitivamente.",
        back: "Esiste $x_0 \\in [a,b)$ con $f(x) \\ge 0$ su $[x_0,b)$. Per $\\gamma_1 \\lt \\gamma_2$ in $[x_0,b)$ si ha $F(\\gamma_2) - F(\\gamma_1) = \\int_{\\gamma_1}^{\\gamma_2} f(x)\\,dx \\ge 0$ per monotonia dell'integrale di Riemann, quindi $F$ è non decrescente. Per il teorema sul limite delle funzioni monotone, $\\lim_{\\gamma \\to b^-} F(\\gamma) = \\sup_{\\gamma \\in [x_0,b)} F(\\gamma) \\in \\mathbb{R} \\cup \\{+\\infty\\}$: il limite esiste sempre."
      },
      {
        type: "domanda",
        front: "Perché per funzioni a segno definitivamente costante l'integrale improprio non può essere indeterminato?",
        back: "Perché il lemma garantisce che la funzione integrale $F$ è definitivamente monotona: se $f \\ge 0$ definitivamente, $F$ è non decrescente e il suo limite esiste sempre, finito (convergenza) o $+\\infty$ (divergenza). Se $f \\le 0$ definitivamente si applica il risultato a $-f$ e il limite è finito o $-\\infty$. L'integranda $f$ può oscillare (ad es. $|\\sin x|$), ma la sua funzione integrale no: è questo che rende possibili i criteri di confronto, che infatti richiedono tutti un'ipotesi di segno."
      },
      {
        type: "definizione",
        front: "Enuncia il criterio del confronto per integrali impropri su $[a,b)$.",
        back: "Siano $f,g \\colon [a,b) \\to \\mathbb{R}$ localmente integrabili, definitivamente non negative, con $0 \\le f(x) \\le g(x)$ definitivamente per $x \\to b^-$. Allora: (1) se $g$ è ISI in $[a,b)$ lo è anche $f$; (2) se $f$ non è ISI (diverge a $+\\infty$) allora neppure $g$ lo è. Nota: basta la non negatività, la positività stretta non serve mai nella dimostrazione."
      },
      {
        type: "definizione",
        front: "Enuncia il criterio del confronto asintotico e spiega come si usa in pratica.",
        back: "Se $f,g$ sono definitivamente positive su $[a,b)$, localmente integrabili, e $\\lim_{x \\to b^-} \\frac{f(x)}{g(x)} = \\ell \\in (0,+\\infty)$, allora $f$ è ISI in $[a,b)$ se e solo se lo è $g$. In pratica: (i) individuare l'estremo problematico; (ii) assumere come $g$ il comportamento dominante dell'integranda in quell'estremo; (iii) controllare il segno definitivo; (iv) calcolare $\\lim f/g$ e verificare che stia in $(0,+\\infty)$; (v) concludere leggendo il carattere di $g$ sulla tabella dei campioni."
      },
      {
        type: "tranello",
        front: "Che cosa si può concludere se $\\lim_{x \\to b^-} f/g = 0$ oppure $= +\\infty$?",
        back: "Solo implicazioni unidirezionali. Se $\\ell = 0$ allora $f = o(g)$ e definitivamente $f \\le \\varepsilon g$: si ottiene $g$ ISI $\\Rightarrow$ $f$ ISI, ma non il viceversa (es. $f = 1/x^2$, $g = 1/x$: $g$ diverge, $f$ converge). Se $\\ell = +\\infty$ allora $g = o(f)$ e definitivamente $f \\ge Mg$: si ottiene $f$ ISI $\\Rightarrow$ $g$ ISI, cioè $g$ divergente $\\Rightarrow$ $f$ divergente, ma non il viceversa. Si sfrutta solo il verso favorevole."
      },
      {
        type: "domanda",
        front: "Perché nell'esempio $\\int_1^{+\\infty} \\frac{|\\sin x|}{x^2}\\,dx$ è essenziale che il criterio richieda solo la non negatività?",
        back: "Perché $\\frac{|\\sin x|}{x^2}$ si annulla in tutti i multipli positivi di $\\pi$, quindi non è strettamente positiva. L'ipotesi $0 \\le f$ è comunque soddisfatta e, dalla stima $\\frac{|\\sin x|}{x^2} \\le \\frac{1}{x^2}$ con $\\int_1^{+\\infty} \\frac{dx}{x^2}$ convergente ($\\alpha = 2 \\gt 1$), il confronto dà la convergenza."
      },
      {
        type: "formula",
        front: "Qual è il campione esponenziale all'infinito e quando converge?",
        back: "$\\int_0^{+\\infty} e^{-ax}\\,dx = \\frac{1}{a}$ se $a \\gt 0$, mentre vale $+\\infty$ se $a \\le 0$. Dunque converge se e solo se $a \\gt 0$, cioè se e solo se l'esponenziale è decrescente e infinitesimo all'infinito. Per $a = 0$ l'integranda è costantemente $1$ e $\\int_0^\\omega 1\\,dx = \\omega \\to +\\infty$."
      },
      {
        type: "formula",
        front: "Quali sono i campioni logaritmici e come si dimostrano?",
        back: "$\\int_2^{+\\infty} \\frac{dx}{x \\log^\\alpha x} = \\int_0^{1/2} \\frac{dx}{x(-\\log x)^\\alpha}$: convergono se $\\alpha \\gt 1$, divergono a $+\\infty$ se $\\alpha \\le 1$. Si dimostrano con la sostituzione $u = \\log x$ (rispettivamente $u = -\\log x$), che li riconduce a $\\int_{\\log 2}^{+\\infty} \\frac{du}{u^\\alpha}$, campione di potenze all'infinito. Funziona perché $\\frac{1}{x}$ è esattamente la derivata di $\\log x$."
      }
    ]
};

