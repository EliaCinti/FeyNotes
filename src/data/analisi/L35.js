const LESSON = {
    id: "L35", date: "Lezione 38 — 3 Dic 2026",
    title: "Introduzione all'integrale di Riemann",
    abstract: "Dall'idea geometrica di approssimare un'area con rettangoli alla definizione formale di integrale di Riemann: partizioni, somme superiori e inferiori, monotonia rispetto al raffinamento, criterio di integrabilità, un controesempio di funzione non integrabile e le proprietà fondamentali dell'integrale.",

    sections: [
      {
        id: "s38-idea-geometrica",
        type: "section",
        title: "L'idea geometrica: approssimazione dell'area",
        icon: "📐",
        content: `<p>L'obiettivo di questa lezione è introdurre la teoria dell'integrazione secondo Riemann. L'idea di partenza è puramente geometrica e intuitiva: vogliamo definire e calcolare l'<strong>area</strong> della regione di piano compresa tra il grafico di una funzione $f$, l'asse delle ascisse e le rette verticali corrispondenti agli estremi di un intervallo $[a,b]$.</p>
<p>Per fare ciò, cerchiamo di approssimare l'area sottesa alla curva mediante figure geometriche elementari di cui sappiamo calcolare l'area: i <strong>rettangoli</strong>.</p>`,
        subsections: [
          {
            subtitle: "Due approssimazioni complementari",
            content: `<p>Possiamo procedere in due modi complementari:</p>
<ul>
  <li>approssimare l'area <strong>dall'alto</strong>, considerando dei rettangoli che contengono il grafico (rettangoli <em>circoscritti</em>, o somme superiori);</li>
  <li>approssimare l'area <strong>dal basso</strong>, considerando dei rettangoli interamente contenuti sotto il grafico (rettangoli <em>inscritti</em>, o somme inferiori).</li>
</ul>
<p>L'aspettativa intuitiva è che, rendendo la suddivisione della base sempre più fitta (ossia considerando rettangoli con basi via via più piccole), la differenza tra l'area dei rettangoli e l'area effettiva sottesa alla curva diventi arbitrariamente piccola, e che le approssimazioni dall'alto e dal basso convergano allo stesso valore numerico.</p>`
          },
          {
            subtitle: "Aree con segno",
            content: `<p>Se la funzione assume valori negativi in una parte del dominio, il concetto geometrico di area viene esteso considerando l'area <em>con segno</em>. Poiché l'area di ciascun rettangolo è data dal prodotto $\\text{base} \\times \\text{altezza}$, se la funzione è negativa l'ordinata corrispondente all'altezza sarà negativa. Di conseguenza:</p>
<ul>
  <li>le regioni situate al di sopra dell'asse $x$ forniscono un <strong>contributo positivo</strong>;</li>
  <li>le regioni situate al di sotto dell'asse $x$ forniscono un <strong>contributo negativo</strong>.</li>
</ul>`
          }
        ],
        extra_content: `<p>Non tutte le funzioni si prestano a questo processo: vedremo che la definizione formale di integrale permetterà di distinguere le funzioni integrabili da quelle che non lo sono.</p>`
      },

      {
        id: "s38-partizioni-somme",
        type: "section",
        title: "Partizioni di un intervallo e somme di Riemann",
        icon: "✂️",
        content: `<p>Per costruire formalmente questa teoria, fissiamo un intervallo chiuso e limitato $[a,b] \\subset \\mathbb{R}$ e consideriamo una funzione <strong>limitata</strong> su di esso.</p>`,
        subsections: [
          {
            subtitle: "Funzione limitata: perché serve",
            content: `<p><strong>Definizione.</strong> Una funzione $f \\colon [a,b] \\to \\mathbb{R}$ si dice <strong>limitata</strong> se esistono due numeri reali $m, M \\in \\mathbb{R}$ tali che</p>
<p>$$m \\le f(x) \\le M \\quad \\forall x \\in [a,b].$$</p>
<p>Equivalentemente, esiste una costante reale $L \\ge 0$ tale che $|f(x)| \\le L$ per ogni $x \\in [a,b]$.</p>
<p>La richiesta di limitatezza è <strong>essenziale fin dall'inizio</strong>: volendo costruire dei rettangoli le cui altezze siano legate ai valori assunti da $f$, se la funzione non fosse limitata le altezze potrebbero essere infinite, rendendo priva di senso l'approssimazione mediante rettangoli finiti.</p>`
          },
          {
            subtitle: "Suddivisioni o partizioni",
            content: `<p>Per definire la base dei rettangoli, dividiamo l'intervallo $[a,b]$ in un numero finito di sottointervalli.</p>
<p><strong>Definizione (partizione o suddivisione).</strong> Dato un intervallo $[a,b]$, una <strong>partizione</strong> $D$ di $[a,b]$ è un sottoinsieme finito di punti di $[a,b]$</p>
<p>$$D = \\{x_0, x_1, x_2, \\dots, x_n\\}$$</p>
<p>ordinati in modo strettamente crescente:</p>
<p>$$a = x_0 \\lt x_1 \\lt x_2 \\lt \\dots \\lt x_{n-1} \\lt x_n = b.$$</p>
<p>Una suddivisione $D$ divide $[a,b]$ in $n$ sottointervalli chiusi $[x_0,x_1], [x_1,x_2], \\dots, [x_{n-1},x_n]$, la cui unione coincide con l'intero intervallo</p>
<p>$$\\bigcup_{i=1}^n [x_{i-1}, x_i] = [a,b],$$</p>
<p>e che sono a due a due disgiunti a meno degli estremi in comune. Ciascun intervallino $[x_{i-1},x_i]$ ha ampiezza $x_i - x_{i-1}$.</p>`
          },
          {
            subtitle: "Partizione equispaziata",
            content: `<p>Una partizione $D$ di $[a,b]$ in $n$ intervalli si dice <strong>equispaziata</strong> se tutti i sottointervalli hanno la stessa ampiezza, pari alla lunghezza totale divisa per $n$:</p>
<p>$$x_i - x_{i-1} = \\frac{b-a}{n} \\quad \\forall i = 1, \\dots, n.$$</p>
<p>I punti della suddivisione equispaziata sono esplicitamente dati da</p>
<p>$$x_i = a + i \\, \\frac{b-a}{n}, \\quad i = 0, 1, \\dots, n.$$</p>
<p>Indicheremo con $D_n$ la partizione equispaziata di $[a,b]$ in $n$ intervalli.</p>
<figure class="figura" data-id="analisi1_lez38a_g1"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez38a_g1-figure_1">
  <g id="analisi1_lez38a_g1-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez38a_g1-axes_1">
   <g id="analisi1_lez38a_g1-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez38a_g1-matplotlib.axis_1">
    <g id="analisi1_lez38a_g1-xtick_1">
     <g id="analisi1_lez38a_g1-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_2">
      <defs>
       <path id="analisi1_lez38a_g1-mf3049cc178" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mf3049cc178" x="44.8" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_1">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(41.300625 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38a_g1-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-xtick_2">
     <g id="analisi1_lez38a_g1-line2d_3">
      <path d="M 116 364 
L 116 24 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mf3049cc178" x="116" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_2">
      <!-- 0.5 -->
      <g style="fill: currentColor" transform="translate(107.253281 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38a_g1-DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez38a_g1-DejaVuSans-18" d="M 691 4666 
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
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-13"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-18" transform="translate(95.40625 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-xtick_3">
     <g id="analisi1_lez38a_g1-line2d_5">
      <path d="M 187.2 364 
L 187.2 24 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mf3049cc178" x="187.2" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_3">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(183.700625 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38a_g1-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-xtick_4">
     <g id="analisi1_lez38a_g1-line2d_7">
      <path d="M 222.8 364 
L 222.8 24 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mf3049cc178" x="222.8" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_4">
      <!-- 1.25 -->
      <g style="fill: currentColor" transform="translate(210.553906 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38a_g1-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-14"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-15" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-18" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-xtick_5">
     <g id="analisi1_lez38a_g1-line2d_9">
      <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mf3049cc178" x="329.6" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_5">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(326.100625 208.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-xtick_6">
     <g id="analisi1_lez38a_g1-line2d_11">
      <path d="M 436.4 364 
L 436.4 24 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mf3049cc178" x="436.4" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_6">
      <!-- 2.75 -->
      <g style="fill: currentColor" transform="translate(424.153906 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38a_g1-DejaVuSans-1a" d="M 525 4666 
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
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-15"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-1a" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-18" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-xtick_7">
     <g id="analisi1_lez38a_g1-line2d_13">
      <path d="M 472 364 
L 472 24 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mf3049cc178" x="472" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_7">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(468.500625 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38a_g1-DejaVuSans-16" d="M 2597 2516 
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
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-xtick_8">
     <g id="analisi1_lez38a_g1-line2d_15">
      <path d="M 543.2 364 
L 543.2 24 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mf3049cc178" x="543.2" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_8">
      <!-- 3.5 -->
      <g style="fill: currentColor" transform="translate(534.453281 208.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-16"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-18" transform="translate(95.40625 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-xtick_9">
     <g id="analisi1_lez38a_g1-line2d_17">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mf3049cc178" x="614.4" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_9">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(610.900625 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38a_g1-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-matplotlib.axis_2">
    <g id="analisi1_lez38a_g1-ytick_1">
     <g id="analisi1_lez38a_g1-line2d_19">
      <path d="M 44.8 347 
L 614.4 347 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_20">
      <defs>
       <path id="analisi1_lez38a_g1-mbe8cab8ad2" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mbe8cab8ad2" x="44.8" y="347" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_10">
      <!-- -0.45 -->
      <g style="fill: currentColor" transform="translate(9.839219 351.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38a_g1-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-13" transform="translate(36.078125 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-11" transform="translate(99.703125 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-17" transform="translate(131.484375 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-18" transform="translate(195.109375 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-ytick_2">
     <g id="analisi1_lez38a_g1-line2d_21">
      <path d="M 44.8 296 
L 614.4 296 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_22">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mbe8cab8ad2" x="44.8" y="296" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_11">
      <!-- -0.3 -->
      <g style="fill: currentColor" transform="translate(16.837969 300.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-13" transform="translate(36.078125 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-11" transform="translate(99.703125 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-16" transform="translate(131.484375 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-ytick_3">
     <g id="analisi1_lez38a_g1-line2d_23">
      <path d="M 44.8 245 
L 614.4 245 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_24">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mbe8cab8ad2" x="44.8" y="245" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_12">
      <!-- -0.15 -->
      <g style="fill: currentColor" transform="translate(9.839219 249.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-13" transform="translate(36.078125 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-11" transform="translate(99.703125 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-14" transform="translate(131.484375 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-18" transform="translate(195.109375 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-ytick_4">
     <g id="analisi1_lez38a_g1-line2d_25">
      <path d="M 44.8 194 
L 614.4 194 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_26">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mbe8cab8ad2" x="44.8" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_13">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(31.30125 198.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-ytick_5">
     <g id="analisi1_lez38a_g1-line2d_27">
      <path d="M 44.8 143 
L 614.4 143 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_28">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mbe8cab8ad2" x="44.8" y="143" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_14">
      <!-- 0.15 -->
      <g style="fill: currentColor" transform="translate(13.807813 147.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-13"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-14" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-18" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-ytick_6">
     <g id="analisi1_lez38a_g1-line2d_29">
      <path d="M 44.8 92 
L 614.4 92 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_30">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mbe8cab8ad2" x="44.8" y="92" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_15">
      <!-- 0.3 -->
      <g style="fill: currentColor" transform="translate(20.806563 96.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-13"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-16" transform="translate(95.40625 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38a_g1-ytick_7">
     <g id="analisi1_lez38a_g1-line2d_31">
      <path d="M 44.8 41 
L 614.4 41 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38a_g1-line2d_32">
      <g>
       <use xlink:href="#analisi1_lez38a_g1-mbe8cab8ad2" x="44.8" y="41" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38a_g1-text_16">
      <!-- 0.45 -->
      <g style="fill: currentColor" transform="translate(13.807813 45.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-13"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-17" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-18" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-line2d_33">
    <defs>
     <path id="analisi1_lez38a_g1-m7f5995b16d" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez38a_g1-m7f5995b16d" x="614.4" y="194" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-line2d_34">
    <defs>
     <path id="analisi1_lez38a_g1-m624362e5b1" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez38a_g1-m624362e5b1" x="44.8" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-line2d_35">
    <path d="M 44.8 194 
L 614.4 194 
L 614.4 194 
" clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez38a_g1-patch_3">
    <path d="M 44.8 364 
L 44.8 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez38a_g1-patch_4">
    <path d="M 44.8 194 
L 614.4 194 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez38a_g1-text_17">
    <g style="fill: currentColor" transform="translate(122 188) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez38a_g1-DejaVuSans-Oblique-44" d="M 3438 1997 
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
      <path id="analisi1_lez38a_g1-DejaVuSans-20" d="M 678 2906 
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
      <path id="analisi1_lez38a_g1-DejaVuSans-Oblique-5b" d="M 3841 3500 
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
     </defs>
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-Oblique-44"/>
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-20" transform="translate(80.761719 0)"/>
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-Oblique-5b" transform="translate(184.033203 0)"/>
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-13" transform="translate(243.212891 -14.999951) scale(0.7)"/>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-text_18">
    <g style="fill: currentColor" transform="translate(228.8 188) scale(0.11 -0.11)">
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-Oblique-5b" transform="translate(0 0.3125)"/>
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-14" transform="translate(59.179688 -14.687451) scale(0.7)"/>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-text_19">
    <g style="fill: currentColor" transform="translate(335.6 188) scale(0.11 -0.11)">
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-Oblique-5b" transform="translate(0 0.3125)"/>
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-15" transform="translate(59.179688 -14.687451) scale(0.7)"/>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-text_20">
    <g style="fill: currentColor" transform="translate(442.4 188) scale(0.11 -0.11)">
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-Oblique-5b" transform="translate(0 0.3125)"/>
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-16" transform="translate(59.179688 -14.687451) scale(0.7)"/>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-text_21">
    <g style="fill: currentColor" transform="translate(549.2 188) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez38a_g1-DejaVuSans-Oblique-45" d="M 3169 2138 
Q 3169 2591 2961 2847 
Q 2753 3103 2388 3103 
Q 2122 3103 1889 2973 
Q 1656 2844 1484 2597 
Q 1303 2338 1198 1995 
Q 1094 1653 1094 1313 
Q 1094 881 1298 636 
Q 1503 391 1863 391 
Q 2134 391 2365 517 
Q 2597 644 2772 891 
Q 2950 1147 3059 1487 
Q 3169 1828 3169 2138 
z
M 1381 2969 
Q 1594 3256 1914 3420 
Q 2234 3584 2584 3584 
Q 3122 3584 3439 3221 
Q 3756 2859 3756 2241 
Q 3756 1734 3570 1259 
Q 3384 784 3041 416 
Q 2816 172 2522 40 
Q 2228 -91 1906 -91 
Q 1566 -91 1316 65 
Q 1066 222 909 531 
L 806 0 
L 231 0 
L 1178 4863 
L 1753 4863 
L 1381 2969 
z
" transform="scale(0.015625)"/>
     </defs>
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-Oblique-45" transform="translate(0 0.015625)"/>
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-20" transform="translate(82.958984 0.015625)"/>
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-Oblique-5b" transform="translate(186.230469 0.015625)"/>
     <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-17" transform="translate(245.410156 -14.984326) scale(0.7)"/>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-line2d_36">
    <defs>
     <path id="analisi1_lez38a_g1-mbdb06e04fc" d="M 0 2.75 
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
    <g clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)">
     <use xlink:href="#analisi1_lez38a_g1-mbdb06e04fc" x="116" y="194" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-line2d_37">
    <g clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)">
     <use xlink:href="#analisi1_lez38a_g1-mbdb06e04fc" x="222.8" y="194" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-line2d_38">
    <g clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)">
     <use xlink:href="#analisi1_lez38a_g1-mbdb06e04fc" x="329.6" y="194" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-line2d_39">
    <g clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)">
     <use xlink:href="#analisi1_lez38a_g1-mbdb06e04fc" x="436.4" y="194" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-line2d_40">
    <g clip-path="url(#analisi1_lez38a_g1-pcfce2cb6b8)">
     <use xlink:href="#analisi1_lez38a_g1-mbdb06e04fc" x="543.2" y="194" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez38a_g1-legend_1">
    <g id="analisi1_lez38a_g1-line2d_41">
     <path d="M 538.723437 38.408281 
L 549.723437 38.408281 
L 560.723437 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez38a_g1-text_22">
     <!-- asse x -->
     <g style="fill: currentColor" transform="translate(569.523437 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez38a_g1-DejaVuSans-44" d="M 2194 1759 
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
       <path id="analisi1_lez38a_g1-DejaVuSans-56" d="M 2834 3397 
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
       <path id="analisi1_lez38a_g1-DejaVuSans-48" d="M 3597 1894 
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
       <path id="analisi1_lez38a_g1-DejaVuSans-3" transform="scale(0.015625)"/>
       <path id="analisi1_lez38a_g1-DejaVuSans-5b" d="M 3513 3500 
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
      <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-44"/>
      <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-56" transform="translate(61.28125 0)"/>
      <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-56" transform="translate(113.375 0)"/>
      <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-48" transform="translate(165.46875 0)"/>
      <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-3" transform="translate(227 0)"/>
      <use xlink:href="#analisi1_lez38a_g1-DejaVuSans-5b" transform="translate(258.78125 0)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez38a_g1-pcfce2cb6b8">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>
<p>La figura mostra un esempio di partizione equispaziata di un intervallo: i punti $x_0, x_1, \\dots, x_n$ scandiscono l'asse a passi costanti.</p>`
          },
          {
            subtitle: "Somme superiori e somme inferiori",
            content: `<p>Fissata una generica partizione $D = \\{x_0, \\dots, x_n\\}$ di $[a,b]$, possiamo definire formalmente le aree approssimate dall'alto e dal basso.</p>
<p>Poiché la funzione $f$ <strong>non è necessariamente continua</strong>, non siamo certi dell'esistenza di massimo e minimo su ciascun intervallino $[x_{i-1},x_i]$. Tuttavia, essendo $f$ limitata, l'estremo superiore e l'estremo inferiore esistono sempre finiti. Poniamo, per ogni $i = 1, \\dots, n$:</p>
<p>$$M_i = \\sup_{x \\in [x_{i-1}, x_i]} f(x), \\qquad m_i = \\inf_{x \\in [x_{i-1}, x_i]} f(x).$$</p>
<p><strong>Definizione (somma superiore e somma inferiore).</strong> Data $f \\colon [a,b] \\to \\mathbb{R}$ limitata e una partizione $D$ di $[a,b]$:</p>
<ul>
  <li>la <strong>somma superiore</strong> $S(D)$ è la somma delle aree dei rettangoli circoscritti:
  <p>$$S(D) = \\sum_{i=1}^n M_i \\, (x_i - x_{i-1}) = \\sum_{i=1}^n \\left( \\sup_{x \\in [x_{i-1}, x_i]} f(x) \\right)(x_i - x_{i-1});$$</p></li>
  <li>la <strong>somma inferiore</strong> $s(D)$ è la somma delle aree dei rettangoli inscritti:
  <p>$$s(D) = \\sum_{i=1}^n m_i \\, (x_i - x_{i-1}) = \\sum_{i=1}^n \\left( \\inf_{x \\in [x_{i-1}, x_i]} f(x) \\right)(x_i - x_{i-1}).$$</p></li>
</ul>
<p>Nel caso in cui la partizione considerata sia quella equispaziata $D_n$, le somme superiore e inferiore vengono indicate rispettivamente con $S_n$ e $s_n$.</p>
<p><strong>Da visualizzare:</strong> conviene farsi un disegno mentale con $f(x) = x$ su $[0,1]$ e la partizione equispaziata. Su ogni intervallino la <em>base</em> è $x_i - x_{i-1} = \\frac{1}{n}$; il rettangolo inscritto ha altezza $m_i = x_{i-1}$ (bordo sinistro, perché la funzione cresce) e quello circoscritto ha altezza $M_i = x_i$ (bordo destro). I rettangoli inscritti stanno tutti sotto il grafico, quelli circoscritti lo contengono, e la differenza tra le due famiglie è la "scaletta" di spessore $\\frac{1}{n}$ che si vede lungo la retta. Questo è esattamente lo schema su cui si lavora nell'esercizio Scritto 4.</p>`
          }
        ],
        formulas: [
          { label: "Somma superiore", latex: "S(D) = \\sum_{i=1}^n M_i \\, (x_i - x_{i-1})" },
          { label: "Somma inferiore", latex: "s(D) = \\sum_{i=1}^n m_i \\, (x_i - x_{i-1})" },
          { label: "Punti equispaziati", latex: "x_i = a + i\\,\\frac{b-a}{n}" }
        ],
        extra_content: `<p><strong>Osservazione.</strong> Poiché per definizione di estremo inferiore e superiore si ha $m_i \\le M_i$ per ogni $i = 1, \\dots, n$, e dato che le ampiezze $(x_i - x_{i-1})$ sono strettamente positive, per una stessa suddivisione $D$ vale sempre</p>
<p>$$s(D) \\le S(D).$$</p>`
      },

      {
        id: "s38-raffinamento",
        type: "section",
        title: "Raffinamento delle partizioni e confronto",
        icon: "🔍",
        content: `<p>Un problema teorico immediato è il seguente: se consideriamo due suddivisioni completamente diverse, o se cambiamo il modo di suddividere l'intervallo, che relazione c'è tra le corrispondenti somme superiori e inferiori? Per rispondere, consideriamo cosa accade quando <strong>aggiungiamo punti</strong> a una partizione.</p>
<p><strong>Definizione (partizione più fine).</strong> Siano $D$ e $D'$ due partizioni di $[a,b]$. Si dice che $D'$ è un <strong>raffinamento</strong> di $D$ (o che $D'$ è <strong>più fine</strong> di $D$) se $D \\subseteq D'$.</p>`,
        subsections: [
          {
            subtitle: "Aggiunta di un punto",
            content: `<p>Consideriamo il caso elementare in cui $D'$ contenga un solo punto in più rispetto a $D$, cioè $D' = D \\cup \\{\\bar{x}\\}$, con $\\bar{x} \\in (x_{j-1}, x_j)$ per un certo indice $j$. L'intervallo $[x_{j-1}, x_j]$ viene così suddiviso in $[x_{j-1}, \\bar{x}]$ e $[\\bar{x}, x_j]$.</p>
<ul>
  <li><strong>Estremo inferiore:</strong> su ciascuno dei due sottointervalli, l'estremo inferiore della funzione può solo aumentare o rimanere uguale rispetto all'estremo inferiore sull'intervallo originario più grande. Pertanto i rettangoli inscritti si alzano e la somma inferiore complessiva aumenta: $s(D) \\le s(D')$.</li>
  <li><strong>Estremo superiore:</strong> su ciascuno dei due sottointervalli, l'estremo superiore può solo diminuire o rimanere uguale rispetto all'estremo superiore sull'intervallo più grande. Pertanto i rettangoli circoscritti si abbassano e la somma superiore complessiva diminuisce: $S(D') \\le S(D)$.</li>
</ul>
<p>Iterando il ragionamento (per induzione sul numero finito di punti di $D' \\setminus D$) si ottiene che, se $D \\subseteq D'$, allora</p>
<p>$$s(D) \\le s(D') \\qquad \\text{e} \\qquad S(D') \\le S(D):$$</p>
<p>raffinando la partizione, <strong>le somme inferiori crescono e le somme superiori decrescono</strong>.</p>`
          },
          {
            subtitle: "Confronto tra partizioni arbitrarie",
            content: `<p>Questo comportamento consente di dimostrare che <em>qualsiasi</em> somma inferiore è sempre minore o uguale di <em>qualsiasi</em> somma superiore, anche se calcolate rispetto a due partizioni distinte.</p>
<p><strong>Lemma.</strong> Sia $f \\colon [a,b] \\to \\mathbb{R}$ limitata e siano $D_1$ e $D_2$ due partizioni arbitrarie di $[a,b]$. Allora $s(D_1) \\le S(D_2)$.</p>
<p><strong>Dimostrazione.</strong> Consideriamo la suddivisione unione $D = D_1 \\cup D_2$. La partizione $D$ contiene sia tutti i punti di $D_1$ sia tutti i punti di $D_2$, dunque è un raffinamento di entrambe:</p>
<p>$$D_1 \\subseteq D \\quad \\text{e} \\quad D_2 \\subseteq D.$$</p>
<p>Applicando la proprietà di monotonia rispetto al raffinamento: poiché $D$ raffina $D_1$, la somma inferiore aumenta, $s(D_1) \\le s(D)$; poiché $D$ raffina $D_2$, la somma superiore diminuisce, $S(D) \\le S(D_2)$. D'altra parte, per la medesima partizione $D$ sappiamo che $s(D) \\le S(D)$. Concatenando:</p>
<p>$$s(D_1) \\le s(D) \\le S(D) \\le S(D_2),$$</p>
<p>da cui la tesi $s(D_1) \\le S(D_2)$. $\\blacksquare$</p>`
          },
          {
            subtitle: "Conseguenza: insiemi separati",
            content: `<p>Questo risultato è fondamentale: garantisce che l'insieme delle somme inferiori e l'insieme delle somme superiori sono insiemi numerici <strong>separati</strong>. Il lemma ci dice che qualsiasi elemento di</p>
<p>$$\\{s(D) : D \\text{ è una suddivisione di } [a,b]\\}$$</p>
<p>è minore o uguale di qualsiasi elemento di</p>
<p>$$\\{S(D) : D \\text{ è una suddivisione di } [a,b]\\}.$$</p>
<p>Di conseguenza, l'insieme delle somme inferiori è limitato superiormente da una qualsiasi somma superiore e ammette quindi estremo superiore finito $\\sup_{D} s(D)$; analogamente, l'insieme delle somme superiori è limitato inferiormente da una qualunque somma inferiore e ammette estremo inferiore finito $\\inf_{D} S(D)$.</p>`
          }
        ],
        formulas: [
          { label: "Monotonia nel raffinamento", latex: "D \\subseteq D' \\;\\Rightarrow\\; s(D) \\le s(D') \\;\\text{ e }\\; S(D') \\le S(D)" },
          { label: "Lemma di confronto", latex: "s(D_1) \\le S(D_2) \\quad \\forall D_1, D_2" }
        ]
      },

      {
        id: "s38-alert-raffinamento",
        type: "alert_box",
        title: "Attenzione: raffinare ≠ usare più punti",
        icon: "⚠️",
        content: `<p>Raffinare una partizione non significa semplicemente "usare più punti", ma <strong>aggiungere punti conservando tutti quelli già presenti</strong> ($D \\subseteq D'$).</p>
<p>La sola crescita del <em>numero</em> di punti non garantisce le disuguaglianze $s(D) \\le s(D')$ e $S(D') \\le S(D)$: se $D'$ ha più punti di $D$ ma non li contiene tutti, nulla si può concludere. In particolare, le partizioni equispaziate di $[a,b]$ in $n$ e in $n+1$ sotto-intervalli <strong>non</strong> sono in generale una il raffinamento dell'altra (lo sono, ad esempio, quelle in $n$ e in $2n$ parti), e quindi le successioni $n \\mapsto s(D_n)$ e $n \\mapsto S(D_n)$ <strong>non sono, in generale, monotone</strong>.</p>`
      },

      {
        id: "s38-definizione-integrale",
        type: "section",
        title: "Definizione di funzione integrabile secondo Riemann",
        icon: "∫",
        content: `<p>Riprendiamo dal confronto tra le somme inferiori e le somme superiori. Dato un intervallo limitato $[a,b]$ e una funzione limitata $f \\colon [a,b] \\to \\mathbb{R}$, per ogni coppia di suddivisioni $D_1, D_2$ abbiamo stabilito che $s(D_1) \\le S(D_2)$.</p>
<p>Poiché ogni somma inferiore è minorante di ogni somma superiore, per approssimare l'area <em>da sotto</em> siamo interessati all'estremo superiore delle somme inferiori, mentre per approssimarla <em>da sopra</em> siamo interessati all'estremo inferiore delle somme superiori. Consideriamo i due insiemi numerici</p>
<p>$$\\mathcal{S}_{\\text{inf}} = \\{ s(D) : D \\text{ suddivisione di } [a,b] \\}, \\qquad \\mathcal{S}_{\\text{sup}} = \\{ S(D) : D \\text{ suddivisione di } [a,b] \\}.$$</p>
<p>L'insieme $\\mathcal{S}_{\\text{inf}}$ è costituito da tutti i numeri reali ottenuti sommando i contributi dei sotto-rettangoli "inscritti" al variare di tutte le partizioni possibili di $[a,b]$, mentre $\\mathcal{S}_{\\text{sup}}$ raccoglie i contributi dei sotto-rettangoli "circoscritti".</p>
<p>Si noti che, se $f$ assume valori di segno qualsiasi, i contributi $m_i(x_i - x_{i-1})$ e $M_i(x_i - x_{i-1})$ sono quantità <em>algebriche</em> (possono cioè essere negative) e <strong>non aree geometriche</strong>: solo nel caso $f \\ge 0$ essi coincidono con vere e proprie aree. Vale comunque sempre</p>
<p>$$\\sup_{D} s(D) \\le \\inf_{D} S(D).$$</p>
<p>A questo punto sorge spontanea la domanda: quando la funzione potrà dirsi effettivamente integrabile? La risposta intuitiva è immediata: quando le due approssimazioni, da sotto e da sopra, <strong>coincidono</strong>.</p>`,
        subsections: [
          {
            subtitle: "Definizione",
            content: `<p><strong>Definizione (funzione integrabile secondo Riemann).</strong> Sia $f \\colon [a,b] \\to \\mathbb{R}$ limitata. La funzione $f$ si dice <strong>integrabile secondo Riemann</strong> in $[a,b]$ se</p>
<p>$$\\sup_{D} s(D) = \\inf_{D} S(D).$$</p>
<p>Tale valore comune prende il nome di <strong>integrale di Riemann</strong> di $f$ su $[a,b]$ e si indica con</p>
<p>$$\\int_a^b f(x) \\, dx.$$</p>
<p>L'espressione $f(x)$ è detta <strong>funzione integranda</strong>, l'intervallo $[a,b]$ è l'<strong>intervallo (o dominio) di integrazione</strong>, e l'insieme di tutte le funzioni integrabili secondo Riemann su $[a,b]$ si denota con $\\mathcal{R}([a,b])$.</p>`
          },
          {
            subtitle: "Formulazione equivalente con partizioni equispaziate",
            content: `<p>La definizione appena data coinvolge <em>tutte</em> le suddivisioni di $[a,b]$, ed è quindi poco maneggevole. Conviene allora chiedersi: qual è una famiglia di suddivisioni particolarmente semplice, per la quale possiamo definire in modo naturale un'operazione di limite? Le partizioni <strong>equispaziate</strong>. Dividendo $[a,b]$ in $n$ intervalli di uguale ampiezza $\\frac{b-a}{n}$ otteniamo infatti una successione di partizioni indicizzata da $n$.</p>
<p>Una formulazione del tutto equivalente della definizione di integrabilità stabilisce che $f$ è integrabile se e solo se</p>
<p>$$\\lim_{n \\to \\infty} s(D_n) = \\lim_{n \\to \\infty} S(D_n),$$</p>
<p>dove $D_n$ indica la suddivisione equispaziata di $[a,b]$ in $n$ sotto-intervalli. In caso di uguaglianza, il valore comune di questi due limiti è proprio $\\int_a^b f(x)\\,dx$.</p>
<p>Due precisazioni importanti:</p>
<ul>
  <li>le partizioni equispaziate sono una scelta <em>comoda</em>, non l'unica possibile: come vedremo nel criterio di integrabilità, si può lavorare con una qualunque successione di partizioni, anche non equispaziate (ed è spesso conveniente farlo, per esempio con suddivisioni geometriche);</li>
  <li>la validità di questa equivalenza <strong>non</strong> discende dalla monotonia delle successioni $s(D_n)$ e $S(D_n)$ rispetto a $n$ — monotonia che in generale non sussiste — bensì dal fatto che <strong>l'ampiezza massima dei sotto-intervalli tende a zero</strong>.</li>
</ul>`
          }
        ],
        formulas: [
          { label: "Integrabilità secondo Riemann", latex: "\\sup_{D} s(D) = \\inf_{D} S(D) = \\int_a^b f(x)\\,dx" },
          { label: "Versione con partizioni equispaziate", latex: "\\lim_{n \\to \\infty} s(D_n) = \\lim_{n \\to \\infty} S(D_n)" }
        ]
      },

      {
        id: "s38-notazione-leibniz",
        type: "section",
        title: "Origine della notazione di Leibniz",
        icon: "✒️",
        content: `<p>Cerchiamo di comprendere il significato profondo della notazione introdotta da Leibniz per l'integrale, $\\int_a^b f(x)\\,dx$. Prendiamo una suddivisione equispaziata $D_n = \\{x_0, \\dots, x_n\\}$ di $[a,b]$. La somma inferiore associata è</p>
<p>$$s(D_n) = \\sum_{i=1}^n m_i \\, (x_i - x_{i-1}), \\qquad x_i - x_{i-1} = \\frac{b-a}{n},$$</p>
<p>dove $m_i = \\inf_{x \\in [x_{i-1},x_i]} f(x)$.</p>
<p>Sottolineiamo che, <strong>per ogni $n$ finito</strong>, quella scritta è una somma di esattamente $n$ addendi, ciascuno dei quali è il prodotto di un numero reale $m_i$ per la lunghezza <em>positiva</em> $\\frac{b-a}{n}$: nessuno di questi contributi è "infinitamente piccolo" (può invece essere nullo, se accade che $m_i = 0$). L'integrale si ottiene solo in un secondo momento, passando al <strong>limite</strong> della successione numerica $\\big(s(D_n)\\big)_n$ (e analogamente di $\\big(S(D_n)\\big)_n$).</p>`,
        subsections: [
          {
            subtitle: "Lettura mnemonica dei simboli",
            content: `<ul>
  <li>la base $\\Delta x_i = x_i - x_{i-1} = \\frac{b-a}{n}$ è una quantità positiva che <em>tende a zero</em> al crescere di $n$; nella notazione di Leibniz essa viene richiamata dal simbolo $dx$, che <strong>non è un numero reale</strong> (né nullo, né "infinitesimo") ma un segnaposto che ricorda rispetto a quale variabile stiamo suddividendo l'intervallo;</li>
  <li>nei punti $x$ in cui $f$ è <strong>continua</strong>, restringendo l'intervallo attorno a $x$ le altezze $m_i$ e $M_i$ si avvicinano entrambe al valore $f(x)$: è da qui che nasce la scrittura "$f(x)\\,dx$" per il contributo generico. Nei punti di discontinuità questo non accade, e infatti l'integrabilità <strong>non</strong> richiede tale convergenza puntuale: ciò che deve tendere a zero è la differenza <em>complessiva</em> $S(D_n) - s(D_n)$, non l'oscillazione $M_i - m_i$ di ogni singolo intervallo contenente un punto fissato (come vedremo, una funzione può essere integrabile pur avendo infiniti punti di discontinuità);</li>
  <li>il simbolo di sommatoria discreta $\\sum$ si trasforma in una "S" allungata, $\\int$, che ricorda il passaggio al limite delle somme estese a tutto l'intervallo compreso tra gli estremi $a$ e $b$.</li>
</ul>`
          }
        ]
      },

      {
        id: "s38-note-dx",
        type: "note_box",
        title: "Come leggere, e come non leggere, il simbolo $dx$",
        icon: "📝",
        content: `<p>L'integrale è a tutti gli effetti una generalizzazione della sommatoria, ma è <strong>fuorviante</strong> immaginarlo come la somma "effettiva" di infiniti rettangoli di area nulla: una somma di addendi nulli sarebbe nulla, e una somma con infiniti addendi non ha senso finché non la si definisce tramite un limite.</p>
<p>La lettura corretta è la seguente: per ogni $n$ finito costruiamo una somma di $n$ rettangoli di base $\\frac{b-a}{n} \\gt 0$ e altezza $m_i$ (oppure $M_i$); poi facciamo tendere $n \\to \\infty$. Il numero finito $\\int_a^b f(x)\\,dx$ è il <em>limite</em> di questa successione di numeri, non il risultato di un'addizione eseguita su infiniti termini.</p>`
      },

      {
        id: "s38-non-integrabile",
        type: "section",
        title: "Un esempio di funzione non integrabile",
        icon: "🚫",
        content: `<p>Tutte le funzioni limitate sono integrabili secondo Riemann, oppure esistono funzioni che violano questa proprietà? La risposta è che <strong>non tutte le funzioni limitate sono integrabili</strong>. Per costruire un controesempio, dobbiamo pensare a una funzione per la quale, su ogni intervallino comunque piccolo, l'estremo superiore e l'estremo inferiore rimangano sempre distanti e non si avvicinino mai.</p>
<p>Per fare ciò, sfruttiamo una proprietà fondamentale della retta reale: la <strong>densità</strong> dell'insieme dei numeri razionali $\\mathbb{Q}$ e dell'insieme dei numeri irrazionali $\\mathbb{R} \\setminus \\mathbb{Q}$.</p>`,
        subsections: [
          {
            subtitle: "Controesempio: la funzione indicatrice di $\\mathbb{Q}$",
            content: `<p>Consideriamo la funzione definita su $[0,1]$ da</p>
<p>$$f(x) = \\begin{cases} 1 & \\text{se } x \\in \\mathbb{Q}, \\\\ 0 & \\text{se } x \\in \\mathbb{R} \\setminus \\mathbb{Q}. \\end{cases}$$</p>
<p>Questa funzione è chiaramente limitata, poiché assume unicamente i valori $0$ e $1$. Tuttavia è <strong>discontinua in ogni punto</strong> del dominio.</p>
<p>Sia $D = \\{x_0, \\dots, x_n\\}$ una qualunque suddivisione di $[0,1]$. In ciascun intervallo $[x_{i-1},x_i]$ (con $x_{i-1} \\lt x_i$):</p>
<ul>
  <li>per la densità di $\\mathbb{Q}$ in $\\mathbb{R}$ esiste sempre almeno un razionale in $[x_{i-1},x_i]$, dunque $M_i = \\sup_{[x_{i-1},x_i]} f = 1$;</li>
  <li>per la densità di $\\mathbb{R} \\setminus \\mathbb{Q}$ in $\\mathbb{R}$ esiste sempre almeno un irrazionale in $[x_{i-1},x_i]$, dunque $m_i = \\inf_{[x_{i-1},x_i]} f = 0$.</li>
</ul>
<p>Calcoliamo allora le somme per la generica partizione $D$:</p>
<p>$$s(D) = \\sum_{i=1}^n 0 \\cdot (x_i - x_{i-1}) = 0,$$</p>
<p>$$S(D) = \\sum_{i=1}^n 1 \\cdot (x_i - x_{i-1}) = \\sum_{i=1}^n (x_i - x_{i-1}) = 1 - 0 = 1,$$</p>
<p>poiché la somma delle lunghezze di tutti i sotto-intervalli restituisce l'intera lunghezza di $[0,1]$. Ne segue che, indipendentemente dalla partizione scelta,</p>
<p>$$\\sup_D s(D) = 0, \\qquad \\inf_D S(D) = 1.$$</p>
<p>Poiché $0 \\ne 1$, la funzione non è integrabile secondo Riemann su $[0,1]$: $f \\notin \\mathcal{R}([0,1])$.</p>
<p>Si osservi che qui l'oscillazione $M_i - m_i = 1$ <em>non</em> si riduce raffinando la partizione: la differenza complessiva $S(D) - s(D) = 1$ resta costante, e il criterio di integrabilità della sezione seguente fallisce nel modo più netto possibile.</p>`
          }
        ],
        extra_content: `<blockquote><p><strong>Nota del Prof. sulla cardinalità e la misura di Lebesgue.</strong> I numeri razionali sono densi nella retta reale, ma dal punto di vista della cardinalità sono "pochi": sono numerabili, ossia hanno la stessa cardinalità dei naturali $\\mathbb{N}$. Al contrario, i reali (e quindi gli irrazionali) sono non numerabili, cioè sono infinitamente di più.</p>
<p>Poiché i razionali sono un insieme trascurabile rispetto agli irrazionali, ci si aspetterebbe intuitivamente che l'area sottesa da questa funzione sia pari a $0$. La teoria dell'integrale di Riemann, tuttavia, si basa sull'<strong>oscillazione</strong> della funzione all'interno di intervalli e non è in grado di cogliere questa distinzione di misura. Per superare questo limite sarà introdotta in corsi più avanzati una nozione più generale di integrale, dovuta a <strong>Lebesgue</strong>, nella quale questa funzione risulta effettivamente integrabile con integrale nullo.</p>
<p>Tuttavia, allargare la nozione di integrale a insiemi più generali comporta un prezzo logico da pagare: l'esistenza di sottoinsiemi non misurabili e paradossi geometrici (come il paradosso di Banach-Tarski, in cui una sfera tridimensionale può essere decomposta in un numero finito di pezzi non misurabili che, riassemblati mediante sole rotazioni e traslazioni, danno origine a due sfere identiche a quella di partenza).</p></blockquote>`
      },

      {
        id: "s38-criterio",
        type: "section",
        title: "Criterio di integrabilità",
        icon: "🎯",
        content: `<p>Per verificare se una funzione è integrabile secondo Riemann non è agevole calcolare esplicitamente l'estremo superiore di tutte le somme inferiori e l'estremo inferiore di tutte le somme superiori. Risulta pertanto fondamentale disporre di un <strong>criterio operativo equivalente</strong>.</p>
<p><strong>Teorema (condizione necessaria e sufficiente di integrabilità).</strong> Sia $f \\colon [a,b] \\to \\mathbb{R}$ limitata. Allora le seguenti affermazioni sono equivalenti:</p>
<ol>
  <li>$f \\in \\mathcal{R}([a,b])$;</li>
  <li>esiste una successione di suddivisioni $\\{D_n\\}$ di $[a,b]$ tale che
  <p>$$\\lim_{n \\to \\infty} \\big( S(D_n) - s(D_n) \\big) = 0;$$</p></li>
  <li>per ogni $\\varepsilon \\gt 0$ esiste una suddivisione $D_\\varepsilon$ di $[a,b]$ tale che
  <p>$$S(D_\\varepsilon) - s(D_\\varepsilon) \\lt \\varepsilon.$$</p></li>
</ol>
<p><strong>Dimostrazione.</strong> Omessa dal professore. L'idea fondamentale si basa sul fatto che la condizione $\\sup_D s(D) = \\inf_D S(D)$ equivale ad affermare che la distanza tra le somme superiori e le somme inferiori può essere resa arbitrariamente piccola, scegliendo partizioni opportune.</p>`,
        subsections: [
          {
            subtitle: "Come si usa il criterio",
            content: `<p>Il punto <strong>(2)</strong> è quello operativamente più comodo: per provare che $f$ è integrabile basta <strong>esibire una</strong> successione di suddivisioni (non necessariamente equispaziate) lungo la quale la differenza $S(D_n) - s(D_n)$ tende a zero.</p>
<p>Non occorre controllare tutte le partizioni, e non occorre che le oscillazioni $M_i - m_i$ siano piccole su ciascun sotto-intervallo: è sufficiente che la loro <strong>somma pesata dalle ampiezze</strong> sia piccola.</p>`
          }
        ],
        formulas: [
          { label: "Criterio (forma con successione)", latex: "\\lim_{n \\to \\infty} \\big( S(D_n) - s(D_n) \\big) = 0" },
          { label: "Criterio (forma epsilon)", latex: "\\forall \\varepsilon \\gt 0 \\; \\exists D_\\varepsilon : \\; S(D_\\varepsilon) - s(D_\\varepsilon) \\lt \\varepsilon" }
        ]
      },

      {
        id: "s38-integrazione-costante",
        type: "integrazione_box",
        title: "Integrazione — non detto dal docente",
        icon: "➕",
        content: `<p><strong>Un primo integrale calcolato con la definizione.</strong> Il criterio appena enunciato si applica di solito a casi non banali; per fissare il meccanismo conviene però vederlo all'opera su un <em>esempio illustrativo</em> elementare, in cui tutti i conti sono espliciti.</p>
<p>Sia $k \\in \\mathbb{R}$ una costante e sia $f(x) = k$ per ogni $x \\in [a,b]$, con $a \\lt b$. Presa una qualunque suddivisione $D = \\{x_0, \\dots, x_n\\}$ di $[a,b]$, su ogni sotto-intervallo la funzione è costante, quindi</p>
<p>$$m_i = \\inf_{x \\in [x_{i-1},x_i]} f(x) = k, \\qquad M_i = \\sup_{x \\in [x_{i-1},x_i]} f(x) = k.$$</p>
<p>Di conseguenza</p>
<p>$$s(D) = \\sum_{i=1}^n k \\,(x_i - x_{i-1}) = k \\sum_{i=1}^n (x_i - x_{i-1}) = k\\,(b-a),$$</p>
<p>e in modo identico $S(D) = k\\,(b-a)$. Dunque, per ogni partizione,</p>
<p>$$S(D) - s(D) = 0 \\lt \\varepsilon \\qquad \\text{per ogni } \\varepsilon \\gt 0,$$</p>
<p>e il criterio di integrabilità è soddisfatto (in forma (2) basta prendere una qualunque successione $D_n$). Pertanto $f \\in \\mathcal{R}([a,b])$ e</p>
<p>$$\\int_a^b k \\, dx = k\\,(b-a).$$</p>
<p>Con $k = 3$, $a = 1$, $b = 5$ si ottiene $\\int_1^5 3\\,dx = 3 \\cdot 4 = 12$, che è esattamente l'area del rettangolo di base $4$ e altezza $3$. Con $k = -2$ sullo stesso intervallo si ottiene invece $\\int_1^5 (-2)\\,dx = -8$: il risultato è negativo, coerentemente con il fatto che l'integrale è un'<em>area con segno</em>.</p>
<p>Questo esempio illustra bene anche la convenzione sull'inversione degli estremi introdotta più avanti: $\\int_5^1 3 \\, dx = -\\int_1^5 3\\,dx = -12$, e la coincidenza degli estremi: $\\int_1^1 3\\,dx = 3\\cdot(1-1) = 0$.</p>`
      },

      {
        id: "s38-significato-geometrico",
        type: "section",
        title: "Significato geometrico dell'integrale",
        icon: "🖼️",
        content: `<p>Chiediamoci ora qual è l'interpretazione geometrica dell'integrale di Riemann di una funzione limitata $f \\in \\mathcal{R}([a,b])$.</p>`,
        subsections: [
          {
            subtitle: "Caso $f(x) \\ge 0$",
            content: `<p>Tutti i valori della funzione sono non negativi, dunque le altezze dei rettangoli $m_i$ e $M_i$ sono non negative. In questo caso l'integrale coincide <strong>esattamente</strong> con l'area della regione di piano compresa tra il grafico di $f$, l'asse delle ascisse e le rette verticali $x = a$ e $x = b$:</p>
<p>$$\\int_a^b f(x) \\, dx = \\text{Area}.$$</p>`
          },
          {
            subtitle: "Caso $f(x) \\le 0$",
            content: `<p>Poiché i valori assunti dalla funzione sono non positivi, le altezze calcolate con l'estremo inferiore e l'estremo superiore risultano non positive. Poiché l'area geometrica è per definizione una quantità non negativa, l'integrale restituisce l'<strong>opposto</strong> dell'area compresa tra il grafico e l'asse $x$:</p>
<p>$$\\int_a^b f(x) \\, dx = - \\text{Area}.$$</p>`
          },
          {
            subtitle: "Caso di segno qualsiasi: parte positiva e parte negativa",
            content: `<p>Come già introdotto nello studio delle funzioni, possiamo sempre scomporre $f$ nella sua parte positiva e nella sua parte negativa:</p>
<p>$$f^+(x) = \\max\\{f(x), 0\\}, \\qquad f^-(x) = \\max\\{-f(x), 0\\},$$</p>
<p>dove sia $f^+$ sia $f^-$ sono funzioni non negative e vale $f(x) = f^+(x) - f^-(x)$. Di conseguenza</p>
<p>$$\\int_a^b f(x) \\, dx = \\int_a^b f^+(x) \\, dx - \\int_a^b f^-(x) \\, dx = \\text{Area sopra l'asse } x - \\text{Area sotto l'asse } x.$$</p>`
          }
        ],
        extra_content: `<p>L'integrale di Riemann rappresenta pertanto un'<strong>area con segno</strong>: le porzioni di piano in cui il grafico di $f$ si trova al di sopra dell'asse $x$ contribuiscono con segno positivo, mentre le porzioni in cui il grafico si trova al di sotto dell'asse $x$ contribuiscono con segno negativo.</p>
<figure class="figura" data-id="analisi1_lez38b_g1"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez38b_g1-figure_1">
  <g id="analisi1_lez38b_g1-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez38b_g1-axes_1">
   <g id="analisi1_lez38b_g1-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez38b_g1-FillBetweenPolyCollection_1">
    <defs>
     <path id="analisi1_lez38b_g1-m27e6e99591" d="M 44.8 -206 
L 44.8 -206 
L 46.231156 -207.789107 
L 47.662312 -209.577769 
L 49.093467 -211.365539 
L 50.524623 -213.151972 
L 51.955779 -214.936622 
L 53.386935 -216.719045 
L 54.81809 -218.498797 
L 56.249246 -220.275433 
L 57.680402 -222.048512 
L 59.111558 -223.817592 
L 60.542714 -225.58223 
L 61.973869 -227.341989 
L 63.405025 -229.096429 
L 64.836181 -230.845112 
L 66.267337 -232.587604 
L 67.698492 -234.323469 
L 69.129648 -236.052276 
L 70.560804 -237.773593 
L 71.99196 -239.486991 
L 73.423116 -241.192044 
L 74.854271 -242.888326 
L 76.285427 -244.575414 
L 77.716583 -246.252889 
L 79.147739 -247.920332 
L 80.578894 -249.577328 
L 82.01005 -251.223463 
L 83.441206 -252.858328 
L 84.872362 -254.481514 
L 86.303518 -256.092618 
L 87.734673 -257.691238 
L 89.165829 -259.276975 
L 90.596985 -260.849435 
L 92.028141 -262.408225 
L 93.459296 -263.952956 
L 94.890452 -265.483245 
L 96.321608 -266.998709 
L 97.752764 -268.498971 
L 99.18392 -269.983657 
L 100.615075 -271.452397 
L 102.046231 -272.904825 
L 103.477387 -274.340579 
L 104.908543 -275.759301 
L 106.339698 -277.160637 
L 107.770854 -278.544239 
L 109.20201 -279.909761 
L 110.633166 -281.256863 
L 112.064322 -282.58521 
L 113.495477 -283.894469 
L 114.926633 -285.184317 
L 116.357789 -286.454429 
L 117.788945 -287.704491 
L 119.220101 -288.93419 
L 120.651256 -290.143221 
L 122.082412 -291.331281 
L 123.513568 -292.498074 
L 124.944724 -293.643311 
L 126.375879 -294.766705 
L 127.807035 -295.867976 
L 129.238191 -296.946851 
L 130.669347 -298.00306 
L 132.100503 -299.036339 
L 133.531658 -300.046432 
L 134.962814 -301.033087 
L 136.39397 -301.996057 
L 137.825126 -302.935103 
L 139.256281 -303.849991 
L 140.687437 -304.740493 
L 142.118593 -305.606386 
L 143.549749 -306.447456 
L 144.980905 -307.263492 
L 146.41206 -308.05429 
L 147.843216 -308.819655 
L 149.274372 -309.559395 
L 150.705528 -310.273326 
L 152.136683 -310.96127 
L 153.567839 -311.623055 
L 154.998995 -312.258516 
L 156.430151 -312.867496 
L 157.861307 -313.449842 
L 159.292462 -314.00541 
L 160.723618 -314.53406 
L 162.154774 -315.035661 
L 163.58593 -315.510088 
L 165.017085 -315.957223 
L 166.448241 -316.376955 
L 167.879397 -316.769178 
L 169.310553 -317.133795 
L 170.741709 -317.470716 
L 172.172864 -317.779855 
L 173.60402 -318.061137 
L 175.035176 -318.31449 
L 176.466332 -318.539853 
L 177.897487 -318.737168 
L 179.328643 -318.906387 
L 180.759799 -319.047467 
L 182.190955 -319.160373 
L 183.622111 -319.245077 
L 185.053266 -319.301558 
L 186.484422 -319.329803 
L 187.915578 -319.329803 
L 189.346734 -319.301558 
L 190.777889 -319.245077 
L 192.209045 -319.160373 
L 193.640201 -319.047467 
L 195.071357 -318.906387 
L 196.502513 -318.737168 
L 197.933668 -318.539853 
L 199.364824 -318.31449 
L 200.79598 -318.061137 
L 202.227136 -317.779855 
L 203.658291 -317.470716 
L 205.089447 -317.133795 
L 206.520603 -316.769178 
L 207.951759 -316.376955 
L 209.382915 -315.957223 
L 210.81407 -315.510088 
L 212.245226 -315.035661 
L 213.676382 -314.53406 
L 215.107538 -314.00541 
L 216.538693 -313.449842 
L 217.969849 -312.867496 
L 219.401005 -312.258516 
L 220.832161 -311.623055 
L 222.263317 -310.96127 
L 223.694472 -310.273326 
L 225.125628 -309.559395 
L 226.556784 -308.819655 
L 227.98794 -308.05429 
L 229.419095 -307.263492 
L 230.850251 -306.447456 
L 232.281407 -305.606386 
L 233.712563 -304.740493 
L 235.143719 -303.849991 
L 236.574874 -302.935103 
L 238.00603 -301.996057 
L 239.437186 -301.033087 
L 240.868342 -300.046432 
L 242.299497 -299.036339 
L 243.730653 -298.00306 
L 245.161809 -296.946851 
L 246.592965 -295.867976 
L 248.024121 -294.766705 
L 249.455276 -293.643311 
L 250.886432 -292.498074 
L 252.317588 -291.331281 
L 253.748744 -290.143221 
L 255.179899 -288.93419 
L 256.611055 -287.704491 
L 258.042211 -286.454429 
L 259.473367 -285.184317 
L 260.904523 -283.894469 
L 262.335678 -282.58521 
L 263.766834 -281.256863 
L 265.19799 -279.909761 
L 266.629146 -278.544239 
L 268.060302 -277.160637 
L 269.491457 -275.759301 
L 270.922613 -274.340579 
L 272.353769 -272.904825 
L 273.784925 -271.452397 
L 275.21608 -269.983657 
L 276.647236 -268.498971 
L 278.078392 -266.998709 
L 279.509548 -265.483245 
L 280.940704 -263.952956 
L 282.371859 -262.408225 
L 283.803015 -260.849435 
L 285.234171 -259.276975 
L 286.665327 -257.691238 
L 288.096482 -256.092618 
L 289.527638 -254.481514 
L 290.958794 -252.858328 
L 292.38995 -251.223463 
L 293.821106 -249.577328 
L 295.252261 -247.920332 
L 296.683417 -246.252889 
L 298.114573 -244.575414 
L 299.545729 -242.888326 
L 300.976884 -241.192044 
L 302.40804 -239.486991 
L 303.839196 -237.773593 
L 305.270352 -236.052276 
L 306.701508 -234.323469 
L 308.132663 -232.587604 
L 309.563819 -230.845112 
L 310.994975 -229.096429 
L 312.426131 -227.341989 
L 313.857286 -225.58223 
L 315.288442 -223.817592 
L 316.719598 -222.048512 
L 318.150754 -220.275433 
L 319.58191 -218.498797 
L 321.013065 -216.719045 
L 322.444221 -214.936622 
L 323.875377 -213.151972 
L 325.306533 -211.365539 
L 326.737688 -209.577769 
L 328.168844 -207.789107 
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
    <g clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)">
     <use xlink:href="#analisi1_lez38b_g1-m27e6e99591" x="0" y="400" style="fill: #7c4dff; fill-opacity: 0.15"/>
    </g>
   </g>
   <g id="analisi1_lez38b_g1-FillBetweenPolyCollection_2">
    <defs>
     <path id="analisi1_lez38b_g1-m202a0a2a19" d="M 329.6 -206 
L 329.6 -206 
L 331.031156 -204.210893 
L 332.462312 -202.422231 
L 333.893467 -200.634461 
L 335.324623 -198.848028 
L 336.755779 -197.063378 
L 338.186935 -195.280955 
L 339.61809 -193.501203 
L 341.049246 -191.724567 
L 342.480402 -189.951488 
L 343.911558 -188.182408 
L 345.342714 -186.41777 
L 346.773869 -184.658011 
L 348.205025 -182.903571 
L 349.636181 -181.154888 
L 351.067337 -179.412396 
L 352.498492 -177.676531 
L 353.929648 -175.947724 
L 355.360804 -174.226407 
L 356.79196 -172.513009 
L 358.223116 -170.807956 
L 359.654271 -169.111674 
L 361.085427 -167.424586 
L 362.516583 -165.747111 
L 363.947739 -164.079668 
L 365.378894 -162.422672 
L 366.81005 -160.776537 
L 368.241206 -159.141672 
L 369.672362 -157.518486 
L 371.103518 -155.907382 
L 372.534673 -154.308762 
L 373.965829 -152.723025 
L 375.396985 -151.150565 
L 376.828141 -149.591775 
L 378.259296 -148.047044 
L 379.690452 -146.516755 
L 381.121608 -145.001291 
L 382.552764 -143.501029 
L 383.98392 -142.016343 
L 385.415075 -140.547603 
L 386.846231 -139.095175 
L 388.277387 -137.659421 
L 389.708543 -136.240699 
L 391.139698 -134.839363 
L 392.570854 -133.455761 
L 394.00201 -132.090239 
L 395.433166 -130.743137 
L 396.864322 -129.41479 
L 398.295477 -128.105531 
L 399.726633 -126.815683 
L 401.157789 -125.545571 
L 402.588945 -124.295509 
L 404.020101 -123.06581 
L 405.451256 -121.856779 
L 406.882412 -120.668719 
L 408.313568 -119.501926 
L 409.744724 -118.356689 
L 411.175879 -117.233295 
L 412.607035 -116.132024 
L 414.038191 -115.053149 
L 415.469347 -113.99694 
L 416.900503 -112.963661 
L 418.331658 -111.953568 
L 419.762814 -110.966913 
L 421.19397 -110.003943 
L 422.625126 -109.064897 
L 424.056281 -108.150009 
L 425.487437 -107.259507 
L 426.918593 -106.393614 
L 428.349749 -105.552544 
L 429.780905 -104.736508 
L 431.21206 -103.94571 
L 432.643216 -103.180345 
L 434.074372 -102.440605 
L 435.505528 -101.726674 
L 436.936683 -101.03873 
L 438.367839 -100.376945 
L 439.798995 -99.741484 
L 441.230151 -99.132504 
L 442.661307 -98.550158 
L 444.092462 -97.99459 
L 445.523618 -97.46594 
L 446.954774 -96.964339 
L 448.38593 -96.489912 
L 449.817085 -96.042777 
L 451.248241 -95.623045 
L 452.679397 -95.230822 
L 454.110553 -94.866205 
L 455.541709 -94.529284 
L 456.972864 -94.220145 
L 458.40402 -93.938863 
L 459.835176 -93.68551 
L 461.266332 -93.460147 
L 462.697487 -93.262832 
L 464.128643 -93.093613 
L 465.559799 -92.952533 
L 466.990955 -92.839627 
L 468.422111 -92.754923 
L 469.853266 -92.698442 
L 471.284422 -92.670197 
L 472.715578 -92.670197 
L 474.146734 -92.698442 
L 475.577889 -92.754923 
L 477.009045 -92.839627 
L 478.440201 -92.952533 
L 479.871357 -93.093613 
L 481.302513 -93.262832 
L 482.733668 -93.460147 
L 484.164824 -93.68551 
L 485.59598 -93.938863 
L 487.027136 -94.220145 
L 488.458291 -94.529284 
L 489.889447 -94.866205 
L 491.320603 -95.230822 
L 492.751759 -95.623045 
L 494.182915 -96.042777 
L 495.61407 -96.489912 
L 497.045226 -96.964339 
L 498.476382 -97.46594 
L 499.907538 -97.99459 
L 501.338693 -98.550158 
L 502.769849 -99.132504 
L 504.201005 -99.741484 
L 505.632161 -100.376945 
L 507.063317 -101.03873 
L 508.494472 -101.726674 
L 509.925628 -102.440605 
L 511.356784 -103.180345 
L 512.78794 -103.94571 
L 514.219095 -104.736508 
L 515.650251 -105.552544 
L 517.081407 -106.393614 
L 518.512563 -107.259507 
L 519.943719 -108.150009 
L 521.374874 -109.064897 
L 522.80603 -110.003943 
L 524.237186 -110.966913 
L 525.668342 -111.953568 
L 527.099497 -112.963661 
L 528.530653 -113.99694 
L 529.961809 -115.053149 
L 531.392965 -116.132024 
L 532.824121 -117.233295 
L 534.255276 -118.356689 
L 535.686432 -119.501926 
L 537.117588 -120.668719 
L 538.548744 -121.856779 
L 539.979899 -123.06581 
L 541.411055 -124.295509 
L 542.842211 -125.545571 
L 544.273367 -126.815683 
L 545.704523 -128.105531 
L 547.135678 -129.41479 
L 548.566834 -130.743137 
L 549.99799 -132.090239 
L 551.429146 -133.455761 
L 552.860302 -134.839363 
L 554.291457 -136.240699 
L 555.722613 -137.659421 
L 557.153769 -139.095175 
L 558.584925 -140.547603 
L 560.01608 -142.016343 
L 561.447236 -143.501029 
L 562.878392 -145.001291 
L 564.309548 -146.516755 
L 565.740704 -148.047044 
L 567.171859 -149.591775 
L 568.603015 -151.150565 
L 570.034171 -152.723025 
L 571.465327 -154.308762 
L 572.896482 -155.907382 
L 574.327638 -157.518486 
L 575.758794 -159.141672 
L 577.18995 -160.776537 
L 578.621106 -162.422672 
L 580.052261 -164.079668 
L 581.483417 -165.747111 
L 582.914573 -167.424586 
L 584.345729 -169.111674 
L 585.776884 -170.807956 
L 587.20804 -172.513009 
L 588.639196 -174.226407 
L 590.070352 -175.947724 
L 591.501508 -177.676531 
L 592.932663 -179.412396 
L 594.363819 -181.154888 
L 595.794975 -182.903571 
L 597.226131 -184.658011 
L 598.657286 -186.41777 
L 600.088442 -188.182408 
L 601.519598 -189.951488 
L 602.950754 -191.724567 
L 604.38191 -193.501203 
L 605.813065 -195.280955 
L 607.244221 -197.063378 
L 608.675377 -198.848028 
L 610.106533 -200.634461 
L 611.537688 -202.422231 
L 612.968844 -204.210893 
L 614.4 -206 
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
    <g clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)">
     <use xlink:href="#analisi1_lez38b_g1-m202a0a2a19" x="0" y="400" style="fill: #7c4dff; fill-opacity: 0.15"/>
    </g>
   </g>
   <g id="analisi1_lez38b_g1-matplotlib.axis_1">
    <g id="analisi1_lez38b_g1-xtick_1">
     <g id="analisi1_lez38b_g1-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38b_g1-line2d_2">
      <defs>
       <path id="analisi1_lez38b_g1-mf8c2ad20d2" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez38b_g1-mf8c2ad20d2" x="44.8" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38b_g1-text_1">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(41.300625 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38b_g1-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38b_g1-xtick_2">
     <g id="analisi1_lez38b_g1-line2d_3">
      <path d="M 135.454656 364 
L 135.454656 24 
" clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38b_g1-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez38b_g1-mf8c2ad20d2" x="135.454656" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38b_g1-text_2">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(131.955281 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38b_g1-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38b_g1-xtick_3">
     <g id="analisi1_lez38b_g1-line2d_5">
      <path d="M 226.109311 364 
L 226.109311 24 
" clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38b_g1-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez38b_g1-mf8c2ad20d2" x="226.109311" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38b_g1-text_3">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(222.609936 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38b_g1-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38b_g1-xtick_4">
     <g id="analisi1_lez38b_g1-line2d_7">
      <path d="M 316.763967 364 
L 316.763967 24 
" clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38b_g1-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez38b_g1-mf8c2ad20d2" x="316.763967" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38b_g1-text_4">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(313.264592 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38b_g1-DejaVuSans-16" d="M 2597 2516 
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
       <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38b_g1-xtick_5">
     <g id="analisi1_lez38b_g1-line2d_9">
      <path d="M 407.418622 364 
L 407.418622 24 
" clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38b_g1-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez38b_g1-mf8c2ad20d2" x="407.418622" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38b_g1-text_5">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(403.919247 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38b_g1-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38b_g1-xtick_6">
     <g id="analisi1_lez38b_g1-line2d_11">
      <path d="M 498.073278 364 
L 498.073278 24 
" clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38b_g1-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez38b_g1-mf8c2ad20d2" x="498.073278" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38b_g1-text_6">
      <!-- 5 -->
      <g style="fill: currentColor" transform="translate(494.573903 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38b_g1-DejaVuSans-18" d="M 691 4666 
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
       <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-18"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38b_g1-xtick_7">
     <g id="analisi1_lez38b_g1-line2d_13">
      <path d="M 588.727934 364 
L 588.727934 24 
" clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38b_g1-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez38b_g1-mf8c2ad20d2" x="588.727934" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38b_g1-text_7">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(585.228559 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38b_g1-DejaVuSans-19" d="M 2113 2584 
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
       <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-19"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez38b_g1-matplotlib.axis_2">
    <g id="analisi1_lez38b_g1-ytick_1">
     <g id="analisi1_lez38b_g1-line2d_15">
      <path d="M 44.8 307.333333 
L 614.4 307.333333 
" clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38b_g1-line2d_16">
      <defs>
       <path id="analisi1_lez38b_g1-m15526aaddd" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez38b_g1-m15526aaddd" x="44.8" y="307.333333" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38b_g1-text_8">
      <!-- -1 -->
      <g style="fill: currentColor" transform="translate(27.332656 311.512044) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez38b_g1-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-14" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38b_g1-ytick_2">
     <g id="analisi1_lez38b_g1-line2d_17">
      <path d="M 44.8 194 
L 614.4 194 
" clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38b_g1-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez38b_g1-m15526aaddd" x="44.8" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38b_g1-text_9">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(31.30125 198.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez38b_g1-ytick_3">
     <g id="analisi1_lez38b_g1-line2d_19">
      <path d="M 44.8 80.666667 
L 614.4 80.666667 
" clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez38b_g1-line2d_20">
      <g>
       <use xlink:href="#analisi1_lez38b_g1-m15526aaddd" x="44.8" y="80.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez38b_g1-text_10">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(31.30125 84.845378) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez38b_g1-line2d_21">
    <defs>
     <path id="analisi1_lez38b_g1-mf6c241a800" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez38b_g1-mf6c241a800" x="614.4" y="194" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez38b_g1-line2d_22">
    <defs>
     <path id="analisi1_lez38b_g1-mc022449952" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez38b_g1-mc022449952" x="44.8" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez38b_g1-line2d_23">
    <path d="M 44.8 194 
L 63.802502 170.417311 
L 73.778816 158.385526 
L 82.329942 148.41012 
L 89.930942 139.880692 
L 97.056881 132.228591 
L 103.707756 125.429894 
L 109.88357 119.446391 
L 115.58432 114.229534 
L 121.285071 109.32802 
L 126.510759 105.128557 
L 131.736447 101.224316 
L 136.487073 97.942124 
L 141.237698 94.923659 
L 145.988324 92.177208 
L 150.263887 89.944222 
L 154.53945 87.942652 
L 158.815013 86.176949 
L 163.090575 84.651039 
L 167.366138 83.368316 
L 171.641701 82.331633 
L 175.917264 81.543295 
L 180.192827 81.005056 
L 183.993328 80.737561 
L 187.793828 80.669098 
L 191.594329 80.799788 
L 195.394829 81.129401 
L 199.670392 81.737256 
L 203.945955 82.594778 
L 208.221518 83.70006 
L 212.497081 85.050644 
L 216.772644 86.643526 
L 221.048207 88.475165 
L 225.32377 90.541486 
L 229.599333 92.837894 
L 234.349958 95.653085 
L 239.100584 98.738287 
L 243.851209 102.085031 
L 249.076897 106.057543 
L 254.302585 110.32219 
L 259.528274 114.864807 
L 265.229024 120.119656 
L 270.929775 125.666564 
L 277.105588 131.979835 
L 283.756464 139.099645 
L 290.882402 147.054731 
L 298.958465 156.418255 
L 307.984654 167.232559 
L 319.386155 181.258 
L 355.015847 225.359405 
L 364.042035 236.029835 
L 372.118098 245.22723 
L 379.244037 253.00748 
L 385.894912 259.941202 
L 392.070726 266.062766 
L 397.771476 271.417335 
L 403.472227 276.465863 
L 408.697915 280.807765 
L 413.923603 284.8613 
L 418.674229 288.284747 
L 423.424854 291.449335 
L 428.17548 294.346375 
L 432.926105 296.967913 
L 437.201668 299.08578 
L 441.477231 300.969941 
L 445.752794 302.616205 
L 450.028357 304.020912 
L 454.30392 305.180938 
L 458.579483 306.093702 
L 462.855046 306.757175 
L 467.130609 307.169881 
L 470.931109 307.325455 
L 474.73161 307.281887 
L 478.53211 307.039253 
L 482.807673 306.528886 
L 487.083236 305.768261 
L 491.358799 304.759068 
L 495.634362 303.503552 
L 499.909925 302.004505 
L 504.185488 300.265261 
L 508.461051 298.289688 
L 512.736614 296.08218 
L 517.487239 293.363358 
L 522.237865 290.371733 
L 526.98849 287.115519 
L 531.739116 283.603657 
L 536.964804 279.456861 
L 542.190492 275.026187 
L 547.891243 269.88628 
L 553.591993 264.446384 
L 559.767807 258.239605 
L 566.418682 251.22295 
L 573.544621 243.364508 
L 581.145621 234.647376 
L 589.696747 224.502367 
L 600.148123 211.743904 
L 614.4 194 
L 614.4 194 
" clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez38b_g1-line2d_24">
    <path d="M 44.8 194 
L 63.802502 170.417311 
L 73.778816 158.385526 
L 82.329942 148.41012 
L 89.930942 139.880692 
L 97.056881 132.228591 
L 103.707756 125.429894 
L 109.88357 119.446391 
L 115.58432 114.229534 
L 121.285071 109.32802 
L 126.510759 105.128557 
L 131.736447 101.224316 
L 136.487073 97.942124 
L 141.237698 94.923659 
L 145.988324 92.177208 
L 150.263887 89.944222 
L 154.53945 87.942652 
L 158.815013 86.176949 
L 163.090575 84.651039 
L 167.366138 83.368316 
L 171.641701 82.331633 
L 175.917264 81.543295 
L 180.192827 81.005056 
L 183.993328 80.737561 
L 187.793828 80.669098 
L 191.594329 80.799788 
L 195.394829 81.129401 
L 199.670392 81.737256 
L 203.945955 82.594778 
L 208.221518 83.70006 
L 212.497081 85.050644 
L 216.772644 86.643526 
L 221.048207 88.475165 
L 225.32377 90.541486 
L 229.599333 92.837894 
L 234.349958 95.653085 
L 239.100584 98.738287 
L 243.851209 102.085031 
L 249.076897 106.057543 
L 254.302585 110.32219 
L 259.528274 114.864807 
L 265.229024 120.119656 
L 270.929775 125.666564 
L 277.105588 131.979835 
L 283.756464 139.099645 
L 290.882402 147.054731 
L 298.958465 156.418255 
L 307.984654 167.232559 
L 319.386155 181.258 
L 329.362469 193.703047 
L 329.362469 193.703047 
" clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)" style="fill: none; stroke: #7c4dff; stroke-opacity: 0.9; stroke-width: 3.6; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez38b_g1-line2d_25">
    <path d="M 329.837531 194.296953 
L 348.364971 217.292155 
L 358.341284 229.332442 
L 366.89241 239.317856 
L 374.493411 247.858214 
L 381.619349 255.522228 
L 388.270225 262.333436 
L 394.446038 268.329697 
L 400.146789 273.559254 
L 405.84754 278.474303 
L 411.073228 282.686861 
L 416.298916 286.60481 
L 421.049541 289.899958 
L 425.800167 292.931813 
L 430.550792 295.69205 
L 434.826355 297.937751 
L 439.101918 299.952299 
L 443.377481 301.731214 
L 447.653044 303.27054 
L 451.928607 304.566853 
L 456.20417 305.61727 
L 460.479733 306.419456 
L 464.755296 306.971626 
L 468.555796 307.251548 
L 472.356297 307.332458 
L 476.156797 307.214212 
L 479.957298 306.897019 
L 484.232861 306.303079 
L 488.508424 305.459383 
L 492.783987 304.367805 
L 497.05955 303.030775 
L 501.335113 301.451266 
L 505.610676 299.63279 
L 509.886239 297.579391 
L 514.161802 295.295636 
L 518.912427 292.494155 
L 523.663053 289.422258 
L 528.413678 286.088378 
L 533.639366 282.129467 
L 538.865054 277.877798 
L 544.090742 273.347496 
L 549.791493 268.105275 
L 555.492244 262.570106 
L 561.668057 256.268495 
L 568.318932 249.159952 
L 575.444871 241.215387 
L 583.520934 231.861767 
L 592.547123 221.055901 
L 603.948624 207.037026 
L 614.4 194 
L 614.4 194 
" clip-path="url(#analisi1_lez38b_g1-ped2e93ee53)" style="fill: none; stroke: #7c4dff; stroke-opacity: 0.9; stroke-width: 3.6; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez38b_g1-patch_3">
    <path d="M 44.8 364 
L 44.8 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez38b_g1-patch_4">
    <path d="M 44.8 194 
L 614.4 194 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez38b_g1-text_11">
    <!-- Area &gt; 0 -->
    <g style="fill: currentColor" transform="translate(162.938984 70.666667) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez38b_g1-DejaVuSans-24" d="M 2188 4044 
L 1331 1722 
L 3047 1722 
L 2188 4044 
z
M 1831 4666 
L 2547 4666 
L 4325 0 
L 3669 0 
L 3244 1197 
L 1141 1197 
L 716 0 
L 50 0 
L 1831 4666 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez38b_g1-DejaVuSans-55" d="M 2631 2963 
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
      <path id="analisi1_lez38b_g1-DejaVuSans-48" d="M 3597 1894 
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
      <path id="analisi1_lez38b_g1-DejaVuSans-44" d="M 2194 1759 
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
      <path id="analisi1_lez38b_g1-DejaVuSans-3" transform="scale(0.015625)"/>
      <path id="analisi1_lez38b_g1-DejaVuSans-21" d="M 678 3150 
L 678 3719 
L 4684 2266 
L 4684 1747 
L 678 294 
L 678 863 
L 3897 2003 
L 678 3150 
z
" transform="scale(0.015625)"/>
     </defs>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-24"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-55" transform="translate(68.40625 0)"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-48" transform="translate(107.3125 0)"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-44" transform="translate(168.84375 0)"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-3" transform="translate(230.125 0)"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-21" transform="translate(261.90625 0)"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-3" transform="translate(345.703125 0)"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-13" transform="translate(377.484375 0)"/>
    </g>
   </g>
   <g id="analisi1_lez38b_g1-text_12">
    <!-- Area &lt; 0 -->
    <g style="fill: currentColor" transform="translate(447.738984 297.333333) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez38b_g1-DejaVuSans-1f" d="M 4684 3150 
L 1459 2003 
L 4684 863 
L 4684 294 
L 678 1747 
L 678 2266 
L 4684 3719 
L 4684 3150 
z
" transform="scale(0.015625)"/>
     </defs>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-24"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-55" transform="translate(68.40625 0)"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-48" transform="translate(107.3125 0)"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-44" transform="translate(168.84375 0)"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-3" transform="translate(230.125 0)"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-1f" transform="translate(261.90625 0)"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-3" transform="translate(345.703125 0)"/>
     <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-13" transform="translate(377.484375 0)"/>
    </g>
   </g>
   <g id="analisi1_lez38b_g1-legend_1">
    <g id="analisi1_lez38b_g1-line2d_26">
     <path d="M 554.733594 38.408281 
L 565.733594 38.408281 
L 576.733594 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez38b_g1-text_13">
     <!-- f(x) -->
     <g style="fill: currentColor" transform="translate(585.533594 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez38b_g1-DejaVuSans-49" d="M 2375 4863 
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
       <path id="analisi1_lez38b_g1-DejaVuSans-b" d="M 1984 4856 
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
       <path id="analisi1_lez38b_g1-DejaVuSans-5b" d="M 3513 3500 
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
       <path id="analisi1_lez38b_g1-DejaVuSans-c" d="M 513 4856 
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
      <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-49"/>
      <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-b" transform="translate(35.203125 0)"/>
      <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-5b" transform="translate(74.21875 0)"/>
      <use xlink:href="#analisi1_lez38b_g1-DejaVuSans-c" transform="translate(133.40625 0)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez38b_g1-ped2e93ee53">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>
<p>Nella figura, la regione compresa tra $0$ e $\\pi$ sta sopra l'asse delle ascisse e <strong>contribuisce positivamente</strong>, mentre quella compresa tra $\\pi$ e $2\\pi$ sta sotto l'asse e <strong>contribuisce negativamente</strong>: le due aree geometriche sono uguali, quindi l'integrale su $[0,2\\pi]$ è nullo pur essendo la regione complessiva di area geometrica non nulla. Questo mostra concretamente la differenza tra "area" e "area con segno".</p>`,
        formulas: [
          { label: "Decomposizione", latex: "f = f^+ - f^-, \\qquad |f| = f^+ + f^-" }
        ]
      },

      {
        id: "s38-proprieta",
        type: "section",
        title: "Proprietà fondamentali dell'integrale di Riemann",
        icon: "⚙️",
        content: `<p>Elenchiamo ora le proprietà algebriche e analitiche fondamentali dell'integrale. <strong>Proposizione.</strong> Siano $f, g \\in \\mathcal{R}([a,b])$, con $a \\lt b$. Allora valgono le seguenti proprietà.</p>`,
        subsections: [
          {
            subtitle: "1. Linearità",
            content: `<p>Per ogni $\\alpha, \\beta \\in \\mathbb{R}$, la funzione $\\alpha f + \\beta g$ è integrabile su $[a,b]$ e vale</p>
<p>$$\\int_a^b \\big( \\alpha f(x) + \\beta g(x) \\big) \\, dx = \\alpha \\int_a^b f(x) \\, dx + \\beta \\int_a^b g(x) \\, dx.$$</p>
<p>In particolare, l'integrale di una somma è la somma degli integrali e le costanti moltiplicative possono essere portate fuori dall'integrale.</p>`
          },
          {
            subtitle: "2. Monotonia",
            content: `<p>Se $f(x) \\le g(x)$ per ogni $x \\in [a,b]$, allora</p>
<p>$$\\int_a^b f(x) \\, dx \\le \\int_a^b g(x) \\, dx.$$</p>
<p>Geometricamente: se il grafico di $f$ non si trova mai al di sopra di quello di $g$, allora l'<em>area con segno</em> determinata da $f$ è minore o uguale di quella determinata da $g$. L'enunciato riguarda gli <strong>integrali</strong>, non le aree geometriche: per funzioni negative l'affermazione "l'area sottesa dalla prima è minore" sarebbe falsa. Ad esempio su $[0,1]$ si ha $-2 \\le -1$ e infatti $\\int_0^1 (-2)\\,dx = -2 \\le -1 = \\int_0^1 (-1)\\,dx$, mentre le corrispondenti aree geometriche valgono rispettivamente $2$ e $1$, cioè nell'ordine opposto.</p>`
          },
          {
            subtitle: "3. Disuguaglianza triangolare (modulo)",
            content: `<p>Se $f \\in \\mathcal{R}([a,b])$, allora anche $|f| \\in \\mathcal{R}([a,b])$ e si ha</p>
<p>$$\\left| \\int_a^b f(x) \\, dx \\right| \\le \\int_a^b |f(x)| \\, dx.$$</p>
<p>Geometricamente questa disuguaglianza è immediata: a primo membro consideriamo la differenza algebrica tra l'area della parte positiva e quella della parte negativa, presa in valore assoluto, ossia $|\\text{Area}^+ - \\text{Area}^-|$, mentre a secondo membro integriamo $|f| = f^+ + f^-$, sommando le due aree senza cancellazioni, cioè $\\text{Area}^+ + \\text{Area}^-$.</p>`
          },
          {
            subtitle: "4. Additività rispetto all'intervallo",
            content: `<p>Se $c \\in (a,b)$, allora $f$ è integrabile su $[a,b]$ se e solo se è integrabile sia su $[a,c]$ sia su $[c,b]$, e vale</p>
<p>$$\\int_a^b f(x) \\, dx = \\int_a^c f(x) \\, dx + \\int_c^b f(x) \\, dx.$$</p>
<p>Nel caso $f \\ge 0$, questo dice semplicemente che l'area compresa tra $a$ e $b$ si ottiene sommando l'area tra $a$ e $c$ con l'area tra $c$ e $b$; in generale l'uguaglianza va letta come somma di <strong>aree con segno</strong>.</p>`
          }
        ],
        formulas: [
          { label: "Linearità", latex: "\\int_a^b (\\alpha f + \\beta g)\\,dx = \\alpha \\int_a^b f\\,dx + \\beta \\int_a^b g\\,dx" },
          { label: "Disuguaglianza triangolare", latex: "\\left| \\int_a^b f(x)\\,dx \\right| \\le \\int_a^b |f(x)|\\,dx" },
          { label: "Additività", latex: "\\int_a^b f\\,dx = \\int_a^c f\\,dx + \\int_c^b f\\,dx" }
        ]
      },

      {
        id: "s38-convenzioni-estremi",
        type: "section",
        title: "Convenzioni sugli estremi di integrazione",
        icon: "🔄",
        content: `<p>Nelle definizioni precedenti abbiamo sempre tacitamente supposto che l'estremo inferiore di integrazione $a$ fosse strettamente minore dell'estremo superiore $b$. Cosa accade se si scambiano gli estremi o se gli estremi coincidono?</p>
<p>Se consideriamo una suddivisione dell'intervallo percorrendolo da $b$ ad $a$, l'ampiezza di ciascun sotto-intervallo acquista segno opposto:</p>
<p>$$\\Delta x_i = x_{i-1} - x_i = - (x_i - x_{i-1}) \\lt 0.$$</p>
<p>Si pongono quindi le seguenti definizioni <strong>per convenzione</strong>. Sia $f \\in \\mathcal{R}([a,b])$ con $a \\lt b$:</p>
<ol>
  <li>scambiando gli estremi di integrazione, l'integrale cambia segno:
  <p>$$\\int_b^a f(x) \\, dx := - \\int_a^b f(x) \\, dx;$$</p></li>
  <li>se gli estremi di integrazione coincidono, l'intervallo ha ampiezza nulla e l'integrale vale zero:
  <p>$$\\int_a^a f(x) \\, dx := 0.$$</p></li>
</ol>`,
        subsections: [
          {
            subtitle: "Additività generale rispetto agli estremi",
            content: `<p>Grazie a queste convenzioni, la proprietà di additività</p>
<p>$$\\int_a^b f(x) \\, dx = \\int_a^c f(x) \\, dx + \\int_c^b f(x) \\, dx$$</p>
<p>rimane valida per <strong>qualsiasi</strong> terna di punti $a, b, c$, indipendentemente dal loro ordine reciproco sulla retta reale, <strong>purché $f$ sia definita e integrabile sull'intervallo</strong> $\\big[\\min\\{a,b,c\\},\\ \\max\\{a,b,c\\}\\big]$.</p>
<p>Questa ipotesi non è automatica: la sola condizione $f \\in \\mathcal{R}([a,b])$ non basta quando $c$ è esterno a $[a,b]$, perché in tal caso gli integrali $\\int_a^c f$ e $\\int_c^b f$ coinvolgono punti su cui $f$ potrebbe non essere nemmeno definita. Ad esempio, per $f(x) = 1/x$ su $[1,2]$ la formula con $c = 0$ è priva di senso.</p>`
          }
        ]
      },

      {
        id: "s38-oral-verso-tfc",
        type: "oral_box",
        title: "Nota del Prof.: verso il calcolo effettivo degli integrali",
        icon: "🎓",
        content: `<p>Finora abbiamo introdotto una definizione formale di integrale e studiato le sue proprietà teoriche; l'unico calcolo esplicito che siamo in grado di fare agevolmente dalla definizione è quello dell'integrale di una funzione <strong>costante</strong>, mentre già per $f(x) = x^2$ i conti diventano laboriosi.</p>
<p>Calcolare un integrale direttamente tramite la definizione (facendo estremi superiori e inferiori di somme su tutte le partizioni, oppure limiti di somme con partizioni equispaziate) è in generale un'operazione estremamente complessa e scomoda.</p>
<p>I prossimi passi fondamentali del corso saranno due:</p>
<ol>
  <li>individuare quali <strong>classi ampie</strong> di funzioni siano effettivamente integrabili (le funzioni continue sono integrabili? Le funzioni monotone sono integrabili?);</li>
  <li>stabilire uno strumento potente e rapido per calcolare il valore numerico dell'integrale senza ricorrere alle somme di Riemann.</li>
</ol>
<p>Questo ponte straordinario tra il calcolo differenziale (le derivate) e il calcolo integrale sarà fornito dal <strong>Teorema Fondamentale del Calcolo Integrale</strong>, uno dei risultati cardine dell'intera Analisi Matematica (e argomento immancabile all'esame orale).</p>`
      },

      {
        id: "s38-esercizi-intro",
        type: "integrazione_box",
        title: "Esercizi proposti — non svolti dal docente",
        icon: "📚",
        content: `<p>Esercizi sui contenuti di questa lezione, generati dal verificatore e non svolti dal docente. Le soluzioni sono nel box sotto ogni traccia.</p>`
      },

      {
        id: "s38-es-teoria-1",
        type: "esercizio",
        title: "Teoria 1 — Perché sup e inf, e stime globali",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Sia $f \\colon [a,b] \\to \\mathbb{R}$ limitata. Spiega perché nella definizione delle somme di Riemann si usano $\\sup$ e $\\inf$ al posto di massimo e minimo, e dimostra che per ogni partizione $D$ di $[a,b]$ vale</p>
<p>$$m(b-a) \\le s(D) \\le S(D) \\le M(b-a),$$</p>
<p>dove $m \\le f(x) \\le M$ su $[a,b]$.</p>`,
        solution: `<p>Se $f$ non è continua su $[a,b]$ non è garantita l'esistenza di massimo e minimo su un generico intervallino $[x_{i-1},x_i]$ (il teorema di Weierstrass richiede la continuità); tuttavia $f$ è limitata, quindi l'insieme $f([x_{i-1},x_i])$ è non vuoto e limitato e, per la <strong>proprietà di completezza</strong> di $\\mathbb{R}$, ammette sempre estremo superiore ed estremo inferiore finiti. Si pone allora $M_i = \\sup_{[x_{i-1},x_i]} f$ e $m_i = \\inf_{[x_{i-1},x_i]} f$, che sono numeri reali ben definiti.</p>
<p>Sia ora $D = \\{x_0,\\dots,x_n\\}$ una partizione di $[a,b]$. Per ogni $i$ si ha $m \\le m_i \\le M_i \\le M$: infatti $m$ è un minorante di $f$ su tutto $[a,b]$, quindi lo è anche su $[x_{i-1},x_i]$, e $m_i$ è il più grande dei minoranti, da cui $m \\le m_i$; analogamente $M_i \\le M$; infine $m_i \\le f(x) \\le M_i$ per ogni $x \\in [x_{i-1},x_i]$ (intervallo non vuoto) dà $m_i \\le M_i$.</p>
<p>Moltiplicando per le ampiezze $x_i - x_{i-1} \\gt 0$ e sommando su $i = 1,\\dots,n$:</p>
<p>$$\\sum_{i=1}^n m\\,(x_i-x_{i-1}) \\le \\sum_{i=1}^n m_i\\,(x_i-x_{i-1}) \\le \\sum_{i=1}^n M_i\\,(x_i-x_{i-1}) \\le \\sum_{i=1}^n M\\,(x_i-x_{i-1}).$$</p>
<p>Poiché la somma telescopica delle ampiezze vale $\\sum_{i=1}^n (x_i-x_{i-1}) = x_n - x_0 = b-a$, si ottiene</p>
<p>$$m(b-a) \\le s(D) \\le S(D) \\le M(b-a).$$</p>`
      },

      {
        id: "s38-es-teoria-2",
        type: "esercizio",
        title: "Teoria 2 — Definizione di integrabilità e disuguaglianza sup/inf",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Enuncia la definizione di funzione integrabile secondo Riemann su $[a,b]$ e dimostra che per ogni funzione limitata $f$ vale sempre</p>
<p>$$\\sup_{D} s(D) \\le \\inf_{D} S(D).$$</p>`,
        solution: `<p>Sia $f$ limitata su $[a,b]$. Posti $s(D) = \\sum_{i=1}^n m_i (x_i-x_{i-1})$ e $S(D) = \\sum_{i=1}^n M_i (x_i-x_{i-1})$, con $m_i = \\inf_{[x_{i-1},x_i]} f$ e $M_i = \\sup_{[x_{i-1},x_i]} f$, si dice che $f$ è <strong>integrabile secondo Riemann</strong> su $[a,b]$ se $\\sup_{D} s(D) = \\inf_{D} S(D)$, e il valore comune si indica con $\\int_a^b f(x)\\,dx$.</p>
<p>Per la disuguaglianza generale: date due suddivisioni qualunque $D_1, D_2$, si considera il raffinamento comune $D_1 \\cup D_2$, che contiene sia $D_1$ sia $D_2$; per la monotonia rispetto al raffinamento si ha</p>
<p>$$s(D_1) \\le s(D_1 \\cup D_2), \\qquad S(D_1 \\cup D_2) \\le S(D_2),$$</p>
<p>mentre per una stessa suddivisione vale sempre $s(D_1 \\cup D_2) \\le S(D_1 \\cup D_2)$ (perché $m_i \\le M_i$ su ogni sotto-intervallo). Concatenando: $s(D_1) \\le S(D_2)$ per ogni coppia $D_1, D_2$.</p>
<p>Fissato $D_2$, il numero $S(D_2)$ è dunque un maggiorante dell'insieme $\\{s(D)\\}$, quindi $\\sup_D s(D) \\le S(D_2)$; poiché $D_2$ è arbitraria, $\\sup_D s(D)$ è un minorante dell'insieme $\\{S(D)\\}$ e perciò</p>
<p>$$\\sup_D s(D) \\le \\inf_D S(D).$$</p>
<p>L'integrabilità è allora il caso in cui questa disuguaglianza è un'uguaglianza.</p>`
      },

      {
        id: "s38-es-teoria-3",
        type: "esercizio",
        title: "Teoria 3 — Monotonia rispetto al raffinamento",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Enuncia e dimostra la monotonia delle somme superiori e inferiori rispetto al raffinamento: se $D \\subseteq D'$ sono partizioni di $[a,b]$ e $f$ è limitata, allora $s(D) \\le s(D')$ e $S(D') \\le S(D)$.</p>`,
        solution: `<p>Basta trattare il caso di un solo punto aggiunto e poi procedere per induzione. Sia $D = \\{x_0,\\dots,x_n\\}$ e $D' = D \\cup \\{\\bar{x}\\}$ con $\\bar{x} \\in (x_{j-1},x_j)$. Le due somme differiscono solo per il contributo dell'intervallino $[x_{j-1},x_j]$, che in $D'$ è sostituito da $[x_{j-1},\\bar{x}]$ e $[\\bar{x},x_j]$. Poniamo</p>
<p>$$m' = \\inf_{[x_{j-1},\\bar{x}]} f, \\qquad m'' = \\inf_{[\\bar{x},x_j]} f, \\qquad m_j = \\inf_{[x_{j-1},x_j]} f.$$</p>
<p>Poiché $[x_{j-1},\\bar{x}] \\subseteq [x_{j-1},x_j]$, il numero $m_j$ è un minorante di $f$ anche su $[x_{j-1},\\bar{x}]$ e quindi $m_j \\le m'$; analogamente $m_j \\le m''$ (l'estremo inferiore su un sottoinsieme non può diminuire). Allora</p>
<p>$$s(D')-s(D) = m'(\\bar{x}-x_{j-1}) + m''(x_j-\\bar{x}) - m_j(x_j-x_{j-1}) \\ge m_j(\\bar{x}-x_{j-1}) + m_j(x_j-\\bar{x}) - m_j(x_j-x_{j-1}) = 0,$$</p>
<p>cioè $s(D) \\le s(D')$. Simmetricamente, posti $M' = \\sup_{[x_{j-1},\\bar{x}]} f$, $M'' = \\sup_{[\\bar{x},x_j]} f$ e $M_j = \\sup_{[x_{j-1},x_j]} f$, si ha $M' \\le M_j$ e $M'' \\le M_j$, da cui</p>
<p>$$S(D')-S(D) = M'(\\bar{x}-x_{j-1}) + M''(x_j-\\bar{x}) - M_j(x_j-x_{j-1}) \\le 0,$$</p>
<p>cioè $S(D') \\le S(D)$.</p>
<p>Se infine $D \\subseteq D'$ con $D' \\setminus D = \\{\\bar{x}_1,\\dots,\\bar{x}_k\\}$ (insieme finito), si applica $k$ volte il passo precedente alla catena $D \\subseteq D \\cup \\{\\bar{x}_1\\} \\subseteq \\dots \\subseteq D'$, ottenendo $s(D) \\le s(D\\cup\\{\\bar{x}_1\\}) \\le \\dots \\le s(D')$ e $S(D') \\le \\dots \\le S(D)$.</p>`
      },

      {
        id: "s38-es-teoria-4",
        type: "esercizio",
        title: "Teoria 4 — Criterio di integrabilità e indicatrice di $\\mathbb{Q}$",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Enuncia il criterio di integrabilità (condizione necessaria e sufficiente) e usalo per mostrare che la funzione $f(x) = 1$ se $x \\in \\mathbb{Q}$, $f(x) = 0$ se $x \\notin \\mathbb{Q}$ non è integrabile su $[0,1]$. Spiega inoltre perché, in generale, l'integrabilità non richiede che le oscillazioni $M_i - m_i$ siano piccole su ogni sotto-intervallo.</p>`,
        solution: `<p><strong>Criterio.</strong> Per $f$ limitata su $[a,b]$ sono equivalenti: (1) $f \\in \\mathcal{R}([a,b])$; (2) esiste una successione di suddivisioni $\\{D_n\\}$ con $\\lim_{n\\to\\infty}\\big(S(D_n)-s(D_n)\\big) = 0$; (3) per ogni $\\varepsilon \\gt 0$ esiste una suddivisione $D_\\varepsilon$ con $S(D_\\varepsilon)-s(D_\\varepsilon) \\lt \\varepsilon$.</p>
<p><strong>Applicazione.</strong> Sia $D = \\{x_0,\\dots,x_n\\}$ una qualsiasi suddivisione di $[0,1]$. Per la densità di $\\mathbb{Q}$ ogni $[x_{i-1},x_i]$ (di lunghezza positiva) contiene un razionale, quindi $M_i = 1$; per la densità degli irrazionali contiene anche un irrazionale, quindi $m_i = 0$. Allora</p>
<p>$$s(D) = 0, \\qquad S(D) = \\sum_{i=1}^n (x_i-x_{i-1}) = 1, \\qquad S(D)-s(D) = 1 \\quad \\forall D.$$</p>
<p>Scegliendo $\\varepsilon = \\tfrac{1}{2}$ non esiste alcuna $D_\\varepsilon$ con $S(D_\\varepsilon)-s(D_\\varepsilon) \\lt \\varepsilon$: la (3) fallisce e quindi $f \\notin \\mathcal{R}([0,1])$, coerentemente con $\\sup_D s(D) = 0 \\ne 1 = \\inf_D S(D)$.</p>
<p><strong>Ultima parte.</strong> Nel criterio compare la somma pesata $\\sum_i (M_i-m_i)(x_i-x_{i-1})$, non le singole oscillazioni; un'oscillazione grande su pochi sotto-intervalli di ampiezza complessiva piccola dà un contributo piccolo. Per questo una funzione può essere integrabile pur avendo punti (anche infiniti) di discontinuità, mentre nell'esempio precedente l'oscillazione vale $1$ su <em>tutti</em> i sotto-intervalli e la somma pesata resta $1$.</p>`
      },

      {
        id: "s38-es-scritto-1",
        type: "esercizio",
        title: "Scritto 1 — Somme di Riemann per $f(x) = 2x+1$",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Sia $f(x) = 2x+1$ su $[0,1]$ e sia $D_n$ la partizione equispaziata di $[0,1]$ in $n$ intervalli. Calcola $s_n$ e $S_n$ e determina $\\lim_{n\\to+\\infty} s_n$ e $\\lim_{n\\to+\\infty} S_n$.</p>`,
        solution: `<p>La partizione equispaziata ha punti $x_i = \\frac{i}{n}$, $i = 0,\\dots,n$, e ampiezza costante $x_i - x_{i-1} = \\frac{1}{n}$. La funzione $f(x) = 2x+1$ è strettamente crescente e continua, quindi su ogni $[x_{i-1},x_i]$ si ha</p>
<p>$$m_i = f(x_{i-1}) = \\frac{2(i-1)}{n}+1, \\qquad M_i = f(x_i) = \\frac{2i}{n}+1.$$</p>
<p>Allora, usando $\\sum_{i=1}^n i = \\frac{n(n+1)}{2}$ e $\\sum_{i=1}^n (i-1) = \\frac{n(n-1)}{2}$:</p>
<p>$$s_n = \\sum_{i=1}^n \\left(\\frac{2(i-1)}{n}+1\\right)\\frac{1}{n} = \\frac{2}{n^2}\\cdot\\frac{n(n-1)}{2} + \\frac{1}{n}\\cdot n = \\frac{n-1}{n} + 1 = 2 - \\frac{1}{n},$$</p>
<p>$$S_n = \\sum_{i=1}^n \\left(\\frac{2i}{n}+1\\right)\\frac{1}{n} = \\frac{2}{n^2}\\cdot\\frac{n(n+1)}{2} + 1 = \\frac{n+1}{n} + 1 = 2 + \\frac{1}{n}.$$</p>
<p>Si verifica che $s_n \\le S_n$ e che $S_n - s_n = \\frac{2}{n} \\to 0$. Infine</p>
<p>$$\\lim_{n\\to+\\infty} s_n = \\lim_{n\\to+\\infty} S_n = 2,$$</p>
<p>valore che coincide con l'area del trapezio di basi $f(0) = 1$ e $f(1) = 3$ e altezza $1$, cioè $\\frac{1+3}{2}\\cdot 1 = 2$.</p>`
      },

      {
        id: "s38-es-scritto-2",
        type: "esercizio",
        title: "Scritto 2 — Integrali di costanti e convenzioni",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Usando il calcolo dell'integrale di una funzione costante dalla definizione e le convenzioni sugli estremi, calcola: (a) $\\int_{-1}^{3} 5\\,dx$; (b) $\\int_{3}^{-1} 5\\,dx$; (c) $\\int_{2}^{2} 5\\,dx$; (d) verifica l'additività rispetto all'intervallo con $c = 0$ per l'integrale del punto (a); (e) calcola $\\int_{-1}^{3}\\big(5-2\\big)\\,dx$ con la linearità.</p>`,
        solution: `<p>Per $f \\equiv k$ su $[a,b]$ ogni suddivisione dà $m_i = M_i = k$, quindi $s(D) = S(D) = k(b-a)$ e dunque $f \\in \\mathcal{R}([a,b])$ con $\\int_a^b k\\,dx = k(b-a)$.</p>
<p><strong>(a)</strong> $\\int_{-1}^{3}5\\,dx = 5\\big(3-(-1)\\big) = 5\\cdot 4 = 20$.</p>
<p><strong>(b)</strong> Per la convenzione di inversione degli estremi, $\\int_{3}^{-1}5\\,dx = -\\int_{-1}^{3}5\\,dx = -20$.</p>
<p><strong>(c)</strong> Per la convenzione di coincidenza degli estremi, $\\int_{2}^{2}5\\,dx = 0$ (coerente con $5\\cdot(2-2) = 0$).</p>
<p><strong>(d)</strong> $\\int_{-1}^{0}5\\,dx = 5\\cdot\\big(0-(-1)\\big) = 5$ e $\\int_{0}^{3}5\\,dx = 5\\cdot 3 = 15$; la somma vale $5+15 = 20$, che coincide con il risultato di (a): l'additività è verificata.</p>
<p><strong>(e)</strong> $5-2 = 3$ è ancora costante; per linearità</p>
<p>$$\\int_{-1}^{3}(5-2)\\,dx = \\int_{-1}^{3}5\\,dx - \\int_{-1}^{3}2\\,dx = 20 - 2\\cdot 4 = 12,$$</p>
<p>in accordo con $3\\cdot 4 = 12$.</p>`
      },

      {
        id: "s38-es-scritto-3",
        type: "esercizio",
        title: "Scritto 3 — Somme di Riemann per $f(x) = x^2$ su $[0,1]$",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Sia $f(x) = x^2$ su $[0,1]$ e $D_n$ la partizione equispaziata in $n$ intervalli. Calcola $s_n$ e $S_n$, verifica che $S_n - s_n \\to 0$ e calcola il valore comune dei due limiti. (Si usi $\\sum_{i=1}^n i^2 = \\frac{n(n+1)(2n+1)}{6}$.)</p>`,
        solution: `<p>Si ha $x_i = \\frac{i}{n}$ e $x_i - x_{i-1} = \\frac{1}{n}$. Poiché $f(x) = x^2$ è crescente su $[0,1]$, su ogni intervallino $m_i = f(x_{i-1}) = \\frac{(i-1)^2}{n^2}$ e $M_i = f(x_i) = \\frac{i^2}{n^2}$. Quindi</p>
<p>$$S_n = \\sum_{i=1}^n \\frac{i^2}{n^2}\\cdot\\frac{1}{n} = \\frac{1}{n^3}\\cdot\\frac{n(n+1)(2n+1)}{6} = \\frac{(n+1)(2n+1)}{6n^2} = \\frac{1}{3} + \\frac{1}{2n} + \\frac{1}{6n^2},$$</p>
<p>$$s_n = \\sum_{i=1}^n \\frac{(i-1)^2}{n^2}\\cdot\\frac{1}{n} = \\frac{1}{n^3}\\sum_{k=0}^{n-1} k^2 = \\frac{1}{n^3}\\cdot\\frac{(n-1)n(2n-1)}{6} = \\frac{(n-1)(2n-1)}{6n^2} = \\frac{1}{3} - \\frac{1}{2n} + \\frac{1}{6n^2}.$$</p>
<p>In particolare $s_n \\le S_n$ per ogni $n$ e</p>
<p>$$S_n - s_n = \\frac{1}{n} \\;\\overset{n\\to+\\infty}{\\longrightarrow}\\; 0.$$</p>
<p>Il risultato è coerente con il fatto che per una funzione <strong>monotona crescente</strong> su $[a,b]$, con partizione equispaziata, la somma telescopica dei salti dà</p>
<p>$$S_n - s_n = \\big(f(b)-f(a)\\big)\\frac{b-a}{n};$$</p>
<p>in generale, per una funzione monotona (crescente o decrescente) vale $S_n - s_n = |f(b)-f(a)|\\,\\frac{b-a}{n}$, quantità sempre non negativa. Qui $f(1)-f(0) = 1$ e $b-a = 1$, dunque $S_n - s_n = \\frac{1}{n}$.</p>
<p>Infine</p>
<p>$$\\lim_{n\\to+\\infty} s_n = \\lim_{n\\to+\\infty} S_n = \\frac{1}{3},$$</p>
<p>che è dunque il valore dell'area sottesa al grafico di $x^2$ su $[0,1]$.</p>`
      },

      {
        id: "s38-es-scritto-4",
        type: "esercizio",
        title: "Scritto 4 — $\\int_0^1 x\\,dx$ dalla definizione",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcola $\\int_0^1 x\\,dx$ direttamente dalla definizione, usando le suddivisioni equispaziate $D_n$ di $[0,1]$ in $n$ sotto-intervalli: scrivi $s(D_n)$ e $S(D_n)$, verifica il criterio di integrabilità nella forma (2) e determina il valore dell'integrale. Confronta infine con l'area del triangolo corrispondente.</p>`,
        solution: `<p><strong>Costruzione delle somme.</strong> Poniamo $x_i = \\frac{i}{n}$ per $i = 0,1,\\dots,n$, cosicché $x_i - x_{i-1} = \\frac{1}{n}$. La funzione $f(x) = x$ è crescente, quindi su $[x_{i-1},x_i]$ si ha</p>
<p>$$m_i = x_{i-1} = \\frac{i-1}{n}, \\qquad M_i = x_i = \\frac{i}{n}.$$</p>
<p>Somma inferiore:</p>
<p>$$s(D_n) = \\sum_{i=1}^{n}\\frac{i-1}{n}\\cdot\\frac{1}{n} = \\frac{1}{n^{2}}\\sum_{j=0}^{n-1} j = \\frac{1}{n^{2}}\\cdot\\frac{n(n-1)}{2} = \\frac{n-1}{2n}.$$</p>
<p>Somma superiore:</p>
<p>$$S(D_n) = \\sum_{i=1}^{n}\\frac{i}{n}\\cdot\\frac{1}{n} = \\frac{1}{n^{2}}\\sum_{i=1}^{n} i = \\frac{1}{n^{2}}\\cdot\\frac{n(n+1)}{2} = \\frac{n+1}{2n}.$$</p>
<p><strong>Differenza e criterio.</strong></p>
<p>$$S(D_n)-s(D_n) = \\frac{n+1}{2n}-\\frac{n-1}{2n} = \\frac{2}{2n} = \\frac{1}{n} \\;\\overset{n\\to\\infty}{\\longrightarrow}\\; 0,$$</p>
<p>quindi per il criterio di integrabilità nella forma (2) si ha $f \\in \\mathcal{R}([0,1])$.</p>
<p><strong>Passaggio al limite.</strong> I due limiti coincidono:</p>
<p>$$\\lim_{n\\to\\infty}\\frac{n-1}{2n} = \\lim_{n\\to\\infty}\\frac{n+1}{2n} = \\frac{1}{2}, \\qquad \\text{dunque} \\quad \\int_0^1 x\\,dx = \\frac{1}{2}.$$</p>
<p><strong>Controllo geometrico.</strong> Essendo $f(x) = x \\ge 0$ su $[0,1]$, l'integrale è l'area del triangolo di vertici $(0,0)$, $(1,0)$, $(1,1)$, cioè $\\frac{1\\cdot 1}{2} = \\frac{1}{2}$. Si noti anche che $s(D_n) \\lt \\frac{1}{2} \\lt S(D_n)$ per ogni $n$, come deve essere.</p>`
      }
    ],

    oral_cards: [
      {
        type: "definizione",
        front: "Che cos'è una partizione (o suddivisione) di $[a,b]$? E quando si dice equispaziata?",
        back: "Una partizione $D$ di $[a,b]$ è un sottoinsieme finito di punti $D = \\{x_0, x_1, \\dots, x_n\\}$ con $a = x_0 \\lt x_1 \\lt \\dots \\lt x_n = b$. Essa divide $[a,b]$ in $n$ sottointervalli $[x_{i-1},x_i]$ di ampiezza $x_i - x_{i-1}$, la cui unione è tutto $[a,b]$ e che sono disgiunti a meno degli estremi. È <strong>equispaziata</strong> se tutti i sottointervalli hanno la stessa ampiezza $\\frac{b-a}{n}$, cioè $x_i = a + i\\frac{b-a}{n}$; in tal caso la si indica con $D_n$."
      },
      {
        type: "definizione",
        front: "Definisci somma superiore e somma inferiore associate a una partizione $D$. Perché si usano sup e inf e non max e min?",
        back: "Posti $M_i = \\sup_{[x_{i-1},x_i]} f$ e $m_i = \\inf_{[x_{i-1},x_i]} f$, si definiscono $S(D) = \\sum_{i=1}^n M_i (x_i - x_{i-1})$ (rettangoli circoscritti) e $s(D) = \\sum_{i=1}^n m_i (x_i - x_{i-1})$ (rettangoli inscritti). Si usano sup e inf perché $f$ non è necessariamente continua, quindi massimo e minimo sui sottointervalli potrebbero non esistere; essendo però $f$ limitata, sup e inf esistono sempre finiti. Per ogni $D$ vale $s(D) \\le S(D)$, perché $m_i \\le M_i$ e le ampiezze sono positive."
      },
      {
        type: "domanda",
        front: "Perché nella teoria dell'integrale di Riemann si richiede fin dall'inizio che $f$ sia limitata?",
        back: "Perché le altezze dei rettangoli sono legate ai valori assunti da $f$: se la funzione non fosse limitata, su qualche sottointervallo l'estremo superiore (o inferiore) sarebbe infinito e l'approssimazione mediante rettangoli di area finita perderebbe senso. La limitatezza garantisce che $M_i$ e $m_i$ siano numeri reali finiti su ogni intervallino."
      },
      {
        type: "dimostrazione",
        front: "Dimostra che per ogni coppia di partizioni $D_1, D_2$ di $[a,b]$ vale $s(D_1) \\le S(D_2)$.",
        back: "Si considera la partizione unione $D = D_1 \\cup D_2$, che è un raffinamento sia di $D_1$ sia di $D_2$ ($D_1 \\subseteq D$, $D_2 \\subseteq D$). Per la monotonia rispetto al raffinamento: $s(D_1) \\le s(D)$ e $S(D) \\le S(D_2)$. Inoltre, per la stessa partizione $D$, vale $s(D) \\le S(D)$. Concatenando: $s(D_1) \\le s(D) \\le S(D) \\le S(D_2)$, da cui la tesi. Conseguenza: gli insiemi delle somme inferiori e superiori sono separati, quindi esistono finiti $\\sup_D s(D)$ e $\\inf_D S(D)$ e vale $\\sup_D s(D) \\le \\inf_D S(D)$."
      },
      {
        type: "definizione",
        front: "Quando una funzione limitata $f \\colon [a,b] \\to \\mathbb{R}$ si dice integrabile secondo Riemann?",
        back: "Se $\\sup_{D} s(D) = \\inf_{D} S(D)$, dove gli estremi sono presi al variare di tutte le suddivisioni $D$ di $[a,b]$. Il valore comune è l'integrale di Riemann $\\int_a^b f(x)\\,dx$; l'insieme delle funzioni integrabili su $[a,b]$ si denota con $\\mathcal{R}([a,b])$. Formulazione equivalente: $f$ è integrabile se e solo se $\\lim_{n\\to\\infty} s(D_n) = \\lim_{n\\to\\infty} S(D_n)$ con $D_n$ partizioni equispaziate, e in tal caso il valore comune dei due limiti è l'integrale."
      },
      {
        type: "tranello",
        front: "Le successioni $n \\mapsto s(D_n)$ e $n \\mapsto S(D_n)$ delle somme su partizioni equispaziate sono monotone?",
        back: "No, in generale non lo sono. Raffinare significa <strong>aggiungere punti conservando tutti quelli già presenti</strong> ($D \\subseteq D'$): solo in quel caso si ha $s(D) \\le s(D')$ e $S(D') \\le S(D)$. Le partizioni equispaziate in $n$ e in $n+1$ parti non sono una il raffinamento dell'altra (lo sono invece quelle in $n$ e $2n$ parti). L'equivalenza con la definizione tramite limiti sulle equispaziate non discende dalla monotonia, bensì dal fatto che l'ampiezza massima dei sotto-intervalli tende a zero."
      },
      {
        type: "formula",
        front: "Enuncia il criterio (condizione necessaria e sufficiente) di integrabilità e di' quale forma conviene usare in pratica.",
        back: "Per $f$ limitata su $[a,b]$ sono equivalenti: (1) $f \\in \\mathcal{R}([a,b])$; (2) esiste una successione di suddivisioni $\\{D_n\\}$ con $\\lim_{n\\to\\infty}\\big(S(D_n)-s(D_n)\\big) = 0$; (3) per ogni $\\varepsilon \\gt 0$ esiste $D_\\varepsilon$ con $S(D_\\varepsilon)-s(D_\\varepsilon) \\lt \\varepsilon$. In pratica conviene la (2): basta <strong>esibire una</strong> successione di partizioni (anche non equispaziate) lungo la quale la differenza tende a zero, senza controllare tutte le partizioni."
      },
      {
        type: "dimostrazione",
        front: "Mostra che la funzione che vale $1$ sui razionali e $0$ sugli irrazionali non è integrabile secondo Riemann su $[0,1]$.",
        back: "È limitata (assume solo i valori $0$ e $1$) ma discontinua ovunque. Per ogni partizione $D$ e per ogni intervallino $[x_{i-1},x_i]$ di lunghezza positiva: per densità di $\\mathbb{Q}$ c'è un razionale, quindi $M_i = 1$; per densità degli irrazionali c'è un irrazionale, quindi $m_i = 0$. Dunque $s(D) = 0$ e $S(D) = \\sum_i (x_i - x_{i-1}) = 1$ per ogni $D$, da cui $\\sup_D s(D) = 0 \\ne 1 = \\inf_D S(D)$ e $f \\notin \\mathcal{R}([0,1])$. L'oscillazione $M_i - m_i = 1$ non si riduce raffinando: $S(D) - s(D) = 1$ resta costante."
      },
      {
        type: "tranello",
        front: "L'integrale $\\int_a^b f(x)\\,dx$ è la somma di infiniti rettangoli di area nulla?",
        back: "No, è una lettura fuorviante: una somma di addendi nulli sarebbe nulla, e una somma con infiniti addendi non ha senso finché non la si definisce tramite un limite. Per ogni $n$ <strong>finito</strong> si costruisce una somma di $n$ rettangoli di base $\\frac{b-a}{n} \\gt 0$ e altezza $m_i$ (oppure $M_i$); l'integrale è il <em>limite</em> di questa successione di numeri per $n \\to \\infty$. Il simbolo $dx$ non è un numero reale né un infinitesimo: è un segnaposto che ricorda rispetto a quale variabile si suddivide l'intervallo."
      },
      {
        type: "domanda",
        front: "Qual è il significato geometrico dell'integrale di Riemann, e cosa cambia se $f$ cambia segno?",
        back: "Se $f \\ge 0$, $\\int_a^b f\\,dx$ è l'area della regione tra grafico, asse $x$ e le rette $x = a$, $x = b$. Se $f \\le 0$, l'integrale è l'<strong>opposto</strong> di quell'area. In generale si scompone $f = f^+ - f^-$ con $f^+ = \\max\\{f,0\\}$ e $f^- = \\max\\{-f,0\\}$, e si ha $\\int_a^b f\\,dx = \\int_a^b f^+\\,dx - \\int_a^b f^-\\,dx$: l'integrale è un'<strong>area con segno</strong>. Esempio: $\\int_0^{2\\pi} \\sin x\\,dx = 0$ pur essendo l'area geometrica non nulla."
      },
      {
        type: "formula",
        front: "Elenca le quattro proprietà fondamentali dell'integrale di Riemann per $f, g \\in \\mathcal{R}([a,b])$.",
        back: "1) <strong>Linearità</strong>: $\\int_a^b (\\alpha f + \\beta g)\\,dx = \\alpha\\int_a^b f\\,dx + \\beta\\int_a^b g\\,dx$. 2) <strong>Monotonia</strong>: se $f \\le g$ su $[a,b]$ allora $\\int_a^b f\\,dx \\le \\int_a^b g\\,dx$ (enunciato sugli <em>integrali</em>, non sulle aree geometriche). 3) <strong>Disuguaglianza triangolare</strong>: $|f| \\in \\mathcal{R}([a,b])$ e $\\left|\\int_a^b f\\,dx\\right| \\le \\int_a^b |f|\\,dx$. 4) <strong>Additività</strong>: per $c \\in (a,b)$, $f$ è integrabile su $[a,b]$ se e solo se lo è su $[a,c]$ e su $[c,b]$, e $\\int_a^b f = \\int_a^c f + \\int_c^b f$."
      },
      {
        type: "tranello",
        front: "L'additività $\\int_a^b f = \\int_a^c f + \\int_c^b f$ vale per ogni terna $a,b,c$?",
        back: "Vale per qualsiasi ordine reciproco dei punti grazie alle convenzioni $\\int_b^a f := -\\int_a^b f$ e $\\int_a^a f := 0$, <strong>purché</strong> $f$ sia definita e integrabile su $\\big[\\min\\{a,b,c\\}, \\max\\{a,b,c\\}\\big]$. L'ipotesi non è automatica: $f \\in \\mathcal{R}([a,b])$ non basta se $c$ è esterno a $[a,b]$, perché gli integrali coinvolgerebbero punti dove $f$ può non essere definita. Esempio: per $f(x) = 1/x$ su $[1,2]$ la formula con $c = 0$ è priva di senso."
      },
      {
        type: "dimostrazione",
        front: "Calcola $\\int_0^1 x\\,dx$ dalla definizione con le partizioni equispaziate.",
        back: "Con $x_i = \\frac{i}{n}$ e ampiezza $\\frac{1}{n}$, poiché $f(x) = x$ è crescente si ha $m_i = \\frac{i-1}{n}$, $M_i = \\frac{i}{n}$, quindi $s(D_n) = \\frac{1}{n^2}\\cdot\\frac{n(n-1)}{2} = \\frac{n-1}{2n}$ e $S(D_n) = \\frac{1}{n^2}\\cdot\\frac{n(n+1)}{2} = \\frac{n+1}{2n}$. Allora $S(D_n) - s(D_n) = \\frac{1}{n} \\to 0$: per il criterio $f \\in \\mathcal{R}([0,1])$, e i due limiti valgono entrambi $\\frac{1}{2}$, cioè $\\int_0^1 x\\,dx = \\frac{1}{2}$, l'area del triangolo di vertici $(0,0)$, $(1,0)$, $(1,1)$."
      }
    ]
};

