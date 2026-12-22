const LESSON = {
    id: "L38", date: "Lezione 41 — 10 Dic 2026",
    title: "Integrazione delle Funzioni Razionali",
    abstract: "Studio sistematico dell'integrazione delle funzioni razionali fratte: divisione con resto, fattorizzazione reale del denominatore e decomposizione in fratti semplici. Tutto si riconduce a due modelli elementari — il logaritmo e l'arcotangente.",

    sections: [
      {
        id: "s41-definizione",
        type: "section",
        title: "Definizione e funzioni di riferimento",
        icon: "📐",
        content: `<p>In questa lezione si affronta lo studio sistematico dell'integrazione delle funzioni razionali fratte, ovvero funzioni che si presentano nella forma del quoziente di due polinomi. L'obiettivo fondamentale è <strong>ricondurre qualsiasi integrale razionale a una combinazione lineare di integrali elementari noti</strong>, i cui prototipi fondamentali sono legati alla funzione logaritmo e alla funzione arcotangente.</p>`,
        subsections: [
          {
            subtitle: "Funzione razionale (definizione)",
            content: `<p>Una funzione si dice <strong>razionale</strong> (o razionale fratta) se è esprimibile come rapporto di due polinomi a coefficienti reali:</p>
<p>$$f(x) = \\frac{P(x)}{Q(x)},$$</p>
<p>dove si richiede che $Q(x) \\not\\equiv 0$, cioè che il polinomio $Q$ non sia il polinomio identicamente nullo. Il <strong>dominio naturale</strong> di $f$ è allora</p>
<p>$$\\operatorname{dom}(f) = \\{ x \\in \\mathbb{R} : Q(x) \\neq 0 \\},$$</p>
<p>ossia l'insieme dei punti in cui il denominatore <strong>non si annulla</strong>.</p>`
          },
          {
            subtitle: "Due condizioni da non confondere",
            content: `<p>Occorre distinguere con attenzione le due richieste:</p>
<ul>
  <li>$Q(x) \\not\\equiv 0$ è una condizione <strong>sul polinomio</strong>: serve soltanto affinché la scrittura $P/Q$ abbia senso come funzione razionale;</li>
  <li>$Q(x) \\neq 0$ è una condizione <strong>puntuale</strong>: individua i singoli punti in cui la funzione è effettivamente definita.</li>
</ul>
<p>Un polinomio non identicamente nullo di grado $n \\ge 1$ si annulla al più in $n$ punti: il dominio naturale è dunque $\\mathbb{R}$ privato di un numero finito di punti, cioè i punti esclusi dal dominio della rappresentazione $P/Q$. Tale insieme è un'unione finita di intervalli aperti disgiunti.</p>
<p><em>Precisazione.</em> Questi punti esclusi sono <strong>poli</strong> solo se restano zeri del denominatore <em>dopo</em> aver cancellato gli eventuali fattori comuni a $P$ e $Q$. Per esempio $\\frac{x-1}{(x-1)(x+2)}$ non è definita in $x=1$, ma lì la singolarità è eliminabile (la funzione coincide con $\\frac{1}{x+2}$ sul suo dominio): l'unico vero polo è $x=-2$.</p>`
          },
          {
            subtitle: "Primitive su ciascun intervallo del dominio",
            content: `<p>Quando scriviamo una primitiva di una funzione razionale, ad esempio</p>
<p>$$\\int \\frac{1}{x}\\,dx = \\log|x| + c,$$</p>
<p>l'uguaglianza va intesa <strong>su ciascun intervallo del dominio separatamente</strong>. Infatti il teorema che caratterizza le primitive di una funzione a meno di una costante additiva vale su un <strong>intervallo</strong>: se il dominio è sconnesso (come $(-\\infty,0) \\cup (0,+\\infty)$), la costante additiva può essere scelta in modo <strong>diverso</strong> su ogni intervallo.</p>
<p>La scrittura con un'unica costante $c$ è quindi un abuso di notazione comodo, ma nei problemi concreti (ad esempio nei problemi di Cauchy) bisogna lavorare sull'intervallo del dominio che contiene il punto di interesse. Lo stesso vale per tutte le primitive calcolate negli esempi che seguono, i cui integrandi hanno poli: le formule finali valgono su ogni intervallo in cui il denominatore non si annulla.</p>`
          },
          {
            subtitle: "I modelli di riferimento",
            content: `<p>L'intera teoria dell'integrazione delle funzioni razionali poggia su <strong>due integrali notevoli di riferimento</strong>:</p>
<p>1. L'integrale che genera il logaritmo:</p>
<p>$$\\int \\frac{1}{x}\\,dx = \\log|x| + c.$$</p>
<figure class="figura" data-id="analisi1_lez41a_g1"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez41a_g1-figure_1">
  <g id="analisi1_lez41a_g1-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez41a_g1-axes_1">
   <g id="analisi1_lez41a_g1-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez41a_g1-matplotlib.axis_1">
    <g id="analisi1_lez41a_g1-xtick_1">
     <g id="analisi1_lez41a_g1-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_2">
      <defs>
       <path id="analisi1_lez41a_g1-mc8cee7561f" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez41a_g1-mc8cee7561f" x="44.8" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_1">
      <!-- -4 -->
      <g style="fill: currentColor" transform="translate(39.316328 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez41a_g1-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez41a_g1-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-17" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g1-xtick_2">
     <g id="analisi1_lez41a_g1-line2d_3">
      <path d="M 116 364 
L 116 24 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez41a_g1-mc8cee7561f" x="116" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_2">
      <!-- -3 -->
      <g style="fill: currentColor" transform="translate(110.516328 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez41a_g1-DejaVuSans-16" d="M 2597 2516 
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
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-16" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g1-xtick_3">
     <g id="analisi1_lez41a_g1-line2d_5">
      <path d="M 187.2 364 
L 187.2 24 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez41a_g1-mc8cee7561f" x="187.2" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_3">
      <!-- -2 -->
      <g style="fill: currentColor" transform="translate(181.716328 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez41a_g1-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-15" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g1-xtick_4">
     <g id="analisi1_lez41a_g1-line2d_7">
      <path d="M 258.4 364 
L 258.4 24 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez41a_g1-mc8cee7561f" x="258.4" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_4">
      <!-- -1 -->
      <g style="fill: currentColor" transform="translate(252.916328 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez41a_g1-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-14" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g1-xtick_5">
     <g id="analisi1_lez41a_g1-line2d_9">
      <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez41a_g1-mc8cee7561f" x="329.6" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_5">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(326.100625 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez41a_g1-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g1-xtick_6">
     <g id="analisi1_lez41a_g1-line2d_11">
      <path d="M 400.8 364 
L 400.8 24 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez41a_g1-mc8cee7561f" x="400.8" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_6">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(397.300625 208.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g1-xtick_7">
     <g id="analisi1_lez41a_g1-line2d_13">
      <path d="M 472 364 
L 472 24 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez41a_g1-mc8cee7561f" x="472" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_7">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(468.500625 208.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g1-xtick_8">
     <g id="analisi1_lez41a_g1-line2d_15">
      <path d="M 543.2 364 
L 543.2 24 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez41a_g1-mc8cee7561f" x="543.2" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_8">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(539.700625 208.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g1-xtick_9">
     <g id="analisi1_lez41a_g1-line2d_17">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez41a_g1-mc8cee7561f" x="614.4" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_9">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(610.900625 208.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez41a_g1-matplotlib.axis_2">
    <g id="analisi1_lez41a_g1-ytick_1">
     <g id="analisi1_lez41a_g1-line2d_19">
      <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_20">
      <defs>
       <path id="analisi1_lez41a_g1-m437add0dc7" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez41a_g1-m437add0dc7" x="329.6" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_10">
      <!-- -4 -->
      <g style="fill: currentColor" transform="translate(312.132656 368.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-17" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g1-ytick_2">
     <g id="analisi1_lez41a_g1-line2d_21">
      <path d="M 44.8 279 
L 614.4 279 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_22">
      <g>
       <use xlink:href="#analisi1_lez41a_g1-m437add0dc7" x="329.6" y="279" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_11">
      <!-- -2 -->
      <g style="fill: currentColor" transform="translate(312.132656 283.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-15" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g1-ytick_3">
     <g id="analisi1_lez41a_g1-line2d_23">
      <path d="M 44.8 194 
L 614.4 194 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_24">
      <g>
       <use xlink:href="#analisi1_lez41a_g1-m437add0dc7" x="329.6" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_12">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(316.10125 198.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g1-ytick_4">
     <g id="analisi1_lez41a_g1-line2d_25">
      <path d="M 44.8 109 
L 614.4 109 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_26">
      <g>
       <use xlink:href="#analisi1_lez41a_g1-m437add0dc7" x="329.6" y="109" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_13">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(316.10125 113.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g1-ytick_5">
     <g id="analisi1_lez41a_g1-line2d_27">
      <path d="M 44.8 24 
L 614.4 24 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g1-line2d_28">
      <g>
       <use xlink:href="#analisi1_lez41a_g1-m437add0dc7" x="329.6" y="24" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g1-text_14">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(316.10125 28.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez41a_g1-line2d_29">
    <defs>
     <path id="analisi1_lez41a_g1-m1e525b6a12" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez41a_g1-m1e525b6a12" x="614.4" y="194" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez41a_g1-line2d_30">
    <defs>
     <path id="analisi1_lez41a_g1-m3ecbc111f6" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez41a_g1-m3ecbc111f6" x="329.6" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez41a_g1-line2d_31">
    <path d="M 44.8 204.625 
L 72.353628 205.763042 
L 96.106756 206.95969 
L 116.534445 208.202202 
L 134.586822 209.5169 
L 150.263887 210.873344 
L 164.040701 212.277439 
L 176.392327 213.750969 
L 187.318766 215.267738 
L 197.295079 216.871409 
L 206.321268 218.546002 
L 214.397331 220.266753 
L 221.523269 221.998626 
L 228.174145 223.834602 
L 234.349958 225.769015 
L 240.050709 227.791446 
L 245.276397 229.885563 
L 250.027023 232.027985 
L 254.302585 234.187303 
L 258.578148 236.606605 
L 262.378649 239.015459 
L 265.704087 241.358271 
L 269.029525 243.958333 
L 272.354962 246.860477 
L 275.205338 249.630459 
L 278.055713 252.706797 
L 280.906088 256.143293 
L 283.281401 259.330128 
L 285.656714 262.861486 
L 288.032027 266.796429 
L 290.407339 271.208333 
L 292.782652 276.189516 
L 294.682902 280.662415 
L 296.583153 285.65018 
L 298.483403 291.247137 
L 300.383653 297.572154 
L 302.283903 304.777174 
L 304.184153 313.059579 
L 305.609341 320.132426 
L 307.034529 328.098684 
L 308.459716 337.139045 
L 309.884904 347.486446 
L 311.310092 359.446429 
L 312.735279 373.427817 
L 314.160467 389.990385 
L 314.978589 401 
L 314.978589 401 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez41a_g1-line2d_32">
    <path d="M 345.119953 -1 
L 346.464721 14.572183 
L 347.889908 28.553571 
L 349.315096 40.513554 
L 350.740284 50.860955 
L 352.165471 59.901316 
L 354.065721 70.316748 
L 355.965972 79.230856 
L 357.866222 86.946429 
L 359.766472 93.689961 
L 361.666722 99.634259 
L 363.566972 104.913462 
L 365.467223 109.633278 
L 367.842535 114.873447 
L 370.217848 119.500731 
L 372.593161 123.616713 
L 374.968474 127.301702 
L 377.343786 130.620025 
L 380.194162 134.190728 
L 383.044537 137.380556 
L 385.894912 140.247363 
L 389.22035 143.245518 
L 392.545788 145.926887 
L 395.871226 148.339158 
L 399.671726 150.815678 
L 403.472227 153.037379 
L 407.74779 155.278495 
L 412.498415 157.497493 
L 417.249041 159.475949 
L 422.474729 161.418478 
L 428.17548 163.302711 
L 434.351293 165.112528 
L 441.002168 166.837154 
L 448.603169 168.572106 
L 456.679233 170.188084 
L 465.705421 171.767234 
L 475.681735 173.285569 
L 487.083236 174.785256 
L 499.434862 176.182692 
L 513.686739 177.562097 
L 529.363803 178.852111 
L 547.41618 180.107552 
L 567.84387 181.298729 
L 591.121935 182.429269 
L 614.4 183.375 
L 614.4 183.375 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez41a_g1-line2d_33">
    <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez41a_g1-line2d_34">
    <path d="M 44.8 194 
L 614.4 194 
" clip-path="url(#analisi1_lez41a_g1-pe4ee5fd701)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez41a_g1-patch_3">
    <path d="M 329.6 364 
L 329.6 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez41a_g1-patch_4">
    <path d="M 44.8 194 
L 614.4 194 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez41a_g1-legend_1">
    <g id="analisi1_lez41a_g1-line2d_35">
     <path d="M 556.485 38.408281 
L 567.485 38.408281 
L 578.485 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez41a_g1-text_15">
     <!-- 1/x -->
     <g style="fill: currentColor" transform="translate(587.285 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez41a_g1-DejaVuSans-12" d="M 1625 4666 
L 2156 4666 
L 531 -594 
L 0 -594 
L 1625 4666 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez41a_g1-DejaVuSans-5b" d="M 3513 3500 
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
      <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-14"/>
      <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-12" transform="translate(63.625 0)"/>
      <use xlink:href="#analisi1_lez41a_g1-DejaVuSans-5b" transform="translate(97.3125 0)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez41a_g1-pe4ee5fd701">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>
<p>2. L'integrale che genera l'arcotangente:</p>
<p>$$\\int \\frac{1}{x^2 + 1}\\,dx = \\arctan(x) + c.$$</p>
<figure class="figura" data-id="analisi1_lez41a_g2"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez41a_g2-figure_1">
  <g id="analisi1_lez41a_g2-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez41a_g2-axes_1">
   <g id="analisi1_lez41a_g2-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez41a_g2-matplotlib.axis_1">
    <g id="analisi1_lez41a_g2-xtick_1">
     <g id="analisi1_lez41a_g2-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g2-line2d_2">
      <defs>
       <path id="analisi1_lez41a_g2-m9bd6cb1626" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez41a_g2-m9bd6cb1626" x="44.8" y="286.761237" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g2-text_1">
      <!-- -4 -->
      <g style="fill: currentColor" transform="translate(39.316328 301.618659) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez41a_g2-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez41a_g2-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-17" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g2-xtick_2">
     <g id="analisi1_lez41a_g2-line2d_3">
      <path d="M 116 364 
L 116 24 
" clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g2-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez41a_g2-m9bd6cb1626" x="116" y="286.761237" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g2-text_2">
      <!-- -3 -->
      <g style="fill: currentColor" transform="translate(110.516328 301.618659) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez41a_g2-DejaVuSans-16" d="M 2597 2516 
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
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-16" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g2-xtick_3">
     <g id="analisi1_lez41a_g2-line2d_5">
      <path d="M 187.2 364 
L 187.2 24 
" clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g2-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez41a_g2-m9bd6cb1626" x="187.2" y="286.761237" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g2-text_3">
      <!-- -2 -->
      <g style="fill: currentColor" transform="translate(181.716328 301.618659) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez41a_g2-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-15" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g2-xtick_4">
     <g id="analisi1_lez41a_g2-line2d_7">
      <path d="M 258.4 364 
L 258.4 24 
" clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g2-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez41a_g2-m9bd6cb1626" x="258.4" y="286.761237" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g2-text_4">
      <!-- -1 -->
      <g style="fill: currentColor" transform="translate(252.916328 301.618659) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez41a_g2-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-14" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g2-xtick_5">
     <g id="analisi1_lez41a_g2-line2d_9">
      <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g2-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez41a_g2-m9bd6cb1626" x="329.6" y="286.761237" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g2-text_5">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(326.100625 301.618659) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez41a_g2-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g2-xtick_6">
     <g id="analisi1_lez41a_g2-line2d_11">
      <path d="M 400.8 364 
L 400.8 24 
" clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g2-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez41a_g2-m9bd6cb1626" x="400.8" y="286.761237" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g2-text_6">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(397.300625 301.618659) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g2-xtick_7">
     <g id="analisi1_lez41a_g2-line2d_13">
      <path d="M 472 364 
L 472 24 
" clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g2-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez41a_g2-m9bd6cb1626" x="472" y="286.761237" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g2-text_7">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(468.500625 301.618659) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g2-xtick_8">
     <g id="analisi1_lez41a_g2-line2d_15">
      <path d="M 543.2 364 
L 543.2 24 
" clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g2-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez41a_g2-m9bd6cb1626" x="543.2" y="286.761237" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g2-text_8">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(539.700625 301.618659) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g2-xtick_9">
     <g id="analisi1_lez41a_g2-line2d_17">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g2-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez41a_g2-m9bd6cb1626" x="614.4" y="286.761237" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g2-text_9">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(610.900625 301.618659) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-17"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez41a_g2-matplotlib.axis_2">
    <g id="analisi1_lez41a_g2-ytick_1">
     <g id="analisi1_lez41a_g2-line2d_19">
      <path d="M 44.8 286.761237 
L 614.4 286.761237 
" clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g2-line2d_20">
      <defs>
       <path id="analisi1_lez41a_g2-m924d8d92a8" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez41a_g2-m924d8d92a8" x="329.6" y="286.761237" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g2-text_10">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(316.10125 290.939948) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez41a_g2-ytick_2">
     <g id="analisi1_lez41a_g2-line2d_21">
      <path d="M 44.8 110.7791 
L 614.4 110.7791 
" clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez41a_g2-line2d_22">
      <g>
       <use xlink:href="#analisi1_lez41a_g2-m924d8d92a8" x="329.6" y="110.7791" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez41a_g2-text_11">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(316.10125 114.957811) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-14"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez41a_g2-line2d_23">
    <defs>
     <path id="analisi1_lez41a_g2-m7f4ca2739d" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez41a_g2-m7f4ca2739d" x="614.4" y="286.761237" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez41a_g2-line2d_24">
    <defs>
     <path id="analisi1_lez41a_g2-mb0bdecdcc9" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez41a_g2-mb0bdecdcc9" x="329.6" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez41a_g2-line2d_25">
    <path d="M 44.8 276.409347 
L 62.377314 275.09595 
L 78.054379 273.707823 
L 92.306255 272.226154 
L 105.132944 270.673734 
L 117.009508 269.012389 
L 127.935947 267.25592 
L 137.91226 265.42535 
L 146.938449 263.549626 
L 155.489575 261.548319 
L 163.565638 259.426157 
L 171.166639 257.191664 
L 178.292577 254.85769 
L 184.943453 252.441854 
L 191.119266 249.966802 
L 197.295079 247.24101 
L 202.99583 244.476257 
L 208.221518 241.709073 
L 213.447206 238.696201 
L 218.672894 235.413396 
L 223.42352 232.172902 
L 228.174145 228.667107 
L 232.924771 224.87449 
L 237.675396 220.77314 
L 241.950959 216.800033 
L 246.226522 212.544259 
L 250.502085 207.992283 
L 254.777648 203.133043 
L 259.053211 197.959208 
L 263.803837 191.839308 
L 268.554462 185.336599 
L 273.78015 177.769342 
L 279.480901 169.087047 
L 287.081902 157.038797 
L 297.533278 140.45546 
L 302.283903 133.35841 
L 306.084404 128.087505 
L 309.409842 123.876912 
L 312.260217 120.6322 
L 314.63553 118.223995 
L 317.010842 116.114076 
L 319.386155 114.327566 
L 321.286405 113.146138 
L 323.186656 112.195443 
L 325.086906 111.483332 
L 326.987156 111.015774 
L 328.887406 110.796726 
L 330.787656 110.828052 
L 332.687907 111.109485 
L 334.588157 111.638633 
L 336.488407 112.411025 
L 338.388657 113.42021 
L 340.288907 114.657887 
L 342.66422 116.51095 
L 345.039533 118.682624 
L 347.414846 121.147247 
L 350.265221 124.452079 
L 353.115596 128.087505 
L 356.441034 132.676746 
L 360.716597 139.000757 
L 366.417348 147.907254 
L 383.044537 174.200291 
L 388.270225 181.948137 
L 393.020851 188.634776 
L 397.771476 194.947905 
L 402.522102 200.872663 
L 406.797665 205.871093 
L 411.073228 210.558454 
L 415.348791 214.944324 
L 419.624354 219.041275 
L 424.374979 223.272225 
L 429.125605 227.185702 
L 433.87623 230.803611 
L 438.626856 234.147687 
L 443.377481 237.239005 
L 448.603169 240.371457 
L 453.828857 243.247431 
L 459.529608 246.119578 
L 465.230359 248.741651 
L 471.406172 251.32889 
L 477.581985 253.680278 
L 484.232861 255.977682 
L 491.358799 258.199658 
L 498.9598 260.329438 
L 507.035863 262.354685 
L 515.586989 264.267102 
L 524.613178 266.061943 
L 534.589491 267.81606 
L 545.51593 269.501691 
L 557.392494 271.098514 
L 570.219183 272.593015 
L 584.471059 274.021733 
L 600.148123 275.362495 
L 614.4 276.409347 
L 614.4 276.409347 
" clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez41a_g2-line2d_26">
    <path d="M 44.8 286.761237 
L 614.4 286.761237 
" clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez41a_g2-patch_3">
    <path d="M 329.6 364 
L 329.6 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez41a_g2-patch_4">
    <path d="M 44.8 286.761237 
L 614.4 286.761237 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez41a_g2-text_12">
    <!-- (0,1) -->
    <g style="fill: currentColor" transform="translate(335.6 104.7791) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez41a_g2-DejaVuSans-b" d="M 1984 4856 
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
      <path id="analisi1_lez41a_g2-DejaVuSans-f" d="M 750 794 
L 1409 794 
L 1409 256 
L 897 -744 
L 494 -744 
L 750 256 
L 750 794 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez41a_g2-DejaVuSans-c" d="M 513 4856 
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
     <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-b"/>
     <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-13" transform="translate(39.015625 0)"/>
     <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-f" transform="translate(102.640625 0)"/>
     <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-14" transform="translate(134.421875 0)"/>
     <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-c" transform="translate(198.046875 0)"/>
    </g>
   </g>
   <g id="analisi1_lez41a_g2-line2d_27">
    <defs>
     <path id="analisi1_lez41a_g2-m6aa95b8339" d="M 0 2.75 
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
    <g clip-path="url(#analisi1_lez41a_g2-pf94069cf1d)">
     <use xlink:href="#analisi1_lez41a_g2-m6aa95b8339" x="329.6" y="110.7791" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez41a_g2-legend_1">
    <g id="analisi1_lez41a_g2-line2d_28">
     <path d="M 521.67 40.39 
L 532.67 40.39 
L 543.67 40.39 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez41a_g2-text_13">
     <g style="fill: currentColor" transform="translate(552.47 44.24) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez41a_g2-DejaVuSans-12" d="M 1625 4666 
L 2156 4666 
L 531 -594 
L 0 -594 
L 1625 4666 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez41a_g2-DejaVuSans-Oblique-5b" d="M 3841 3500 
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
       <path id="analisi1_lez41a_g2-DejaVuSans-e" d="M 2944 4013 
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
      <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-14" transform="translate(0 0.746875)"/>
      <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-12" transform="translate(63.623047 0.746875)"/>
      <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-b" transform="translate(97.314453 0.746875)"/>
      <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-Oblique-5b" transform="translate(136.328125 0.746875)"/>
      <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-15" transform="translate(199.973958 42.046875) scale(0.7)"/>
      <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-e" transform="translate(266.726888 0.746875)"/>
      <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-14" transform="translate(369.998372 0.746875)"/>
      <use xlink:href="#analisi1_lez41a_g2-DejaVuSans-c" transform="translate(433.621419 0.746875)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez41a_g2-pf94069cf1d">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>
<p>Qualsiasi funzione razionale potrà essere integrata riconducendosi a queste due tipologie e alle potenze con esponente intero negativo del tipo $(x-b)^{-m}$ oppure $(x^2+px+q)^{-m}$. Nel corso della lezione tratteremo in modo operativo tutti i casi tranne quello delle potenze $(x^2+px+q)^{-m}$ con $m \\gt 1$ e numeratore costante, che richiede una formula di riduzione discussa a parte.</p>`
          }
        ],
        formulas: [
          { label: "Modello logaritmico", latex: "\\int \\frac{1}{x}\\,dx = \\log|x| + c" },
          { label: "Modello arcotangente", latex: "\\int \\frac{1}{x^2 + 1}\\,dx = \\arctan(x) + c" }
        ]
      },

      {
        id: "s41-nota-costanti",
        type: "alert_box",
        title: "Attenzione: una costante per ogni intervallo",
        icon: "⚠️",
        content: `<p>La caratterizzazione «due primitive differiscono per una costante» vale <strong>su un intervallo</strong>. Se la funzione razionale ha poli, il dominio è unione di più intervalli aperti e la costante additiva può essere scelta indipendentemente su ciascuno di essi.</p><p>Scrivere $\\int \\frac{1}{x}\\,dx = \\log|x| + c$ con un'unica $c$ è un <strong>abuso di notazione</strong>. Nei problemi di Cauchy bisogna sempre individuare <em>quale</em> intervallo del dominio contiene il dato iniziale.</p>`
      },

      {
        id: "s41-esv-trinomio",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale di un trinomio irriducibile monico",
        icon: "✎",
        source: "docente",
        content: `<p>Prima di esaminare la classificazione generale, consideriamo il caso in cui il denominatore sia un polinomio di secondo grado privo di radici reali ($\\Delta \\lt 0$). La tecnica chiave è il <strong>completamento del quadrato</strong>, per ricondursi alla forma $\\int \\frac{1}{y^2+1}\\,dy$. Qui il dominio è tutto $\\mathbb{R}$: non essendoci poli, la primitiva è definita su un unico intervallo e la costante additiva è davvero unica.</p>
<p>Calcolare:</p>
<p>$$\\int \\frac{1}{x^2 + x + 1}\\,dx.$$</p>`,
        steps: [
          `<strong>Completamento del quadrato al denominatore.</strong> Il polinomio $x^2 + x + 1$ ha discriminante $\\Delta = 1^2 - 4(1)(1) = -3 \\lt 0$. Riscriviamo i primi due termini come sviluppo parziale di un binomio al quadrato:
<p>$$x^2 + x = \\left(x + \\frac{1}{2}\\right)^2 - \\frac{1}{4}.$$</p>
Di conseguenza:
<p>$$x^2 + x + 1 = \\left(x + \\frac{1}{2}\\right)^2 - \\frac{1}{4} + 1 = \\left(x + \\frac{1}{2}\\right)^2 + \\frac{3}{4}.$$</p>`,
          `<strong>Normalizzazione del termine costante.</strong> Raccogliamo la costante $\\frac{3}{4}$ al denominatore per isolare il termine $+1$:
<p>$$\\left(x + \\frac{1}{2}\\right)^2 + \\frac{3}{4} = \\frac{3}{4}\\left[ \\frac{4}{3}\\left(x + \\frac{1}{2}\\right)^2 + 1 \\right] = \\frac{3}{4}\\left[ \\left(\\sqrt{\\tfrac{4}{3}}\\left(x + \\tfrac{1}{2}\\right)\\right)^2 + 1 \\right].$$</p>
L'integrale diventa:
<p>$$\\int \\frac{1}{x^2 + x + 1}\\,dx = \\frac{4}{3} \\int \\frac{dx}{\\left[\\frac{2}{\\sqrt{3}}\\left(x + \\frac{1}{2}\\right)\\right]^2 + 1}.$$</p>`,
          `<strong>Cambio di variabile.</strong> Poniamo
<p>$$y = \\frac{2}{\\sqrt{3}}\\left(x + \\frac{1}{2}\\right), \\qquad dy = \\frac{2}{\\sqrt{3}}\\,dx \\iff dx = \\frac{\\sqrt{3}}{2}\\,dy.$$</p>
Sostituendo:
<p>$$\\frac{4}{3} \\int \\frac{\\frac{\\sqrt{3}}{2}\\,dy}{y^2 + 1} = \\frac{4}{3} \\cdot \\frac{\\sqrt{3}}{2} \\int \\frac{dy}{y^2 + 1} = \\frac{2\\sqrt{3}}{3} \\int \\frac{dy}{y^2 + 1}.$$</p>`,
          `<strong>Integrazione e ripristino della variabile.</strong> Poiché $\\int \\frac{dy}{y^2+1} = \\arctan(y) + c$, si ottiene
<p>$$\\frac{2\\sqrt{3}}{3}\\arctan(y) + c = \\frac{2\\sqrt{3}}{3}\\arctan\\left(\\frac{2}{\\sqrt{3}}\\left(x + \\frac{1}{2}\\right)\\right) + c.$$</p>`
        ]
      },

      {
        id: "s41-metodo-generale",
        type: "section",
        title: "Metodo generale per il calcolo di ∫ P(x)/Q(x) dx",
        icon: "🧭",
        content: `<p>L'algoritmo generale per integrare una funzione razionale si articola in passaggi successivi determinati dai gradi di $P(x)$ e $Q(x)$ e dalla fattorizzazione di $Q(x)$.</p>`,
        subsections: [
          {
            subtitle: "Caso deg P ≥ deg Q: divisione con resto",
            content: `<p>Se il grado del numeratore è maggiore o uguale al grado del denominatore, si esegue la <strong>divisione tra polinomi</strong>:</p>
<p>$$P(x) = A(x) \\cdot Q(x) + R(x),$$</p>
<p>dove $A(x)$ è il polinomio quoziente e $R(x)$ è il resto, con $\\deg R \\lt \\deg Q$. Dividendo entrambi i membri per $Q(x)$:</p>
<p>$$\\frac{P(x)}{Q(x)} = A(x) + \\frac{R(x)}{Q(x)}.$$</p>
<p>L'integrale si scinde quindi in:</p>
<p>$$\\int \\frac{P(x)}{Q(x)}\\,dx = \\int A(x)\\,dx + \\int \\frac{R(x)}{Q(x)}\\,dx.$$</p>
<p>Il termine $\\int A(x)\\,dx$ è l'integrale immediato di un polinomio. Ci si riduce così <strong>sempre</strong> al caso $\\deg R \\lt \\deg Q$. Una frazione con numeratore di grado strettamente minore del denominatore si dice <strong>propria</strong>: è l'ipotesi sotto cui vale tutta la teoria dei fratti semplici esposta nel seguito.</p>`
          },
          {
            subtitle: "Caso deg P < deg Q: fattorizzazione del denominatore",
            content: `<p>Assumiamo ora che sia sempre $\\deg P \\lt \\deg Q$ (frazione propria). Sia il denominatore dato da</p>
<p>$$Q(x) = a_n x^n + a_{n-1} x^{n-1} + \\dots + a_1 x + a_0, \\qquad a_n \\neq 0.$$</p>
<p><strong>Teorema (fattorizzazione reale dei polinomi).</strong> Sia $Q(x) = a_n x^n + \\dots + a_0$ un polinomio a coefficienti reali con $a_n \\neq 0$ e $n \\ge 1$. Allora $Q$ si decompone nel prodotto del coefficiente direttore per fattori lineari (corrispondenti alle radici reali) e fattori quadratici con discriminante strettamente negativo (corrispondenti alle coppie di radici complesse coniugate):</p>
<p>$$Q(x) = a_n (x - b_1)^{h_1}(x - b_2)^{h_2}\\dots (x - b_j)^{h_j} \\cdot (x^2 + p_1 x + q_1)^{k_1}\\dots (x^2 + p_m x + q_m)^{k_m},$$</p>
<p>con $b_1, \\dots, b_j$ reali e distinti, i trinomi $x^2 + p_r x + q_r$ a due a due distinti e tali che $p_r^2 - 4q_r \\lt 0$ per ogni $r = 1, \\dots, m$, e</p>
<p>$$h_1 + \\dots + h_j + 2(k_1 + \\dots + k_m) = n.$$</p>`
          },
          {
            subtitle: "Origine del risultato",
            content: `<p>Il teorema discende dal <strong>Teorema Fondamentale dell'Algebra</strong>: su $\\mathbb{C}$ ogni polinomio di grado $n$ ha esattamente $n$ radici contate con molteplicità. Se i coefficienti sono reali, le radici non reali compaiono in coppie coniugate $z, \\bar z$ con la stessa molteplicità, e il prodotto</p>
<p>$$(x - z)(x - \\bar z) = x^2 - 2\\operatorname{Re}(z)\\,x + |z|^2$$</p>
<p>è un trinomio reale con discriminante negativo. La dimostrazione completa del Teorema Fondamentale dell'Algebra <strong>non viene svolta in questo corso</strong>.</p>
<p>A seconda della natura dei fattori di $Q(x)$, si applica la decomposizione in fratti semplici.</p>`
          }
        ],
        formulas: [
          { label: "Divisione con resto", latex: "\\frac{P(x)}{Q(x)} = A(x) + \\frac{R(x)}{Q(x)}, \\qquad \\deg R \\lt \\deg Q" }
        ]
      },

      {
        id: "s41-esv-divisione",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Divisione polinomiale e integrazione",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale:</p>
<p>$$\\int \\frac{x^2 + 2x + 3}{x + 2}\\,dx.$$</p>`,
        steps: [
          `<strong>Verifica dei gradi e divisione.</strong> Il numeratore ha grado $2$ e il denominatore grado $1$, quindi eseguiamo la divisione di $x^2 + 2x + 3$ per $x + 2$:
<p>$$x^2 + 2x + 3 = x(x + 2) + 3.$$</p>
Pertanto il quoziente è $A(x) = x$ e il resto è $R(x) = 3$.`,
          `<strong>Decomposizione della frazione.</strong>
<p>$$\\frac{x^2 + 2x + 3}{x + 2} = x + \\frac{3}{x + 2}.$$</p>`,
          `<strong>Calcolo dell'integrale.</strong> Integrando termine a termine:
<p>$$\\int \\left( x + \\frac{3}{x + 2} \\right) dx = \\int x\\,dx + 3\\int \\frac{1}{x + 2}\\,dx = \\frac{x^2}{2} + 3\\log|x + 2| + c.$$</p>
Il dominio dell'integranda è $(-\\infty,-2) \\cup (-2,+\\infty)$: la formula trovata è una primitiva su <em>ciascuno</em> dei due intervalli, con costanti eventualmente diverse.`
        ]
      },

      {
        id: "s41-fratti-semplici",
        type: "section",
        title: "Decomposizione in fratti semplici",
        icon: "🧩",
        content: `<p><strong>Teorema (decomposizione in fratti semplici).</strong> Sia $\\frac{P(x)}{Q(x)}$ una frazione <strong>propria</strong> (cioè $\\deg P \\lt \\deg Q$) e sia</p>
<p>$$Q(x) = a_n \\prod_{i=1}^{j} (x - b_i)^{h_i} \\cdot \\prod_{r=1}^{m} (x^2 + p_r x + q_r)^{k_r}, \\qquad p_r^2 - 4q_r \\lt 0,$$</p>
<p>la fattorizzazione reale di $Q$. Allora esiste un'<strong>unica</strong> scrittura della forma</p>
<p>$$\\frac{P(x)}{Q(x)} = \\sum_{i=1}^{j} \\sum_{s=1}^{h_i} \\frac{A_{i,s}}{(x - b_i)^{s}} \\; + \\; \\sum_{r=1}^{m} \\sum_{t=1}^{k_r} \\frac{u_{r,t}\\,x + v_{r,t}}{(x^2 + p_r x + q_r)^{t}},$$</p>
<p>con coefficienti reali $A_{i,s}, u_{r,t}, v_{r,t}$ (eventualmente nulli).</p>`,
        subsections: [
          {
            subtitle: "Come si imposta la decomposizione: le due regole operative",
            content: `<p>Data una frazione propria, dopo aver fattorizzato $Q(x)$ si procede così.</p>
<p><strong>Fattore lineare $(x-b)^h$:</strong> si inseriscono <strong>tutte</strong> le potenze da $1$ a $h$, ciascuna con numeratore costante:</p>
<p>$$\\frac{A_1}{x - b} + \\frac{A_2}{(x - b)^2} + \\dots + \\frac{A_h}{(x - b)^h}.$$</p>
<p><strong>Fattore quadratico irriducibile $(x^2+px+q)^k$ (con $p^2-4q \\lt 0$):</strong> si inseriscono tutte le potenze da $1$ a $k$, ciascuna con numeratore di grado al massimo uno:</p>
<p>$$\\frac{u_1 x + v_1}{x^2+px+q} + \\frac{u_2 x + v_2}{(x^2+px+q)^2} + \\dots + \\frac{u_k x + v_k}{(x^2+px+q)^k}.$$</p>
<p>I coefficienti si determinano riducendo allo stesso denominatore e imponendo l'uguaglianza dei numeratori. Si sottolinea che la decomposizione è garantita <strong>solo</strong> per frazioni proprie: se $\\deg P \\ge \\deg Q$ si deve prima eseguire la divisione con resto.</p>`
          },
          {
            subtitle: "Perché si può valutare nelle radici di Q",
            content: `<p>Nella pratica i coefficienti si trovano spesso sostituendo nell'identità dei numeratori proprio le radici $b_i$ di $Q(x)$, cioè punti <strong>esclusi</strong> dal dominio della frazione di partenza. Questo è lecito, e il motivo è il seguente.</p>
<p>Dopo aver moltiplicato per $Q(x)$ ed eliminato i denominatori, i due membri <strong>non sono più frazioni ma polinomi</strong>. Essi coincidono in tutti i punti del dominio, cioè in tutti i punti di $\\mathbb{R}$ tranne un numero finito; ma due polinomi che coincidono in infiniti punti hanno gli stessi coefficienti, dunque sono <strong>identici come polinomi</strong>. L'identità polinomiale così ottenuta vale allora per ogni $x \\in \\mathbb{R}$, radici di $Q$ comprese: è questa identità (e non la frazione iniziale) che viene valutata nei punti $b_i$.</p>
<p>Non si sta quindi <em>mai</em> sostituendo un valore in un denominatore nullo.</p>`
          },
          {
            subtitle: "Radici reali semplici (h = 1)",
            content: `<p>Se tutte le radici di $Q(x)$ sono reali e distinte, la frazione si decompone nella somma di termini del tipo $\\frac{A_i}{x - b_i}$, ciascuno dei quali si integra come logaritmo.</p>`
          }
        ]
      },

      {
        id: "s41-esv-x2meno1",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Radici reali semplici di secondo grado",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare:</p>
<p>$$\\int \\frac{1}{x^2 - 1}\\,dx.$$</p>`,
        steps: [
          `<strong>Fattorizzazione del denominatore.</strong>
<p>$$Q(x) = x^2 - 1 = (x - 1)(x + 1),$$</p>
con radici reali distinte $b_1 = 1$ e $b_2 = -1$. Il dominio dell'integranda è dunque $(-\\infty,-1) \\cup (-1,1) \\cup (1,+\\infty)$.`,
          `<strong>Impostazione della decomposizione.</strong> Cerchiamo due costanti reali $A, B \\in \\mathbb{R}$ tali che
<p>$$\\frac{1}{(x - 1)(x + 1)} = \\frac{A}{x + 1} + \\frac{B}{x - 1}.$$</p>`,
          `<strong>Denominatore comune e uguaglianza dei numeratori.</strong>
<p>$$\\frac{A}{x + 1} + \\frac{B}{x - 1} = \\frac{A(x - 1) + B(x + 1)}{(x - 1)(x + 1)} = \\frac{(A + B)x + (-A + B)}{(x - 1)(x + 1)}.$$</p>
Uguagliando i coefficienti del numeratore con il polinomio $0x + 1$:
<p>$$(A + B)x + (-A + B) = 0x + 1 \\iff \\begin{cases} A + B = 0 \\\\ -A + B = 1 \\end{cases}$$</p>`,
          `<strong>Risoluzione del sistema lineare.</strong> Dalla prima equazione $A = -B$; sostituendo nella seconda:
<p>$$-(-B) + B = 1 \\Rightarrow 2B = 1 \\Rightarrow B = \\frac{1}{2}, \\quad A = -\\frac{1}{2}.$$</p>`,
          `<strong>Calcolo dell'integrale.</strong>
<p>$$\\begin{aligned} \\int \\frac{1}{x^2 - 1}\\,dx &= -\\frac{1}{2}\\int \\frac{1}{x + 1}\\,dx + \\frac{1}{2}\\int \\frac{1}{x - 1}\\,dx \\\\ &= -\\frac{1}{2}\\log|x + 1| + \\frac{1}{2}\\log|x - 1| + c \\\\ &= \\frac{1}{2}\\log\\left|\\frac{x - 1}{x + 1}\\right| + c. \\end{aligned}$$</p>
La formula fornisce una primitiva <strong>su ciascuno</strong> dei tre intervalli $(-\\infty,-1)$, $(-1,1)$, $(1,+\\infty)$; su intervalli distinti la costante additiva può essere scelta in modo diverso.`
        ]
      },

      {
        id: "s41-esv-cubica",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Radici reali semplici di terzo grado",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare:</p>
<p>$$\\int \\frac{1}{x^3 - 2x^2 - 5x + 6}\\,dx.$$</p>`,
        steps: [
          `<strong>Fattorizzazione del denominatore tramite regola di Ruffini.</strong> Sia $Q(x) = x^3 - 2x^2 - 5x + 6$. Valutiamo $Q(x)$ per valori interi:
<p>$$Q(1) = 1 - 2 - 5 + 6 = 0.$$</p>
Dunque $x = 1$ è una radice e $Q(x)$ è divisibile per $x - 1$. Effettuando la divisione:
<p>$$\\frac{Q(x)}{x - 1} = Q_1(x) = x^2 - x - 6.$$</p>
Il polinomio $x^2 - x - 6$ ha discriminante $\\Delta = 1 - 4(-6) = 25$ e radici
<p>$$x = \\frac{1 \\pm 5}{2} \\Rightarrow x_1 = 3, \\quad x_2 = -2.$$</p>
Quindi $Q(x) = (x - 1)(x + 2)(x - 3)$ e il dominio è $\\mathbb{R} \\setminus \\{-2, 1, 3\\}$, unione di quattro intervalli aperti.`,
          `<strong>Impostazione della decomposizione.</strong> Poiché le tre radici sono reali e distinte, e la frazione è propria ($\\deg P = 0 \\lt 3 = \\deg Q$), impostiamo
<p>$$\\frac{1}{(x - 1)(x + 2)(x - 3)} = \\frac{A}{x - 1} + \\frac{B}{x + 2} + \\frac{C}{x - 3}.$$</p>`,
          `<strong>Determinazione dei coefficienti.</strong> Portando allo stesso denominatore e uguagliando i numeratori:
<p>$$1 = A(x + 2)(x - 3) + B(x - 1)(x - 3) + C(x - 1)(x + 2).$$</p>
Come osservato sopra, i due membri sono polinomi che coincidono fuori dai poli, quindi coincidono come polinomi: l'uguaglianza è un'<strong>identità</strong> valida per ogni $x \\in \\mathbb{R}$, comprese le radici di $Q(x)$.`,
          `<strong>Valutazione nelle radici.</strong>
<p>$$x = 1: \\quad 1 = A(1 + 2)(1 - 3) = -6A \\Rightarrow A = -\\frac{1}{6}.$$</p>
<p>$$x = -2: \\quad 1 = B(-2 - 1)(-2 - 3) = 15B \\Rightarrow B = \\frac{1}{15}.$$</p>
<p>$$x = 3: \\quad 1 = C(3 - 1)(3 + 2) = 10C \\Rightarrow C = \\frac{1}{10}.$$</p>`,
          `<strong>Integrazione finale.</strong>
<p>$$\\begin{aligned} \\int \\frac{dx}{x^3 - 2x^2 - 5x + 6} &= A\\log|x - 1| + B\\log|x + 2| + C\\log|x - 3| + c \\\\ &= -\\frac{1}{6}\\log|x - 1| + \\frac{1}{15}\\log|x + 2| + \\frac{1}{10}\\log|x - 3| + c, \\end{aligned}$$</p>
valida su ciascuno dei quattro intervalli del dominio.`
        ]
      },

      {
        id: "s41-molteplicita",
        type: "note_box",
        title: "Fattore lineare di molteplicità h > 1",
        icon: "📌",
        content: `<p>Sia $\\frac{P(x)}{Q(x)}$ una frazione propria e sia $(x - b)^h$, con $h \\gt 1$, un fattore della fattorizzazione di $Q(x)$. Allora la decomposizione in fratti semplici deve contenere <strong>tutte</strong> le potenze da $1$ a $h$, ciascuna con numeratore costante:</p>
<p>$$\\frac{A_1}{x - b} + \\frac{A_2}{(x - b)^2} + \\dots + \\frac{A_h}{(x - b)^h}.$$</p>
<p>Omettere anche una sola di queste potenze rende in generale il sistema dei coefficienti <strong>impossibile</strong>. I coefficienti possono risultare nulli: non è un errore, è semplicemente il caso in cui alcune potenze non intervengono.</p>`
      },

      {
        id: "s41-esv-multiplo",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Fattore lineare multiplo",
        icon: "✎",
        source: "docente",
        content: `<p>Impostare e calcolare l'integrale:</p>
<p>$$\\int \\frac{2x + 1}{(x + 1)^4}\\,dx.$$</p>`,
        steps: [
          `<strong>Struttura della scomposizione.</strong> Il denominatore presenta la radice $x = -1$ con molteplicità $4$; il dominio è $\\mathbb{R}\\setminus\\{-1\\}$. La forma generale della decomposizione è
<p>$$\\frac{2x + 1}{(x + 1)^4} = \\frac{A}{x + 1} + \\frac{B}{(x + 1)^2} + \\frac{C}{(x + 1)^3} + \\frac{D}{(x + 1)^4}.$$</p>`,
          `<strong>Integrazione formale.</strong> L'integrale si suddivide nella somma di quattro integrali:
<p>$$\\int \\frac{2x + 1}{(x + 1)^4}\\,dx = \\int \\frac{A\\,dx}{x + 1} + \\int \\frac{B\\,dx}{(x + 1)^2} + \\int \\frac{C\\,dx}{(x + 1)^3} + \\int \\frac{D\\,dx}{(x + 1)^4}.$$</p>
Mentre il primo termine dà origine a un logaritmo, i termini successivi sono potenze integrabili mediante la regola fondamentale
<p>$$\\int (x + 1)^{-k}\\,dx = \\frac{(x + 1)^{-k+1}}{-k + 1} + c \\qquad (k \\gt 1).$$</p>`,
          `<strong>Calcolo esplicito delle costanti.</strong> Riscrivendo il numeratore in potenze di $(x + 1)$:
<p>$$2x + 1 = 2(x + 1) - 1.$$</p>
Dividendo termine a termine per $(x + 1)^4$:
<p>$$\\frac{2(x + 1) - 1}{(x + 1)^4} = \\frac{2}{(x + 1)^3} - \\frac{1}{(x + 1)^4}.$$</p>
I coefficienti sono dunque $A = 0$, $B = 0$, $C = 2$, $D = -1$: come anticipato, alcuni coefficienti possono annullarsi, ma <strong>andavano comunque previsti nell'impostazione</strong>.`,
          `<strong>Integrale risolto.</strong>
<p>$$\\begin{aligned} \\int \\left( \\frac{2}{(x + 1)^3} - \\frac{1}{(x + 1)^4} \\right) dx &= 2 \\cdot \\frac{(x + 1)^{-2}}{-2} - \\frac{(x + 1)^{-3}}{-3} + c \\\\ &= -\\frac{1}{(x + 1)^2} + \\frac{1}{3(x + 1)^3} + c, \\end{aligned}$$</p>
su ciascuno dei due intervalli $(-\\infty,-1)$ e $(-1,+\\infty)$.`
        ]
      },

      {
        id: "s41-quadratici",
        type: "section",
        title: "Fattori quadratici irriducibili (Δ < 0)",
        icon: "🔺",
        content: `<p>Se il denominatore contiene un fattore quadratico irriducibile $x^2 + px + q$ con $\\Delta = p^2 - 4q \\lt 0$, il numeratore associato a tale termine ha la forma</p>
<p>$$\\frac{u x + v}{x^2 + px + q}, \\qquad u, v \\in \\mathbb{R},$$</p>
<p>con coefficienti <strong>eventualmente nulli</strong>: si tratta quindi di un polinomio di grado <em>al massimo</em> uno (sono ammessi numeratori costanti o addirittura nulli).</p>`,
        subsections: [
          {
            subtitle: "Riscrittura con la derivata del denominatore",
            content: `<p>Ai fini del calcolo è conveniente riscrivere il numeratore mettendo in evidenza la <strong>derivata del denominatore</strong>, che è $2x + p$. Si pone</p>
<p>$$u x + v = B(2x + p) + C,$$</p>
<p>e confrontando i coefficienti si ottiene immediatamente</p>
<p>$$2B = u \\Rightarrow B = \\frac{u}{2}, \\qquad Bp + C = v \\Rightarrow C = v - \\frac{up}{2}.$$</p>
<p>La riscrittura è dunque sempre possibile ed è equivalente alla forma $ux+v$: si tratta solo di un cambio di parametri (da $(u,v)$ a $(B,C)$). Il fratto semplice diventa</p>
<p>$$\\frac{B(2x + p) + C}{x^2 + px + q},$$</p>
<p>e si spezza in due pezzi:</p>
<ul>
  <li>la quota con $B$ ha esattamente la derivata del denominatore a numeratore, quindi si integra come logaritmo: $\\int \\frac{2x+p}{x^2+px+q}\\,dx = \\log(x^2+px+q) + c$ (l'argomento è sempre positivo, essendo $\\Delta \\lt 0$);</li>
  <li>la quota con $C$ ha numeratore costante e si risolve tramite completamento del quadrato, conducendo all'<strong>arcotangente</strong>.</li>
</ul>`
          },
          {
            subtitle: "Integrazione di potenze con derivata a numeratore",
            content: `<p>Per i termini in cui a numeratore compare la derivata del fattore quadratico fondamentale:</p>
<p>$$\\int \\frac{2x}{(x^2 + 1)^m}\\,dx.$$</p>
<p>Posto $y = x^2 + 1$, si ha $dy = 2x\\,dx$, e l'integrale si riduce a</p>
<p>$$\\int \\frac{1}{y^m}\\,dy = \\begin{cases} \\log|y| + c = \\log(x^2 + 1) + c, & \\text{se } m = 1, \\\\[2mm] \\dfrac{y^{-m+1}}{-m + 1} + c = \\dfrac{1}{(1 - m)(x^2 + 1)^{m-1}} + c, & \\text{se } m \\neq 1. \\end{cases}$$</p>`
          }
        ],
        formulas: [
          { label: "Riscrittura con la derivata", latex: "ux + v = \\frac{u}{2}(2x+p) + \\left(v - \\frac{up}{2}\\right)" },
          { label: "Logaritmo del trinomio", latex: "\\int \\frac{2x+p}{x^2+px+q}\\,dx = \\log(x^2+px+q) + c" }
        ]
      },

      {
        id: "s41-cosa-resta",
        type: "alert_box",
        title: "Che cosa resta da trattare",
        icon: "⚠️",
        content: `<p>Il procedimento appena illustrato risolve <strong>completamente</strong>: i fattori lineari con qualunque molteplicità; i fattori quadratici irriducibili <em>semplici</em> ($k=1$); e, per i fattori quadratici con molteplicità $k \\gt 1$, la sola parte di numeratore proporzionale alla derivata $2x+p$.</p>
<p><strong>Resta escluso</strong> il caso dei termini</p>
<p>$$\\frac{C}{(x^2 + px + q)^{m}}, \\qquad m \\gt 1,$$</p>
<p>con numeratore <strong>costante</strong> e fattore quadratico irriducibile elevato a potenza maggiore di uno: per questi non basta una sostituzione, serve una <strong>formula di riduzione</strong>. Il paragrafo seguente la presenta a titolo di completamento.</p>`
      },

      {
        id: "s41-int-riduzione",
        type: "integrazione_box",
        title: "Integrazione — non detto dal docente",
        icon: "➕",
        content: `<p><strong>Potenze di fattori quadratici irriducibili con numeratore costante.</strong></p>
<p>Questo materiale non è stato svolto a lezione ed è inserito per completare il metodo generale.</p>
<p>Tramite completamento del quadrato e cambio di variabile lineare, ogni integrale del tipo $\\int \\frac{dx}{(x^2+px+q)^m}$ con $p^2-4q \\lt 0$ si riconduce (a meno di costanti moltiplicative) a</p>
<p>$$I_m = \\int \\frac{dy}{(y^2 + 1)^m}, \\qquad m \\ge 1,$$</p>
<p>esattamente come visto nel primo esercizio della lezione per il caso $m=1$, dove $I_1 = \\arctan(y) + c$.</p>
<p>Per $m \\ge 1$ vale la <strong>formula di riduzione</strong></p>
<p>$$I_{m+1} = \\frac{1}{2m}\\cdot\\frac{y}{(y^2+1)^{m}} + \\frac{2m - 1}{2m}\\, I_{m}.$$</p>
<p><strong>Derivazione esplicita.</strong> Si integra per parti $I_m = \\int 1 \\cdot (y^2+1)^{-m}\\,dy$, scegliendo $1$ come fattore da integrare e $(y^2+1)^{-m}$ come fattore da derivare. A meno di costanti additive:</p>
<p>$$I_m = \\frac{y}{(1+y^2)^m} + 2m\\int \\frac{y^2}{(1+y^2)^{m+1}}\\,dy.$$</p>
<p>Nel termine integrale residuo si scrive $y^2 = (y^2+1) - 1$, da cui</p>
<p>$$\\int \\frac{y^2}{(1+y^2)^{m+1}}\\,dy = \\int \\frac{dy}{(1+y^2)^{m}} - \\int \\frac{dy}{(1+y^2)^{m+1}} = I_m - I_{m+1}.$$</p>
<p>Sostituendo:</p>
<p>$$I_m = \\frac{y}{(1+y^2)^m} + 2m\\left(I_m - I_{m+1}\\right).$$</p>
<p>Isolando $I_{m+1}$ si ricava</p>
<p>$$2m\\,I_{m+1} = \\frac{y}{(1+y^2)^m} + (2m-1)I_m \\quad \\Longrightarrow \\quad I_{m+1} = \\frac{1}{2m}\\cdot\\frac{y}{(1+y^2)^m} + \\frac{2m-1}{2m}\\,I_m.$$</p>
<p>Applicandola ripetutamente, ogni $I_m$ si esprime mediante $I_1 = \\arctan y$ e funzioni razionali.</p>
<p><strong>Esempio illustrativo ($m = 2$).</strong> Con $m = 1$ nella formula di riduzione:</p>
<p>$$I_2 = \\int \\frac{dy}{(y^2+1)^2} = \\frac{1}{2}\\cdot\\frac{y}{y^2+1} + \\frac{1}{2}\\arctan(y) + c.$$</p>
<p>Verifica rapida per derivazione:</p>
<p>$$\\frac{d}{dy}\\left[\\frac{1}{2}\\frac{y}{y^2+1}\\right] = \\frac{1}{2}\\cdot\\frac{(y^2+1) - y(2y)}{(y^2+1)^2} = \\frac{1}{2}\\cdot\\frac{1 - y^2}{(y^2+1)^2},$$</p>
<p>$$\\frac{d}{dy}\\left[\\frac{1}{2}\\arctan y\\right] = \\frac{1}{2}\\cdot\\frac{1}{y^2+1} = \\frac{1}{2}\\cdot\\frac{y^2+1}{(y^2+1)^2},$$</p>
<p>e sommando si ottiene $\\frac{1}{2}\\cdot\\frac{(1-y^2) + (y^2+1)}{(y^2+1)^2} = \\frac{1}{(y^2+1)^2}$, come richiesto.</p>`
      },

      {
        id: "s41-esv-misto",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Scomposizione con fattore lineare e fattore quadratico irriducibile",
        icon: "✎",
        source: "docente",
        content: `<p>Impostare e calcolare la decomposizione per:</p>
<p>$$\\int \\frac{1}{(x + 1)(x^2 + x + 1)}\\,dx.$$</p>`,
        steps: [
          `<strong>Impostazione della decomposizione.</strong> Poiché $x^2 + x + 1$ ha $\\Delta = -3 \\lt 0$, la sua derivata prima è $2x + 1$. Il numeratore associato a questo fattore ha grado al massimo uno, e lo scriviamo direttamente nella forma $B(2x+1)+C$:
<p>$$\\frac{1}{(x + 1)(x^2 + x + 1)} = \\frac{A}{x + 1} + \\frac{B(2x + 1) + C}{x^2 + x + 1}.$$</p>
Il dominio dell'integranda è $\\mathbb{R}\\setminus\\{-1\\}$, perché il fattore quadratico non si annulla mai.`,
          `<strong>Sviluppo del numeratore comune.</strong>
<p>$$\\frac{A(x^2 + x + 1) + [B(2x + 1) + C](x + 1)}{(x + 1)(x^2 + x + 1)}.$$</p>
Espandiamo i prodotti a numeratore:
<p>$$\\begin{aligned} \\text{Num} &= A(x^2 + x + 1) + B(2x + 1)(x + 1) + C(x + 1) \\\\ &= Ax^2 + Ax + A + B(2x^2 + 3x + 1) + Cx + C \\\\ &= Ax^2 + Ax + A + 2Bx^2 + 3Bx + B + Cx + C \\\\ &= (A + 2B)x^2 + (A + 3B + C)x + (A + B + C). \\end{aligned}$$</p>`,
          `<strong>Sistema per la determinazione delle costanti.</strong> Uguagliando i coefficienti al numeratore originario $1 = 0x^2 + 0x + 1$ (si tratta, come già osservato, di un'identità tra polinomi, valida per ogni $x\\in\\mathbb{R}$):
<p>$$\\begin{cases} A + 2B = 0 \\\\ A + 3B + C = 0 \\\\ A + B + C = 1 \\end{cases}$$</p>`,
          `<strong>Risoluzione.</strong> Dalla prima equazione $A = -2B$. Sostituendo nella seconda e nella terza:
<p>$$\\begin{cases} -2B + 3B + C = 0 \\Rightarrow B + C = 0 \\Rightarrow C = -B \\\\ -2B + B + C = 1 \\Rightarrow -B + C = 1 \\end{cases}$$</p>
Sostituendo $C = -B$ nell'ultima equazione:
<p>$$-B + (-B) = 1 \\Rightarrow -2B = 1 \\Rightarrow B = -\\frac{1}{2}.$$</p>
Di conseguenza
<p>$$A = -2\\left(-\\frac{1}{2}\\right) = 1, \\qquad C = -\\left(-\\frac{1}{2}\\right) = \\frac{1}{2}.$$</p>
I valori cercati sono $A = 1$, $B = -\\frac{1}{2}$, $C = \\frac{1}{2}$.`
        ]
      },

      {
        id: "s41-esv-xsux2x1",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Numeratore lineare e denominatore quadratico irriducibile",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare il seguente integrale:</p>
<p>$$\\int \\frac{x}{x^2 + x + 1}\\,dx.$$</p>`,
        steps: [
          `<strong>Manipolazione algebrica del numeratore.</strong> Qui $u = 1$, $v = 0$ e $p = 1$: secondo la regola generale si avrebbe $B = \\frac{u}{2} = \\frac12$ e $C = v - \\frac{up}{2} = -\\frac12$. Ritroviamo lo stesso risultato facendo comparire direttamente la derivata del denominatore, che è $2x + 1$:
<p>$$\\begin{aligned} \\int \\frac{x}{x^2 + x + 1}\\,dx &= \\frac{1}{2} \\int \\frac{2x}{x^2 + x + 1}\\,dx \\\\ &= \\frac{1}{2} \\int \\frac{2x + 1 - 1}{x^2 + x + 1}\\,dx \\\\ &= \\frac{1}{2}\\underbrace{\\int \\frac{2x + 1}{x^2 + x + 1}\\,dx}_{(1)} - \\frac{1}{2}\\underbrace{\\int \\frac{1}{x^2 + x + 1}\\,dx}_{(2)}. \\end{aligned}$$</p>`,
          `<strong>Calcolo dell'integrale (1).</strong> Ponendo $y = x^2 + x + 1$, con $dy = (2x + 1)\\,dx$:
<p>$$\\frac{1}{2} \\int \\frac{dy}{y} = \\frac{1}{2}\\log|y| + c_1 = \\frac{1}{2}\\log(x^2 + x + 1) + c_1.$$</p>
Si noti che l'argomento $x^2 + x + 1$ è strettamente positivo per ogni $x \\in \\mathbb{R}$, quindi il valore assoluto si può omettere.`,
          `<strong>Calcolo dell'integrale (2).</strong> Questo integrale è stato calcolato all'inizio della lezione:
<p>$$\\int \\frac{1}{x^2 + x + 1}\\,dx = \\frac{2\\sqrt{3}}{3}\\arctan\\left(\\frac{2}{\\sqrt{3}}\\left(x + \\frac{1}{2}\\right)\\right) + c_2.$$</p>
Moltiplicando per il coefficiente $-\\frac{1}{2}$:
<p>$$-\\frac{1}{2} \\cdot \\frac{2\\sqrt{3}}{3}\\arctan\\left(\\frac{2}{\\sqrt{3}}\\left(x + \\frac{1}{2}\\right)\\right) = -\\frac{\\sqrt{3}}{3}\\arctan\\left(\\frac{2x + 1}{\\sqrt{3}}\\right).$$</p>`,
          `<strong>Risultato complessivo.</strong>
<p>$$\\int \\frac{x}{x^2 + x + 1}\\,dx = \\frac{1}{2}\\log(x^2 + x + 1) - \\frac{\\sqrt{3}}{3}\\arctan\\left(\\frac{2x + 1}{\\sqrt{3}}\\right) + c.$$</p>
Qui il denominatore non si annulla mai: il dominio è tutto $\\mathbb{R}$, che è un solo intervallo, e la costante $c$ è quindi <strong>unica</strong>.`
        ]
      },

      {
        id: "s41-esercizi-intro",
        type: "integrazione_box",
        title: "Esercizi proposti",
        icon: "📝",
        content: `<p>Esercizi sui contenuti di questa lezione, generati dal verificatore e non svolti dal docente. Le soluzioni sono nel box sotto ogni traccia.</p>`
      },

      {
        id: "s41-ex-teoria1",
        type: "esercizio",
        title: "Teoria 1",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Sia $f(x)=\\frac{P(x)}{Q(x)}$ una funzione razionale con $\\deg P \\ge \\deg Q$. Spiega perché non si può applicare direttamente il teorema di decomposizione in fratti semplici, descrivi il passaggio preliminare necessario e applicalo a $\\frac{x^3}{x^2+1}$, calcolando poi l'integrale indefinito.</p>`,
        solution: `<p><strong>Perché serve l'ipotesi di frazione propria.</strong> Il teorema di decomposizione in fratti semplici ha come ipotesi essenziale che la frazione sia <strong>propria</strong>, cioè $\\deg P \\lt \\deg Q$. Il motivo è che ogni fratto semplice $\\frac{A}{(x-b)^s}$ oppure $\\frac{ux+v}{(x^2+px+q)^t}$ ha numeratore di grado strettamente minore del denominatore; dunque anche una loro somma finita, ridotta a denominatore comune, è una frazione propria. Se $\\deg P \\ge \\deg Q$ l'uguaglianza non può sussistere.</p>
<p><strong>Il passaggio preliminare.</strong> È la divisione con resto: esistono (unici) $A(x)$ e $R(x)$ con</p>
<p>$$P = A\\,Q + R, \\qquad \\deg R \\lt \\deg Q$$</p>
<p>(con $R$ eventualmente nullo), da cui</p>
<p>$$\\frac{P}{Q} = A(x) + \\frac{R(x)}{Q(x)}, \\qquad \\int \\frac{P}{Q}\\,dx = \\int A(x)\\,dx + \\int \\frac{R(x)}{Q(x)}\\,dx,$$</p>
<p>dove il primo addendo è l'integrale immediato di un polinomio e il secondo è ora una frazione propria.</p>
<p><strong>Applicazione.</strong> Nel caso proposto $\\deg P = 3 \\ge 2 = \\deg Q$. Si ha</p>
<p>$$x^3 = x\\,(x^2+1) - x,$$</p>
<p>cioè quoziente $A(x)=x$ e resto $R(x)=-x$, quindi</p>
<p>$$\\frac{x^3}{x^2+1} = x - \\frac{x}{x^2+1}.$$</p>
<p><strong>Integrazione.</strong></p>
<p>$$\\begin{aligned} \\int \\frac{x^3}{x^2+1}\\,dx &= \\int x\\,dx - \\frac{1}{2}\\int \\frac{2x}{x^2+1}\\,dx \\\\ &= \\frac{x^2}{2} - \\frac{1}{2}\\log(x^2+1) + c, \\end{aligned}$$</p>
<p>dove il valore assoluto si omette perché $x^2+1 \\gt 0$ per ogni $x$. Il dominio è tutto $\\mathbb{R}$, un unico intervallo, quindi la costante $c$ è davvero unica.</p>`
      },

      {
        id: "s41-ex-teoria2",
        type: "esercizio",
        title: "Teoria 2",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Nel metodo dei fratti semplici i coefficienti si determinano spesso sostituendo nell'uguaglianza dei numeratori le radici $b_i$ di $Q$, che sono punti esclusi dal dominio della frazione di partenza. Spiega perché questo procedimento è lecito e illustra l'argomento su $\\frac{1}{(x-1)(x+2)}$.</p>`,
        solution: `<p><strong>L'argomento.</strong> La frazione $\\frac{P(x)}{Q(x)}$ è definita solo per $Q(x)\\neq 0$, quindi l'identità tra frazioni vale su $\\mathbb{R}$ privato delle radici di $Q$. Moltiplicando però entrambi i membri per $Q(x)$ ed eliminando i denominatori, i due membri non sono più frazioni ma <strong>polinomi</strong>: essi coincidono in tutti i punti del dominio, cioè in tutti i punti di $\\mathbb{R}$ tranne un numero finito, dunque in <em>infiniti</em> punti.</p>
<p>Due polinomi che assumono gli stessi valori in infiniti punti hanno differenza che è un polinomio con infinite radici, e quindi è il polinomio identicamente nullo: i due polinomi coincidono coefficiente per coefficiente. L'identità polinomiale ottenuta vale allora per <strong>ogni</strong> $x\\in\\mathbb{R}$, radici di $Q$ comprese, e può essere valutata in $b_i$ senza mai sostituire un valore in un denominatore nullo.</p>
<p><strong>Esempio.</strong> Da</p>
<p>$$\\frac{1}{(x-1)(x+2)} = \\frac{A}{x-1} + \\frac{B}{x+2},$$</p>
<p>valida per $x\\neq 1,-2$, si passa a</p>
<p>$$1 = A(x+2) + B(x-1),$$</p>
<p>identità tra polinomi valida per ogni $x\\in\\mathbb{R}$. Ponendo $x=1$: $1 = 3A$, cioè $A=\\frac{1}{3}$; ponendo $x=-2$: $1 = -3B$, cioè $B=-\\frac{1}{3}$.</p>
<p><strong>Verifica.</strong></p>
<p>$$\\frac{1}{3(x-1)} - \\frac{1}{3(x+2)} = \\frac{(x+2)-(x-1)}{3(x-1)(x+2)} = \\frac{1}{(x-1)(x+2)}.$$</p>`
      },

      {
        id: "s41-ex-teoria3",
        type: "esercizio",
        title: "Teoria 3",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Sia $\\frac{P(x)}{Q(x)}$ una frazione propria con $Q(x) = x\\,(x-2)^3 (x^2+4)^2 (x^2+x+1)$. Scrivi la forma generale della decomposizione in fratti semplici, di' quanti coefficienti incogniti compaiono e confronta il numero con $\\deg Q$; indica infine quale dei termini ottenuti non è integrabile con le sole sostituzioni viste e richiede la formula di riduzione.</p>`,
        solution: `<p><strong>1. Analisi dei fattori.</strong> Si verifica anzitutto che $x^2+4$ ha $\\Delta = 0 - 16 = -16 \\lt 0$ e $x^2+x+1$ ha $\\Delta = 1-4 = -3 \\lt 0$: entrambi sono irriducibili su $\\mathbb{R}$, mentre $x$ e $(x-2)^3$ danno le radici reali $0$ (semplice) e $2$ (di molteplicità $3$). Il grado è</p>
<p>$$\\deg Q = 1 + 3 + 4 + 2 = 10,$$</p>
<p>e il dominio è $\\mathbb{R}\\setminus\\{0,2\\}$.</p>
<p><strong>2. Impostazione della decomposizione.</strong> Si inseriscono tutte le potenze di ciascun fattore:</p>
<p>$$\\frac{P(x)}{Q(x)} = \\frac{A_1}{x} + \\frac{A_2}{x-2} + \\frac{A_3}{(x-2)^2} + \\frac{A_4}{(x-2)^3} + \\frac{u_1x+v_1}{x^2+4} + \\frac{u_2x+v_2}{(x^2+4)^2} + \\frac{u_3x+v_3}{x^2+x+1}.$$</p>
<p><strong>3. Conteggio dei coefficienti.</strong> I coefficienti incogniti sono $4$ per i fattori lineari e $2+2+2=6$ per i fattori quadratici, in totale $10$: tanti quanti $\\deg Q$, come dev'essere. Imponendo infatti l'uguaglianza dei numeratori si ottiene un sistema lineare di $10$ equazioni (i coefficienti di $x^0,\\dots,x^9$) in $10$ incognite, che il teorema garantisce avere una e una sola soluzione.</p>
<p><strong>4. Tecniche d'integrazione.</strong> Quasi tutti i termini si integrano con le tecniche viste:</p>
<ul>
  <li>logaritmo per $\\frac{A_1}{x}$ e $\\frac{A_2}{x-2}$;</li>
  <li>potenze per $\\frac{A_3}{(x-2)^2}$ e $\\frac{A_4}{(x-2)^3}$;</li>
  <li>logaritmo più arcotangente (dopo completamento del quadrato) per $\\frac{u_1x+v_1}{x^2+4}$ e $\\frac{u_3x+v_3}{x^2+x+1}$.</li>
</ul>
<p><strong>5. Il pezzo escluso.</strong> L'unico termine non coperto è la parte a numeratore <strong>costante</strong> di $\\frac{u_2x+v_2}{(x^2+4)^2}$. Scrivendo</p>
<p>$$u_2x+v_2 = \\frac{u_2}{2}(2x) + v_2,$$</p>
<p>la quota con la derivata si integra con $y=x^2+4$:</p>
<p>$$\\frac{u_2}{2}\\int\\frac{2x}{(x^2+4)^2}\\,dx = -\\frac{u_2}{2(x^2+4)},$$</p>
<p>mentre $\\int \\frac{v_2}{(x^2+4)^2}\\,dx$ richiede la formula di riduzione</p>
<p>$$I_{m+1} = \\frac{1}{2m}\\frac{y}{(y^2+1)^m} + \\frac{2m-1}{2m}I_m$$</p>
<p>dopo il cambio di variabile $y=\\frac{x}{2}$.</p>`
      },

      {
        id: "s41-ex-scritto1",
        type: "esercizio",
        title: "Scritto 1",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare</p><p>$$\\int \\frac{x^2+1}{x-1}\\,dx,$$</p><p>precisando su quale insieme vale il risultato.</p>`,
        solution: `<p><strong>1. Divisione con resto.</strong> Poiché $\\deg P = 2 \\ge 1 = \\deg Q$, si esegue la divisione:</p>
<p>$$x^2+1 = (x-1)(x+1) + 2,$$</p>
<p>infatti $(x-1)(x+1) = x^2-1$ e $x^2-1+2 = x^2+1$. Dunque quoziente $A(x) = x+1$, resto $R(x) = 2$ e</p>
<p>$$\\frac{x^2+1}{x-1} = x+1+\\frac{2}{x-1}.$$</p>
<p><strong>2. Integrazione.</strong></p>
<p>$$\\int (x+1)\\,dx + 2\\int \\frac{dx}{x-1} = \\frac{x^2}{2} + x + 2\\log|x-1| + c.$$</p>
<p><strong>3. Verifica per derivazione.</strong></p>
<p>$$\\frac{d}{dx}\\left[\\frac{x^2}{2}+x+2\\log|x-1|\\right] = x+1+\\frac{2}{x-1} = \\frac{(x+1)(x-1)+2}{x-1} = \\frac{x^2+1}{x-1}.$$</p>
<p><strong>4. Insieme di validità.</strong> Il dominio dell'integranda è $(-\\infty,1)\\cup(1,+\\infty)$: la formula è una primitiva su ciascuno dei due intervalli, con costante additiva eventualmente diversa sull'uno e sull'altro.</p>`
      },

      {
        id: "s41-ex-scritto2",
        type: "esercizio",
        title: "Scritto 2",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare</p><p>$$\\int \\frac{3x+5}{x^2+x-2}\\,dx.$$</p>`,
        solution: `<p><strong>1. Fattorizzazione.</strong> La frazione è propria ($\\deg P = 1 \\lt 2 = \\deg Q$). Il trinomio $x^2+x-2$ ha $\\Delta = 1+8 = 9 \\gt 0$ e radici $x = \\frac{-1\\pm 3}{2}$, cioè $x_1 = 1$ e $x_2 = -2$:</p>
<p>$$x^2+x-2 = (x-1)(x+2).$$</p>
<p>Il dominio è $\\mathbb{R}\\setminus\\{1,-2\\}$, unione dei tre intervalli $(-\\infty,-2)$, $(-2,1)$, $(1,+\\infty)$.</p>
<p><strong>2. Impostazione.</strong> Le radici sono reali e semplici, quindi</p>
<p>$$\\frac{3x+5}{(x-1)(x+2)} = \\frac{A}{x-1}+\\frac{B}{x+2}.$$</p>
<p><strong>3. Determinazione dei coefficienti.</strong> Riducendo allo stesso denominatore e uguagliando i numeratori si ottiene l'identità polinomiale</p>
<p>$$3x+5 = A(x+2)+B(x-1),$$</p>
<p>valida per ogni $x\\in\\mathbb{R}$. Valutandola nelle radici:</p>
<p>$$x=1: \\quad 8 = 3A \\Rightarrow A = \\frac{8}{3}; \\qquad x=-2: \\quad -1 = -3B \\Rightarrow B = \\frac{1}{3}.$$</p>
<p>Controllo sui coefficienti: $A+B = \\frac{8}{3}+\\frac{1}{3} = 3$ e $2A-B = \\frac{16}{3}-\\frac{1}{3} = 5$, come richiesto.</p>
<p><strong>4. Integrazione.</strong></p>
<p>$$\\int \\frac{3x+5}{x^2+x-2}\\,dx = \\frac{8}{3}\\int\\frac{dx}{x-1} + \\frac{1}{3}\\int\\frac{dx}{x+2} = \\frac{8}{3}\\log|x-1| + \\frac{1}{3}\\log|x+2| + c,$$</p>
<p>primitiva su ciascuno dei tre intervalli del dominio.</p>`
      },

      {
        id: "s41-ex-scritto3",
        type: "esercizio",
        title: "Scritto 3",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare</p><p>$$\\int \\frac{x+2}{(x+1)(x^2+1)}\\,dx.$$</p>`,
        solution: `<p><strong>1. Analisi preliminare.</strong> La frazione è propria ($\\deg P = 1 \\lt 3 = \\deg Q$). Il fattore $x^2+1$ ha $\\Delta = -4 \\lt 0$, quindi è irriducibile e non si annulla mai: il dominio è $\\mathbb{R}\\setminus\\{-1\\}$, unione di $(-\\infty,-1)$ e $(-1,+\\infty)$.</p>
<p><strong>2. Impostazione.</strong> Con numeratore di grado al più uno sul fattore quadratico:</p>
<p>$$\\frac{x+2}{(x+1)(x^2+1)} = \\frac{A}{x+1} + \\frac{ux+v}{x^2+1}.$$</p>
<p><strong>3. Determinazione dei coefficienti.</strong> Riducendo allo stesso denominatore:</p>
<p>$$x+2 = A(x^2+1) + (ux+v)(x+1) = (A+u)x^2 + (u+v)x + (A+v),$$</p>
<p>identità valida per ogni $x\\in\\mathbb{R}$. Valutando in $x=-1$ si ottiene subito $1 = 2A$, cioè $A = \\frac{1}{2}$; dal coefficiente di $x^2$: $A+u = 0$, quindi $u = -\\frac{1}{2}$; dal termine noto: $A+v = 2$, quindi $v = \\frac{3}{2}$. Il coefficiente di $x$ fa da controllo: $u+v = -\\frac{1}{2}+\\frac{3}{2} = 1$, corretto.</p>
<p><strong>4. Integrazione pezzo per pezzo.</strong></p>
<p>$$\\int \\frac{x+2}{(x+1)(x^2+1)}\\,dx = \\frac{1}{2}\\int\\frac{dx}{x+1} - \\frac{1}{2}\\int\\frac{x}{x^2+1}\\,dx + \\frac{3}{2}\\int\\frac{dx}{x^2+1}.$$</p>
<ul>
  <li>Il primo integrale dà $\\frac{1}{2}\\log|x+1|$.</li>
  <li>Nel secondo si fa comparire la derivata del denominatore: $-\\frac{1}{2}\\int\\frac{x}{x^2+1}\\,dx = -\\frac{1}{4}\\int\\frac{2x}{x^2+1}\\,dx = -\\frac{1}{4}\\log(x^2+1)$ (valore assoluto omesso perché $x^2+1 \\gt 0$).</li>
  <li>Il terzo è il modello dell'arcotangente: $\\frac{3}{2}\\arctan x$.</li>
</ul>
<p><strong>5. Conclusione.</strong></p>
<p>$$\\int \\frac{x+2}{(x+1)(x^2+1)}\\,dx = \\frac{1}{2}\\log|x+1| - \\frac{1}{4}\\log(x^2+1) + \\frac{3}{2}\\arctan x + c,$$</p>
<p>su ciascuno dei due intervalli del dominio.</p>
<p><strong>6. Verifica.</strong> Derivando:</p>
<p>$$\\frac{1}{2(x+1)} - \\frac{x}{2(x^2+1)} + \\frac{3}{2(x^2+1)} = \\frac{(x^2+1) - x(x+1) + 3(x+1)}{2(x+1)(x^2+1)} = \\frac{2x+4}{2(x+1)(x^2+1)} = \\frac{x+2}{(x+1)(x^2+1)}.$$</p>`
      }
    ],

    oral_cards: [
      {
        type: "definizione",
        front: "Che cos'è una funzione razionale e qual è il suo dominio naturale?",
        back: "È una funzione esprimibile come $f(x) = \\frac{P(x)}{Q(x)}$ con $P, Q$ polinomi a coefficienti reali e $Q \\not\\equiv 0$ (polinomio non identicamente nullo). Il dominio naturale è $\\operatorname{dom}(f) = \\{x \\in \\mathbb{R} : Q(x) \\neq 0\\}$, cioè $\\mathbb{R}$ privato di un numero finito di punti (al più $\\deg Q$): è un'unione finita di intervalli aperti disgiunti."
      },
      {
        type: "tranello",
        front: "Qual è la differenza fra $Q(x) \\not\\equiv 0$ e $Q(x) \\neq 0$?",
        back: "$Q(x) \\not\\equiv 0$ è una condizione <em>sul polinomio</em>: serve solo perché la scrittura $P/Q$ abbia senso come funzione razionale. $Q(x) \\neq 0$ è una condizione <em>puntuale</em>: individua i singoli punti in cui la funzione è effettivamente definita. Confonderle è un errore tipico."
      },
      {
        type: "tranello",
        front: "Perché scrivere $\\int \\frac{1}{x}\\,dx = \\log|x| + c$ con un'unica costante è un abuso di notazione?",
        back: "Perché il teorema che caratterizza le primitive a meno di una costante additiva vale <strong>su un intervallo</strong>. Il dominio di $1/x$ è $(-\\infty,0)\\cup(0,+\\infty)$, sconnesso: la costante può essere scelta in modo <em>diverso</em> su ciascuno dei due intervalli. Nei problemi di Cauchy bisogna lavorare sull'intervallo che contiene il dato iniziale."
      },
      {
        type: "formula",
        front: "Quali sono i due integrali di riferimento su cui poggia tutta la teoria?",
        back: "Il modello logaritmico $\\int \\frac{1}{x}\\,dx = \\log|x| + c$ e il modello arcotangente $\\int \\frac{1}{x^2+1}\\,dx = \\arctan(x) + c$. Ogni funzione razionale si integra riconducendosi a questi due, più le potenze $(x-b)^{-m}$ e $(x^2+px+q)^{-m}$."
      },
      {
        type: "domanda",
        front: "Che cosa si fa se $\\deg P \\ge \\deg Q$? Perché è necessario?",
        back: "Si esegue la divisione con resto: $P = A\\,Q + R$ con $\\deg R \\lt \\deg Q$, da cui $\\frac{P}{Q} = A(x) + \\frac{R(x)}{Q(x)}$ e $\\int \\frac{P}{Q}\\,dx = \\int A\\,dx + \\int \\frac{R}{Q}\\,dx$. È necessario perché il teorema dei fratti semplici vale <strong>solo</strong> per frazioni proprie: ogni fratto semplice ha numeratore di grado minore del denominatore, quindi anche la loro somma è propria."
      },
      {
        type: "domanda",
        front: "Enuncia il teorema di fattorizzazione reale dei polinomi.",
        back: "Se $Q(x) = a_n x^n + \\dots + a_0$ con $a_n \\neq 0$ e $n \\ge 1$, allora $Q(x) = a_n (x-b_1)^{h_1}\\cdots(x-b_j)^{h_j}(x^2+p_1x+q_1)^{k_1}\\cdots(x^2+p_mx+q_m)^{k_m}$, con $b_i$ reali distinti, i trinomi distinti e $p_r^2 - 4q_r \\lt 0$, e $h_1+\\dots+h_j+2(k_1+\\dots+k_m) = n$. Discende dal Teorema Fondamentale dell'Algebra (la cui dimostrazione non è svolta nel corso)."
      },
      {
        type: "dimostrazione",
        front: "Perché è lecito valutare l'identità dei numeratori nelle radici di $Q$, che sono escluse dal dominio?",
        back: "Dopo aver moltiplicato per $Q(x)$ i due membri non sono più frazioni ma <strong>polinomi</strong>. Essi coincidono in tutti i punti di $\\mathbb{R}$ tranne un numero finito, cioè in infiniti punti; la loro differenza è un polinomio con infinite radici, dunque il polinomio nullo. I due polinomi sono quindi identici coefficiente per coefficiente, e l'identità vale per <em>ogni</em> $x \\in \\mathbb{R}$, radici di $Q$ comprese. Non si sta mai sostituendo in un denominatore nullo."
      },
      {
        type: "tranello",
        front: "Nel fattore $(x-b)^h$ con $h \\gt 1$, posso omettere le potenze intermedie se sospetto che i coefficienti siano nulli?",
        back: "No. Vanno inserite <strong>tutte</strong> le potenze da $1$ a $h$: $\\frac{A_1}{x-b} + \\frac{A_2}{(x-b)^2} + \\dots + \\frac{A_h}{(x-b)^h}$. Omettere anche una sola potenza rende in generale il sistema dei coefficienti impossibile. I coefficienti possono poi risultare nulli — come in $\\frac{2x+1}{(x+1)^4}$, dove $A=B=0$ — ma andavano comunque previsti nell'impostazione."
      },
      {
        type: "formula",
        front: "Come si tratta un fratto $\\frac{ux+v}{x^2+px+q}$ con $\\Delta \\lt 0$?",
        back: "Si riscrive il numeratore facendo comparire la derivata del denominatore: $ux+v = B(2x+p)+C$ con $B = \\frac{u}{2}$ e $C = v - \\frac{up}{2}$. La quota con $B$ dà $\\int\\frac{2x+p}{x^2+px+q}dx = \\log(x^2+px+q)+c$ (senza valore assoluto, perché $\\Delta\\lt0$ implica argomento positivo); la quota con $C$ ha numeratore costante e si risolve col completamento del quadrato, portando all'arcotangente."
      },
      {
        type: "dimostrazione",
        front: "Come si calcola $\\int \\frac{dx}{x^2+x+1}$?",
        back: "Completamento del quadrato: $x^2+x+1 = \\left(x+\\frac12\\right)^2 + \\frac34 = \\frac34\\left[\\left(\\frac{2}{\\sqrt3}\\left(x+\\frac12\\right)\\right)^2+1\\right]$. Posto $y = \\frac{2}{\\sqrt3}\\left(x+\\frac12\\right)$, $dx = \\frac{\\sqrt3}{2}dy$, si ottiene $\\frac{2\\sqrt3}{3}\\int\\frac{dy}{y^2+1} = \\frac{2\\sqrt{3}}{3}\\arctan\\left(\\frac{2}{\\sqrt{3}}\\left(x+\\frac12\\right)\\right)+c$. Qui il dominio è tutto $\\mathbb{R}$: un solo intervallo, costante unica."
      },
      {
        type: "domanda",
        front: "Quale caso NON è risolubile con le sole tecniche viste a lezione?",
        back: "I termini $\\frac{C}{(x^2+px+q)^m}$ con $m \\gt 1$, numeratore <strong>costante</strong> e trinomio irriducibile: non basta una sostituzione, serve la formula di riduzione $I_{m+1} = \\frac{1}{2m}\\frac{y}{(y^2+1)^m} + \\frac{2m-1}{2m}I_m$ (materiale di completamento, non svolto a lezione). Tutto il resto — fattori lineari di qualunque molteplicità, fattori quadratici semplici, e la parte proporzionale a $2x+p$ nelle potenze — è coperto."
      },
      {
        type: "formula",
        front: "Come si integra $\\int \\frac{2x}{(x^2+1)^m}\\,dx$?",
        back: "Con la sostituzione $y = x^2+1$, $dy = 2x\\,dx$: diventa $\\int y^{-m}dy$, che vale $\\log(x^2+1)+c$ se $m=1$, e $\\frac{1}{(1-m)(x^2+1)^{m-1}}+c$ se $m \\neq 1$."
      }
    ]
};

