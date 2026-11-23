const LESSON = {
    id: "L31",
    date: "Lezione 31 — 12 Nov 2026",
    title: "Studio di funzione e limiti con sviluppi asintotici",
    abstract: "Monotonia ed estremi di una funzione con valori assoluti e logaritmo; confronto con una funzione pari, punti angolosi e convessità. Un limite d'esame risolto con sviluppi asintotici e notazione o-piccolo.",

    sections: [
        {
            id: "s31-funzione-iniziale",
            type: "section",
            title: "La funzione da studiare",
            icon: "🔎",
            content: `<p>Riprendiamo lo studio iniziato nella lezione precedente: completiamo l'analisi della <strong>monotonia</strong> e dei <strong>punti di massimo e minimo</strong>, per arrivare al grafico qualitativo.</p><p>$$f(x)=|x|+3\\log\\left(\\frac{|x-1|}{|x-2|}\\right).$$</p>`
        },
        {
            id: "s31-dominio-f",
            type: "note_box",
            title: "Dominio della funzione iniziale",
            icon: "📌",
            content: `<p>Il dominio già calcolato è:</p><p>$$\\operatorname{Dom}(f)=\\mathbb{R}\\setminus\\{1,2\\}=(-\\infty,1)\\cup(1,2)\\cup(2,+\\infty).$$</p>`
        },
        {
            id: "s31-simmetrie-f",
            type: "section",
            title: "Valori assoluti e assenza di simmetrie",
            icon: "🔍",
            content: `<p>La funzione <strong>non è né pari né dispari</strong>: il dominio non è simmetrico rispetto all'origine. Nei punti in cui entrambe le espressioni sono definite, sostituendo $x$ con $-x$ otteniamo:</p><p>$$\\begin{aligned}f(-x)&=|-x|+3\\log\\left(\\frac{|-x-1|}{|-x-2|}\\right)\\\\&=|x|+3\\log\\left(\\frac{|-(x+1)|}{|-(x+2)|}\\right)\\\\&=|x|+3\\log\\left(\\frac{|x+1|}{|x+2|}\\right).\\end{aligned}$$</p><p>L'espressione ottenuta non coincide con $f(x)$. Possiamo riscrivere la definizione iniziale, senza modificare la funzione, nella forma:</p><p>$$f(x)=|x|+3\\log\\left|\\frac{x-1}{x-2}\\right|.$$</p><p>Verificando la parità anche in questa forma:</p><p>$$\\begin{aligned}f(-x)&=|-x|+3\\log\\left|\\frac{-x-1}{-x-2}\\right|\\\\&=|x|+3\\log\\left|\\frac{-(x+1)}{-(x+2)}\\right|\\\\&=|x|+3\\log\\left|\\frac{x+1}{x+2}\\right|.\\end{aligned}$$</p><p>Le due espressioni di $f$ sono equivalenti e definiscono una funzione non pari. Invece:</p><p>$$h(x)=|x|+3\\log\\left(\\frac{|x|-1}{|x|-2}\\right)$$</p><p>sarebbe una <strong>funzione diversa</strong>, pari e con dominio $(-\\infty,-2)\\cup(-1,1)\\cup(2,+\\infty)$. Proseguiamo lo studio della funzione $f$ effettivamente definita, senza assumere simmetrie.</p>`
        },
        {
            id: "s31-strategia-derivata",
            type: "note_box",
            title: "Strategia di calcolo",
            icon: "🧭",
            content: `<p>Studiamo separatamente i casi $x\\gt0$ e $x\\lt0$, usando rispettivamente $|x|=x$ e $|x|=-x$. <strong>In $x=0$ calcoliamo le derivate laterali.</strong></p>`
        },
        {
            id: "s31-derivata-f",
            type: "section",
            title: "Calcolo della derivata prima di f",
            icon: "✏️",
            content: `<p>Per $x\\ge0$, il dominio è $[0,1)\\cup(1,2)\\cup(2,+\\infty)$ e $|x|=x$. Quindi:</p><p>$$f(x)=x+3\\log\\left(\\frac{|x-1|}{|x-2|}\\right),\\qquad x\\ge0.$$</p><p><strong>Il calcolo della derivata che segue riguarda $x\\gt0$.</strong> La derivabilità in zero va verificata separatamente.</p>`,
            subsections: [
                {
                    subtitle: "Come cambia l'argomento del logaritmo",
                    content: `<ul><li><p>Per $x\\in[0,1)$, si ha $x-1\\lt0$ e $x-2\\lt0$, dunque:</p><p>$$\\frac{|x-1|}{|x-2|}=\\frac{-(x-1)}{-(x-2)}=\\frac{x-1}{x-2}.$$</p></li><li><p>Per $x\\in(2,+\\infty)$, si ha $x-1\\gt0$ e $x-2\\gt0$, dunque:</p><p>$$\\frac{|x-1|}{|x-2|}=\\frac{x-1}{x-2}.$$</p></li><li><p>Per $x\\in(1,2)$:</p><p>$$\\frac{|x-1|}{|x-2|}=\\frac{x-1}{2-x}\\gt0.$$</p></li></ul><p>Su tutto il dominio non negativo possiamo usare:</p><p>$$f(x)=x+3\\log\\left|\\frac{x-1}{x-2}\\right|.$$</p>`
                },
                {
                    subtitle: "Derivazione su (0,1) e (2,+∞)",
                    content: `<p>Su $[0,1)\\cup(2,+\\infty)$ la funzione si scrive $f(x)=x+3\\log\\left(\\frac{x-1}{x-2}\\right)$. Nei punti interni con $x\\gt0$:</p><p>$$\\begin{aligned}f'(x)&=\\frac{d}{dx}(x)+3\\frac{d}{dx}\\left(\\log\\left(\\frac{x-1}{x-2}\\right)\\right)\\\\&=1+3\\cdot\\frac{1}{\\frac{x-1}{x-2}}\\cdot\\frac{d}{dx}\\left(\\frac{x-1}{x-2}\\right)\\\\&=1+3\\frac{x-2}{x-1}\\cdot\\frac{1(x-2)-(x-1)(1)}{(x-2)^2}\\\\&=1+3\\frac{x-2}{x-1}\\cdot\\frac{x-2-x+1}{(x-2)^2}\\\\&=1+3\\frac{x-2}{x-1}\\cdot\\frac{-1}{(x-2)^2}\\\\&=1-\\frac{3}{(x-1)(x-2)}.\\end{aligned}$$</p><p>Per studiare il segno, portiamo tutto a un'unica frazione:</p><p>$$\\begin{aligned}f'(x)&=\\frac{(x-1)(x-2)-3}{(x-1)(x-2)}\\\\&=\\frac{x^2-3x+2-3}{(x-1)(x-2)}\\\\&=\\frac{x^2-3x-1}{(x-1)(x-2)}.\\end{aligned}$$</p>`
                },
                {
                    subtitle: "Validità della formula anche su (1,2)",
                    content: `<p><strong>Integrazione di chiarimento:</strong> per $x\\ne1,2$, scriviamo il logaritmo con il valore assoluto come differenza:</p><p>$$\\log\\left|\\frac{x-1}{x-2}\\right|=\\log|x-1|-\\log|x-2|.$$</p><p>La sua derivata è:</p><p>$$\\frac{d}{dx}\\bigl(\\log|x-1|-\\log|x-2|\\bigr)=\\frac{1}{x-1}-\\frac{1}{x-2}=-\\frac{1}{(x-1)(x-2)}.$$</p><p>Questo giustifica la formula su <strong>tutto il dominio positivo</strong>, incluso $(1,2)$:</p><p>$$f'(x)=1-\\frac{3}{(x-1)(x-2)},\\qquad x\\gt0,\\quad x\\ne1,2.$$</p>`
                },
                {
                    subtitle: "Semiasse negativo e punto zero",
                    content: `<p>Per $x\\lt0$ si ha invece:</p><p>$$f'(x)=-1-\\frac{3}{(x-1)(x-2)}\\lt0.$$</p><p>In $x=0$ le derivate laterali sono:</p><p>$$f'_-(0)=-\\frac52,\\qquad f'_+(0)=-\\frac12.$$</p><p>La funzione <strong>non è derivabile in zero</strong> e presenta un punto angoloso.</p>`
                }
            ],
            formulas: [
                {
                    label: "Derivata di f per x positivo",
                    latex: "f'(x)=\\frac{x^2-3x-1}{(x-1)(x-2)},\\qquad x\\gt0,\\quad x\\ne1,2"
                },
                {
                    label: "Derivata di f per x negativo",
                    latex: "f'(x)=-1-\\frac{3}{(x-1)(x-2)},\\qquad x\\lt0"
                }
            ]
        },
        {
            id: "s31-parita-derivate",
            type: "note_box",
            title: "Derivata di funzioni pari e dispari",
            icon: "🪞",
            content: `<p>Sia $f$ derivabile su un aperto $D\\subseteq\\mathbb{R}$ simmetrico rispetto all'origine, cioè tale che $x\\in D\\iff -x\\in D$.</p><ul><li><p>Se $f$ è <strong>pari</strong>, la derivata $f'$ è <strong>dispari</strong>. Derivando $f(x)=f(-x)$:</p><p>$$f'(x)=-f'(-x).$$</p></li><li><p>Se $f$ è <strong>dispari</strong>, la derivata $f'$ è <strong>pari</strong>. Derivando $f(x)=-f(-x)$:</p><p>$$f'(x)=-(-f'(-x))=f'(-x).$$</p></li></ul><p>Quando le ipotesi sono soddisfatte, possiamo dedurre la derivata per $x\\lt0$ da quella per $x\\gt0$. <strong>Questa proprietà non è applicabile alla funzione $f$ in esame.</strong></p>`
        },
        {
            id: "s31-segno-derivata-f",
            type: "section",
            title: "Studio del segno della derivata",
            icon: "📊",
            content: `<p>Per $x\\gt0$, cioè per $x\\in(0,1)\\cup(1,2)\\cup(2,+\\infty)$, studiamo la disequazione:</p><p>$$f'(x)\\ge0\\quad\\Longleftrightarrow\\quad\\frac{x^2-3x-1}{(x-1)(x-2)}\\ge0.$$</p>`,
            subsections: [
                {
                    subtitle: "Numeratore",
                    content: `<p>Poniamo $N(x)=x^2-3x-1$. Le radici dell'equazione associata sono:</p><p>$$x=\\frac{3\\pm\\sqrt{9-4(1)(-1)}}{2}=\\frac{3\\pm\\sqrt{13}}{2}.$$</p><p>Quindi:</p><p>$$x_1=\\frac{3-\\sqrt{13}}2\\approx-0.3,\\qquad x_2=\\frac{3+\\sqrt{13}}2\\approx3.3.$$</p><p>La parabola è convessa: il numeratore è positivo all'esterno delle radici e nullo nelle radici.</p><p>$$N(x)\\ge0\\quad\\iff\\quad x\\le\\frac{3-\\sqrt{13}}2\\quad\\lor\\quad x\\ge\\frac{3+\\sqrt{13}}2.$$</p>`
                },
                {
                    subtitle: "Denominatore",
                    content: `<p>Poniamo $D(x)=(x-1)(x-2)$. Le radici sono $x=1$ e $x=2$. La parabola è convessa, quindi:</p><p>$$D(x)\\gt0\\quad\\iff\\quad x\\lt1\\quad\\lor\\quad x\\gt2.$$</p>`
                },
                {
                    subtitle: "Schema dei segni e restrizione al dominio positivo",
                    content: `<p>Combiniamo i segni del numeratore e del denominatore per la frazione:</p><p>$$R(x)=\\frac{x^2-3x-1}{(x-1)(x-2)}.$$</p><figure class="figura" data-id="analisi1_lez31a_s1"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez31a_s1-figure_1">
  <g id="analisi1_lez31a_s1-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez31a_s1-axes_1">
   <g id="analisi1_lez31a_s1-line2d_1">
    <path d="M 275.508966 86.583333 
L 275.508966 301.583333 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke: currentColor; stroke-opacity: 0.75; stroke-width: 0.9; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_2">
    <path d="M 360.253793 86.583333 
L 360.253793 301.583333 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke: currentColor; stroke-opacity: 0.75; stroke-width: 0.9; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_3">
    <path d="M 444.998621 86.583333 
L 444.998621 301.583333 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke: currentColor; stroke-opacity: 0.75; stroke-width: 0.9; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_4">
    <path d="M 529.743448 86.583333 
L 529.743448 301.583333 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke: currentColor; stroke-opacity: 0.75; stroke-width: 0.9; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_5">
    <path d="M 190.764138 176.166667 
L 275.508966 176.166667 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke: currentColor; stroke-width: 1.6"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_6">
    <path d="M 275.508966 176.166667 
L 360.253793 176.166667 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke-dasharray: 6.4,4.8; stroke-dashoffset: 0; stroke: currentColor; stroke-width: 1.6"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_7">
    <path d="M 360.253793 176.166667 
L 444.998621 176.166667 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke-dasharray: 6.4,4.8; stroke-dashoffset: 0; stroke: currentColor; stroke-width: 1.6"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_8">
    <path d="M 444.998621 176.166667 
L 529.743448 176.166667 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke-dasharray: 6.4,4.8; stroke-dashoffset: 0; stroke: currentColor; stroke-width: 1.6"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_9">
    <path d="M 529.743448 176.166667 
L 614.488276 176.166667 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke: currentColor; stroke-width: 1.6"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_10">
    <path d="M 190.764138 247.833333 
L 275.508966 247.833333 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke: currentColor; stroke-width: 1.6"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_11">
    <path d="M 275.508966 247.833333 
L 360.253793 247.833333 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke: currentColor; stroke-width: 1.6"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_12">
    <path d="M 360.253793 247.833333 
L 444.998621 247.833333 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke-dasharray: 6.4,4.8; stroke-dashoffset: 0; stroke: currentColor; stroke-width: 1.6"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_13">
    <path d="M 444.998621 247.833333 
L 529.743448 247.833333 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke: currentColor; stroke-width: 1.6"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_14">
    <path d="M 529.743448 247.833333 
L 614.488276 247.833333 
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke: currentColor; stroke-width: 1.6"/>
   </g>
   <g id="analisi1_lez31a_s1-patch_2">
    <path d="M 192.765668 86.583333 
Q 406.864801 86.583333 619.734096 86.583333 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round"/>
    <path d="M 615.734096 84.583333 
L 619.734096 86.583333 
L 615.734096 88.583333 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round"/>
   </g>
   <g id="analisi1_lez31a_s1-text_1">
    <g style="fill: currentColor" transform="translate(256.698966 68.18) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez31a_s1-DejaVuSans-16" d="M 2597 2516 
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
      <path id="analisi1_lez31a_s1-DejaVuSans-15" d="M 1228 531 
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
      <path id="analisi1_lez31a_s1-DejaVuSans-c9c" d="M 678 2272 
L 4684 2272 
L 4684 1741 
L 678 1741 
L 678 2272 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_s1-STIXSizeOneSym-Regular-26" d="M 6970 9933 
L 3373 -1888 
L 3104 -1888 
L 1626 2918 
Q 1555 3149 1465 3251 
Q 1376 3354 1229 3354 
Q 1011 3354 794 3181 
L 717 3309 
L 1766 4115 
L 1926 4115 
L 3379 -602 
L 3405 -602 
L 6605 9933 
L 6970 9933 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_s1-DejaVuSans-14" d="M 794 531 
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
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-16" transform="translate(6.25 35.99375) scale(0.7)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-15" transform="translate(6.25 -35.704687) scale(0.7)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-c9c" transform="translate(76.518555 0.623438)"/>
     <use xlink:href="#analisi1_lez31a_s1-STIXSizeOneSym-Regular-26" transform="translate(186.040039 46.942188) scale(0.405101)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-14" transform="translate(237.600226 35.671875) scale(0.7)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-16" transform="translate(282.136359 35.671875) scale(0.7)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-15" transform="translate(238.040039 -35.704687) scale(0.7)"/>
     <path d="M 6.25 22.498438 
L 6.25 28.748438 
L 50.786133 28.748438 
L 50.786133 22.498438 
L 6.25 22.498438 
z
"/>
     <path d="M 228.850226 109.625 
L 228.850226 114 
L 335.422491 114 
L 335.422491 109.625 
L 228.850226 109.625 
z
"/>
     <path d="M 186.040039 22.498438 
L 186.040039 28.748438 
L 335.422491 28.748438 
L 335.422491 22.498438 
L 186.040039 22.498438 
z
"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-text_2">
    <!-- 1 -->
    <g style="fill: currentColor" transform="translate(356.754418 69.607422) scale(0.11 -0.11)">
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-14"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-text_3">
    <!-- 2 -->
    <g style="fill: currentColor" transform="translate(441.499246 69.607422) scale(0.11 -0.11)">
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-15"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-text_4">
    <g style="fill: currentColor" transform="translate(510.933448 68.18) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez31a_s1-DejaVuSans-e" d="M 2944 4013 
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
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-16" transform="translate(6.25 35.99375) scale(0.7)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-15" transform="translate(6.25 -35.704687) scale(0.7)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-e" transform="translate(76.518555 0.623438)"/>
     <use xlink:href="#analisi1_lez31a_s1-STIXSizeOneSym-Regular-26" transform="translate(186.040039 46.942188) scale(0.405101)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-14" transform="translate(237.600226 35.671875) scale(0.7)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-16" transform="translate(282.136359 35.671875) scale(0.7)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-15" transform="translate(238.040039 -35.704687) scale(0.7)"/>
     <path d="M 6.25 22.498438 
L 6.25 28.748438 
L 50.786133 28.748438 
L 50.786133 22.498438 
L 6.25 22.498438 
z
"/>
     <path d="M 228.850226 109.625 
L 228.850226 114 
L 335.422491 114 
L 335.422491 109.625 
L 228.850226 109.625 
z
"/>
     <path d="M 186.040039 22.498438 
L 186.040039 28.748438 
L 335.422491 28.748438 
L 335.422491 22.498438 
L 186.040039 22.498438 
z
"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-text_5">
    <g style="fill: currentColor" transform="translate(72.997931 180.015378) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez31a_s1-DejaVuSans-Oblique-31" d="M 1081 4666 
L 1931 4666 
L 3219 666 
L 4000 4666 
L 4616 4666 
L 3706 0 
L 2853 0 
L 1569 4025 
L 788 0 
L 172 0 
L 1081 4666 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_s1-DejaVuSans-b" d="M 1984 4856 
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
      <path id="analisi1_lez31a_s1-DejaVuSans-Oblique-5b" d="M 3841 3500 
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
      <path id="analisi1_lez31a_s1-DejaVuSans-c" d="M 513 4856 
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
      <path id="analisi1_lez31a_s1-DejaVuSans-20" d="M 678 2906 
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
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-Oblique-31" transform="translate(0 0.746875)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-b" transform="translate(74.804688 0.746875)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-Oblique-5b" transform="translate(113.818359 0.746875)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-c" transform="translate(172.998047 0.746875)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-20" transform="translate(231.494141 0.746875)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-Oblique-5b" transform="translate(334.765625 0.746875)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-15" transform="translate(398.411458 42.046875) scale(0.7)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-c9c" transform="translate(465.164388 0.746875)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-16" transform="translate(568.435872 0.746875)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-Oblique-5b" transform="translate(632.058919 0.746875)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-c9c" transform="translate(710.721029 0.746875)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-14" transform="translate(813.992513 0.746875)"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-text_6">
    <g style="fill: currentColor" transform="translate(61.227931 250.692044) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez31a_s1-DejaVuSans-Oblique-27" d="M 1081 4666 
L 2438 4666 
Q 3519 4666 4070 4208 
Q 4622 3750 4622 2847 
Q 4622 2250 4412 1698 
Q 4203 1147 3834 769 
Q 3463 381 2891 190 
Q 2319 0 1538 0 
L 172 0 
L 1081 4666 
z
M 1613 4147 
L 909 519 
L 1734 519 
Q 2794 519 3375 1128 
Q 3956 1738 3956 2847 
Q 3956 3519 3581 3833 
Q 3206 4147 2406 4147 
L 1613 4147 
z
" transform="scale(0.015625)"/>
     </defs>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-Oblique-27" transform="translate(0 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-b" transform="translate(77.001953 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-Oblique-5b" transform="translate(116.015625 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-c" transform="translate(175.195312 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-20" transform="translate(233.691406 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-b" transform="translate(336.962891 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-Oblique-5b" transform="translate(375.976562 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-c9c" transform="translate(454.638672 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-14" transform="translate(557.910156 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-c" transform="translate(621.533203 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-b" transform="translate(660.546875 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-Oblique-5b" transform="translate(699.560547 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-c9c" transform="translate(778.222656 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-15" transform="translate(881.494141 0.125)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-c" transform="translate(945.117188 0.125)"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-text_7">
    <!-- R(x) -->
    <g style="fill: currentColor" transform="translate(146.840587 336.690755) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez31a_s1-DejaVuSans-35" d="M 2841 2188 
Q 3044 2119 3236 1894 
Q 3428 1669 3622 1275 
L 4263 0 
L 3584 0 
L 2988 1197 
Q 2756 1666 2539 1819 
Q 2322 1972 1947 1972 
L 1259 1972 
L 1259 0 
L 628 0 
L 628 4666 
L 2053 4666 
Q 2853 4666 3247 4331 
Q 3641 3997 3641 3322 
Q 3641 2881 3436 2590 
Q 3231 2300 2841 2188 
z
M 1259 4147 
L 1259 2491 
L 2053 2491 
Q 2509 2491 2742 2702 
Q 2975 2913 2975 3322 
Q 2975 3731 2742 3939 
Q 2509 4147 2053 4147 
L 1259 4147 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_s1-DejaVuSans-5b" d="M 3513 3500 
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
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-35"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-b" transform="translate(69.484375 0)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-5b" transform="translate(108.5 0)"/>
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-c" transform="translate(167.6875 0)"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-text_8">
    <!-- + -->
    <g style="fill: #7c4dff" transform="translate(227.27077 337.470052) scale(0.14 -0.14)">
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-e"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-patch_3">
    <path d="M 233.136552 356.05 
C 237.856216 356.05 242.38321 353.709112 245.720517 349.542889 
C 249.057823 345.376666 250.932966 339.725262 250.932966 333.833333 
C 250.932966 327.941404 249.057823 322.290001 245.720517 318.123778 
C 242.38321 313.957555 237.856216 311.616667 233.136552 311.616667 
C 228.416888 311.616667 223.889893 313.957555 220.552587 318.123778 
C 217.21528 322.290001 215.340138 327.941404 215.340138 333.833333 
C 215.340138 339.725262 217.21528 345.376666 220.552587 349.542889 
C 223.889893 353.709112 228.416888 356.05 233.136552 356.05 
L 233.136552 356.05 
z
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke: #7c4dff; stroke-width: 1.6; stroke-linejoin: miter"/>
   </g>
   <g id="analisi1_lez31a_s1-text_9">
    <!-- − -->
    <g style="fill: currentColor" transform="translate(312.015598 337.470052) scale(0.14 -0.14)">
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-c9c"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-text_10">
    <!-- + -->
    <g style="fill: #7c4dff" transform="translate(396.760426 337.470052) scale(0.14 -0.14)">
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-e"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-patch_4">
    <path d="M 402.626207 356.05 
C 407.345871 356.05 411.872865 353.709112 415.210172 349.542889 
C 418.547478 345.376666 420.422621 339.725262 420.422621 333.833333 
C 420.422621 327.941404 418.547478 322.290001 415.210172 318.123778 
C 411.872865 313.957555 407.345871 311.616667 402.626207 311.616667 
C 397.906543 311.616667 393.379549 313.957555 390.042242 318.123778 
C 386.704936 322.290001 384.829793 327.941404 384.829793 333.833333 
C 384.829793 339.725262 386.704936 345.376666 390.042242 349.542889 
C 393.379549 353.709112 397.906543 356.05 402.626207 356.05 
L 402.626207 356.05 
z
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke: #7c4dff; stroke-width: 1.6; stroke-linejoin: miter"/>
   </g>
   <g id="analisi1_lez31a_s1-text_11">
    <!-- − -->
    <g style="fill: currentColor" transform="translate(481.505253 337.470052) scale(0.14 -0.14)">
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-c9c"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-text_12">
    <!-- + -->
    <g style="fill: #7c4dff" transform="translate(566.250081 337.470052) scale(0.14 -0.14)">
     <use xlink:href="#analisi1_lez31a_s1-DejaVuSans-e"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-patch_5">
    <path d="M 572.115862 356.05 
C 576.835526 356.05 581.36252 353.709112 584.699827 349.542889 
C 588.037133 345.376666 589.912276 339.725262 589.912276 333.833333 
C 589.912276 327.941404 588.037133 322.290001 584.699827 318.123778 
C 581.36252 313.957555 576.835526 311.616667 572.115862 311.616667 
C 567.396198 311.616667 562.869204 313.957555 559.531897 318.123778 
C 556.194591 322.290001 554.319448 327.941404 554.319448 333.833333 
C 554.319448 339.725262 556.194591 345.376666 559.531897 349.542889 
C 562.869204 353.709112 567.396198 356.05 572.115862 356.05 
L 572.115862 356.05 
z
" clip-path="url(#analisi1_lez31a_s1-p696d8a5660)" style="fill: none; stroke: #7c4dff; stroke-width: 1.6; stroke-linejoin: miter"/>
   </g>
   <g id="analisi1_lez31a_s1-line2d_15">
    <defs>
     <path id="analisi1_lez31a_s1-m8763f2f7a2" d="M 0 3.25 
C 0.86191 3.25 1.688635 2.907559 2.298097 2.298097 
C 2.907559 1.688635 3.25 0.86191 3.25 0 
C 3.25 -0.86191 2.907559 -1.688635 2.298097 -2.298097 
C 1.688635 -2.907559 0.86191 -3.25 0 -3.25 
C -0.86191 -3.25 -1.688635 -2.907559 -2.298097 -2.298097 
C -2.907559 -1.688635 -3.25 -0.86191 -3.25 0 
C -3.25 0.86191 -2.907559 1.688635 -2.298097 2.298097 
C -1.688635 2.907559 -0.86191 3.25 0 3.25 
z
" style="stroke: currentColor"/>
    </defs>
    <g clip-path="url(#analisi1_lez31a_s1-p696d8a5660)">
     <use xlink:href="#analisi1_lez31a_s1-m8763f2f7a2" x="275.508966" y="176.166667" style="fill: currentColor; stroke: currentColor"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-line2d_16">
    <g clip-path="url(#analisi1_lez31a_s1-p696d8a5660)">
     <use xlink:href="#analisi1_lez31a_s1-m8763f2f7a2" x="529.743448" y="176.166667" style="fill: currentColor; stroke: currentColor"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-line2d_17">
    <defs>
     <path id="analisi1_lez31a_s1-mcd0296e96f" d="M -4 4 
L 4 -4 
M -4 -4 
L 4 4 
" style="stroke: currentColor; stroke-width: 2"/>
    </defs>
    <g clip-path="url(#analisi1_lez31a_s1-p696d8a5660)">
     <use xlink:href="#analisi1_lez31a_s1-mcd0296e96f" x="360.253793" y="247.833333" style="fill: currentColor; stroke: currentColor; stroke-width: 2"/>
    </g>
   </g>
   <g id="analisi1_lez31a_s1-line2d_18">
    <g clip-path="url(#analisi1_lez31a_s1-p696d8a5660)">
     <use xlink:href="#analisi1_lez31a_s1-mcd0296e96f" x="444.998621" y="247.833333" style="fill: currentColor; stroke: currentColor; stroke-width: 2"/>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez31a_s1-p696d8a5660">
   <rect x="12.8" y="40" width="614.4" height="344"/>
  </clipPath>
 </defs>
</svg></figure><p><strong>Restringiamo ora il risultato agli $x\\gt0$ del dominio</strong>, dove $R(x)$ coincide con $f'(x)$.</p><ul><li><p>In $(0,1)$ il numeratore è negativo e il denominatore positivo: $f'(x)\\lt0$. In $x=0$ la derivata non esiste.</p></li><li><p>In $(1,2)$ numeratore e denominatore sono entrambi negativi: $f'(x)\\gt0$.</p></li><li><p>In $(2,+\\infty)$ il denominatore è sempre positivo. Per $x\\in\\left(2,\\frac{3+\\sqrt{13}}2\\right)$ il numeratore è negativo e $f'(x)\\lt0$; per $x\\gt\\frac{3+\\sqrt{13}}2$ il numeratore è positivo e $f'(x)\\gt0$.</p></li></ul>`
                }
            ]
        },
        {
            id: "s31-monotonia-estremi-f",
            type: "section",
            title: "Monotonia ed estremi di f",
            icon: "📈",
            content: `<p>Il segno della derivata determina gli intervalli di monotonia. Poniamo:</p><p>$$b=\\frac{3+\\sqrt{13}}2.$$</p>`,
            subsections: [
                {
                    subtitle: "Intervalli per x non negativo",
                    content: `<ul><li><p>$f$ è <strong>strettamente decrescente</strong> in $[0,1)$.</p></li><li><p>$f$ è <strong>strettamente crescente</strong> in $(1,2)$.</p></li><li><p>$f$ è <strong>strettamente decrescente</strong> in $(2,b]$.</p></li><li><p>$f$ è <strong>strettamente crescente</strong> in $[b,+\\infty)$.</p></li></ul><p>Di conseguenza, $x=b$ è un punto di <strong>minimo relativo</strong>.</p>`
                },
                {
                    subtitle: "Intervalli per x negativo",
                    content: `<p>Per $x\\lt0$:</p><p>$$f'(x)=-1-\\frac{3}{(x-1)(x-2)}\\lt0,$$</p><p>poiché $(x-1)(x-2)\\gt0$. La funzione è strettamente decrescente su $(-\\infty,0]$, includendo zero per continuità. Unendo questo risultato alla decrescenza su $[0,1)$, concludiamo che <strong>$f$ è strettamente decrescente su $(-\\infty,1)$</strong>.</p>`
                },
                {
                    subtitle: "Classificazione dei punti",
                    content: `<ul><li><p>In $x=b$ la funzione passa da decrescente a crescente: è un <strong>minimo relativo</strong>.</p></li><li><p>In $x=-b$ la derivata è negativa: il punto <strong>non è stazionario e non è un estremo locale</strong>.</p></li><li><p>In $x=0$ la funzione è continua e strettamente decrescente attraverso il punto. Le derivate laterali $f'_-(0)=-\\frac52$ e $f'_+(0)=-\\frac12$ sono diverse: è un <strong>punto angoloso senza massimo o minimo locale</strong>.</p></li></ul>`
                }
            ]
        },
        {
            id: "s31-riepilogo-f",
            type: "note_box",
            title: "Riepilogo di f: un solo minimo e un angolo senza estremo",
            icon: "📌",
            content: `<p>Per $f(x)=|x|+3\\log\\left(\\frac{|x-1|}{|x-2|}\\right)$, posto $b=\\frac{3+\\sqrt{13}}2$:</p><ul><li><p><strong>Decrescente</strong> su $(-\\infty,1)$ e $(2,b]$.</p></li><li><p><strong>Crescente</strong> su $(1,2)$ e $[b,+\\infty)$.</p></li><li><p><strong>Unico estremo locale:</strong> un minimo in $x=b$, con valore:</p><p>$$f(b)=b+3\\log\\left(\\frac{1+\\sqrt{13}}{\\sqrt{13}-1}\\right).$$</p></li><li><p><strong>In zero:</strong> punto angoloso senza estremo, con:</p><p>$$f'_-(0)=-\\frac52,\\qquad f'_+(0)=-\\frac12.$$</p></li><li><p>Il punto $x=-b$ non è stazionario e non è un estremo locale.</p></li></ul>`
        },
        {
            id: "s31-grafico-f",
            type: "section",
            title: "Grafico qualitativo di f",
            icon: "📉",
            content: `<p>Raccogliamo le informazioni sulla funzione:</p><p>$$f(x)=|x|+3\\log\\left(\\frac{|x-1|}{|x-2|}\\right).$$</p><ul><li><p><strong>Dominio:</strong> $\\mathbb{R}\\setminus\\{1,2\\}$.</p></li><li><p><strong>Simmetrie:</strong> la funzione non è né pari né dispari.</p></li><li><p><strong>Asintoti verticali:</strong> $x=1$ e $x=2$, con:</p><p>$$\\lim_{x\\to1^-}f(x)=\\lim_{x\\to1^+}f(x)=-\\infty,$$</p><p>$$\\lim_{x\\to2^-}f(x)=\\lim_{x\\to2^+}f(x)=+\\infty.$$</p></li><li><p><strong>Asintoti obliqui:</strong> $y=x$ per $x\\to+\\infty$ e $y=-x$ per $x\\to-\\infty$.</p></li><li><p><strong>Monotonia:</strong> decrescente su $(-\\infty,1)$ e $(2,b]$; crescente su $(1,2)$ e $[b,+\\infty)$, con $b=\\frac{3+\\sqrt{13}}2$.</p></li><li><p><strong>Estremi:</strong> unico minimo locale in $x=b$; punto angoloso senza estremo in zero.</p></li></ul><p>Grafico di $f(x)=|x|+3\\log\\left(\\frac{|x-1|}{|x-2|}\\right)$:</p><figure class="figura" data-id="analisi1_lez31a_g1"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez31a_g1-figure_1">
  <g id="analisi1_lez31a_g1-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez31a_g1-axes_1">
   <g id="analisi1_lez31a_g1-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez31a_g1-matplotlib.axis_1">
    <g id="analisi1_lez31a_g1-xtick_1">
     <g id="analisi1_lez31a_g1-line2d_1">
      <path d="M 85.485714 364 
L 85.485714 24 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_2">
      <defs>
       <path id="analisi1_lez31a_g1-m88a9dc0e14" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez31a_g1-m88a9dc0e14" x="85.485714" y="212.888889" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_1">
      <!-- -6 -->
      <g style="fill: currentColor" transform="translate(80.002042 227.746311) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_g1-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez31a_g1-DejaVuSans-19" d="M 2113 2584 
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
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-19" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-xtick_2">
     <g id="analisi1_lez31a_g1-line2d_3">
      <path d="M 166.857143 364 
L 166.857143 24 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-m88a9dc0e14" x="166.857143" y="212.888889" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_2">
      <!-- -4 -->
      <g style="fill: currentColor" transform="translate(161.373471 227.746311) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_g1-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-17" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-xtick_3">
     <g id="analisi1_lez31a_g1-line2d_5">
      <path d="M 248.228571 364 
L 248.228571 24 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-m88a9dc0e14" x="248.228571" y="212.888889" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_3">
      <!-- -2 -->
      <g style="fill: currentColor" transform="translate(242.7449 227.746311) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_g1-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-15" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-xtick_4">
     <g id="analisi1_lez31a_g1-line2d_7">
      <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-m88a9dc0e14" x="329.6" y="212.888889" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_4">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(326.100625 227.746311) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_g1-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-xtick_5">
     <g id="analisi1_lez31a_g1-line2d_9">
      <path d="M 370.285714 364 
L 370.285714 24 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-m88a9dc0e14" x="370.285714" y="212.888889" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_5">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(366.786339 227.746311) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_g1-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-xtick_6">
     <g id="analisi1_lez31a_g1-line2d_11">
      <path d="M 410.971429 364 
L 410.971429 24 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-m88a9dc0e14" x="410.971429" y="212.888889" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_6">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(407.472054 227.746311) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-xtick_7">
     <g id="analisi1_lez31a_g1-line2d_13">
      <path d="M 463.975786 364 
L 463.975786 24 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-m88a9dc0e14" x="463.975786" y="212.888889" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_7">
      <!-- 3.3 -->
      <g style="fill: currentColor" transform="translate(455.229067 227.746311) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_g1-DejaVuSans-16" d="M 2597 2516 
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
        <path id="analisi1_lez31a_g1-DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-16"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-16" transform="translate(95.40625 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-xtick_8">
     <g id="analisi1_lez31a_g1-line2d_15">
      <path d="M 492.342857 364 
L 492.342857 24 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-m88a9dc0e14" x="492.342857" y="212.888889" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_8">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(488.843482 227.746311) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-xtick_9">
     <g id="analisi1_lez31a_g1-line2d_17">
      <path d="M 573.714286 364 
L 573.714286 24 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-m88a9dc0e14" x="573.714286" y="212.888889" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_9">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(570.214911 227.746311) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-19"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez31a_g1-matplotlib.axis_2">
    <g id="analisi1_lez31a_g1-ytick_1">
     <g id="analisi1_lez31a_g1-line2d_19">
      <path d="M 44.8 326.222222 
L 614.4 326.222222 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_20">
      <defs>
       <path id="analisi1_lez31a_g1-mde90160f14" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez31a_g1-mde90160f14" x="329.6" y="326.222222" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_10">
      <!-- -6 -->
      <g style="fill: currentColor" transform="translate(312.132656 330.400933) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-19" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-ytick_2">
     <g id="analisi1_lez31a_g1-line2d_21">
      <path d="M 44.8 269.555556 
L 614.4 269.555556 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_22">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-mde90160f14" x="329.6" y="269.555556" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_11">
      <!-- -3 -->
      <g style="fill: currentColor" transform="translate(312.132656 273.734266) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-16" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-ytick_3">
     <g id="analisi1_lez31a_g1-line2d_23">
      <path d="M 44.8 252.167229 
L 614.4 252.167229 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_24">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-mde90160f14" x="329.6" y="252.167229" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_12">
      <!-- -2.08 -->
      <g style="fill: currentColor" transform="translate(294.639219 256.34594) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_g1-DejaVuSans-1b" d="M 2034 2216 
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
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-15" transform="translate(36.078125 0)"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-11" transform="translate(99.703125 0)"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-13" transform="translate(131.484375 0)"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-1b" transform="translate(195.109375 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-ytick_4">
     <g id="analisi1_lez31a_g1-line2d_25">
      <path d="M 44.8 212.888889 
L 614.4 212.888889 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_26">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-mde90160f14" x="329.6" y="212.888889" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_13">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(316.10125 217.0676) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-ytick_5">
     <g id="analisi1_lez31a_g1-line2d_27">
      <path d="M 44.8 156.222222 
L 614.4 156.222222 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_28">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-mde90160f14" x="329.6" y="156.222222" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_14">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(316.10125 160.400933) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-ytick_6">
     <g id="analisi1_lez31a_g1-line2d_29">
      <path d="M 44.8 118.224768 
L 614.4 118.224768 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_30">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-mde90160f14" x="329.6" y="118.224768" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_15">
      <!-- 5.01 -->
      <g style="fill: currentColor" transform="translate(298.607813 122.403479) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_g1-DejaVuSans-18" d="M 691 4666 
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
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-18"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-13" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-14" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-ytick_7">
     <g id="analisi1_lez31a_g1-line2d_31">
      <path d="M 44.8 99.555556 
L 614.4 99.555556 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_32">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-mde90160f14" x="329.6" y="99.555556" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_16">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(316.10125 103.734266) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-19"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_g1-ytick_8">
     <g id="analisi1_lez31a_g1-line2d_33">
      <path d="M 44.8 42.888889 
L 614.4 42.888889 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_g1-line2d_34">
      <g>
       <use xlink:href="#analisi1_lez31a_g1-mde90160f14" x="329.6" y="42.888889" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_g1-text_17">
      <!-- 9 -->
      <g style="fill: currentColor" transform="translate(316.10125 47.0676) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_g1-DejaVuSans-1c" d="M 703 97 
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
       <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-1c"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez31a_g1-line2d_35">
    <defs>
     <path id="analisi1_lez31a_g1-m47a45e0be1" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez31a_g1-m47a45e0be1" x="614.4" y="212.888889" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez31a_g1-line2d_36">
    <defs>
     <path id="analisi1_lez31a_g1-m52062a84ad" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez31a_g1-m52062a84ad" x="329.6" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez31a_g1-line2d_37">
    <path d="M 44.8 87.341039 
L 88.505755 108.600295 
L 124.610509 126.403514 
L 154.53945 141.404436 
L 179.717765 154.269412 
L 201.09558 165.440258 
L 219.147957 175.118461 
L 234.825021 183.770926 
L 248.126772 191.354027 
L 260.003336 198.372417 
L 270.454712 204.801264 
L 279.480901 210.599701 
L 287.556964 216.035443 
L 295.157965 221.423526 
L 301.808841 226.412535 
L 307.984654 231.335595 
L 313.210342 235.775158 
L 317.960967 240.082389 
L 322.23653 244.231225 
L 326.512093 248.698819 
L 329.837531 252.223095 
L 332.687907 253.014132 
L 335.538282 254.056625 
L 337.913595 255.153241 
L 340.288907 256.495838 
L 342.66422 258.130843 
L 344.56447 259.688892 
L 346.464721 261.510659 
L 348.364971 263.644986 
L 350.265221 266.154524 
L 352.165471 269.121328 
L 353.590659 271.711379 
L 355.015847 274.680923 
L 356.441034 278.109486 
L 357.866222 282.103023 
L 359.29141 286.806904 
L 360.716597 292.427983 
L 362.141785 299.2746 
L 363.09191 304.749655 
L 364.042035 311.199604 
L 364.99216 318.953978 
L 365.942285 328.539756 
L 366.89241 340.878911 
L 367.842535 357.818224 
L 368.317598 369.222669 
L 368.792661 384.021799 
L 369.179682 401 
M 371.326498 401 
L 371.643036 384.134404 
L 372.593161 352.238557 
L 373.543286 330.835942 
L 374.493411 314.434868 
L 375.918599 294.984823 
L 377.343786 279.189861 
L 378.768974 265.651913 
L 380.669224 249.8694 
L 383.044537 232.467345 
L 385.894912 213.617268 
L 389.695413 190.191215 
L 395.871226 152.240225 
L 398.721601 133.076983 
L 400.621852 118.977048 
L 402.522102 103.156643 
L 403.947289 89.575251 
L 405.372477 73.713307 
L 406.322602 61.220122 
L 407.272727 46.348461 
L 408.222852 27.645816 
L 409.172977 1.76741 
L 409.244858 -1 
M 412.914605 -1 
L 413.44854 12.014188 
L 414.398666 28.736692 
L 415.348791 40.953903 
L 416.298916 50.461663 
L 417.249041 58.161931 
L 418.199166 64.572223 
L 419.624354 72.447968 
L 421.049541 78.812524 
L 422.474729 84.07706 
L 423.899917 88.507311 
L 425.325104 92.284785 
L 426.750292 95.538836 
L 428.17548 98.364808 
L 430.07573 101.589256 
L 431.97598 104.307536 
L 433.87623 106.613909 
L 435.77648 108.57953 
L 437.676731 110.259339 
L 440.052043 112.022195 
L 442.427356 113.471448 
L 444.802669 114.658122 
L 447.177982 115.622372 
L 450.028357 116.530637 
L 452.878732 117.208732 
L 456.20417 117.755148 
L 459.529608 118.079405 
L 463.330108 118.221881 
L 467.605671 118.139121 
L 472.356297 117.797294 
L 477.581985 117.17152 
L 483.282736 116.244696 
L 489.458549 115.006129 
L 496.109425 113.450179 
L 503.710425 111.443384 
L 512.261551 108.951293 
L 521.762802 105.950219 
L 532.689241 102.260518 
L 545.040867 97.849321 
L 559.292744 92.514766 
L 575.444871 86.226682 
L 594.447373 78.58052 
L 614.4 70.335112 
L 614.4 70.335112 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_g1-line2d_38">
    <path d="M 370.285714 364 
L 370.285714 24 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31a_g1-line2d_39">
    <path d="M 410.971429 364 
L 410.971429 24 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31a_g1-line2d_40">
    <path d="M 44.8 345.111111 
L 614.4 80.666667 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31a_g1-line2d_41">
    <path d="M 44.8 80.666667 
L 614.4 345.111111 
" clip-path="url(#analisi1_lez31a_g1-pce3abd9808)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31a_g1-patch_3">
    <path d="M 329.6 364 
L 329.6 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_g1-patch_4">
    <path d="M 44.8 212.888889 
L 614.4 212.888889 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_g1-text_18">
    <!-- Punto angoloso -->
    <g style="fill: currentColor" transform="translate(335.6 246.167229) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez31a_g1-DejaVuSans-33" d="M 1259 4147 
L 1259 2394 
L 2053 2394 
Q 2494 2394 2734 2622 
Q 2975 2850 2975 3272 
Q 2975 3691 2734 3919 
Q 2494 4147 2053 4147 
L 1259 4147 
z
M 628 4666 
L 2053 4666 
Q 2838 4666 3239 4311 
Q 3641 3956 3641 3272 
Q 3641 2581 3239 2228 
Q 2838 1875 2053 1875 
L 1259 1875 
L 1259 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_g1-DejaVuSans-58" d="M 544 1381 
L 544 3500 
L 1119 3500 
L 1119 1403 
Q 1119 906 1312 657 
Q 1506 409 1894 409 
Q 2359 409 2629 706 
Q 2900 1003 2900 1516 
L 2900 3500 
L 3475 3500 
L 3475 0 
L 2900 0 
L 2900 538 
Q 2691 219 2414 64 
Q 2138 -91 1772 -91 
Q 1169 -91 856 284 
Q 544 659 544 1381 
z
M 1991 3584 
L 1991 3584 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_g1-DejaVuSans-51" d="M 3513 2113 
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
      <path id="analisi1_lez31a_g1-DejaVuSans-57" d="M 1172 4494 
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
      <path id="analisi1_lez31a_g1-DejaVuSans-52" d="M 1959 3097 
Q 1497 3097 1228 2736 
Q 959 2375 959 1747 
Q 959 1119 1226 758 
Q 1494 397 1959 397 
Q 2419 397 2687 759 
Q 2956 1122 2956 1747 
Q 2956 2369 2687 2733 
Q 2419 3097 1959 3097 
z
M 1959 3584 
Q 2709 3584 3137 3096 
Q 3566 2609 3566 1747 
Q 3566 888 3137 398 
Q 2709 -91 1959 -91 
Q 1206 -91 779 398 
Q 353 888 353 1747 
Q 353 2609 779 3096 
Q 1206 3584 1959 3584 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_g1-DejaVuSans-3" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_g1-DejaVuSans-44" d="M 2194 1759 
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
      <path id="analisi1_lez31a_g1-DejaVuSans-4a" d="M 2906 1791 
Q 2906 2416 2648 2759 
Q 2391 3103 1925 3103 
Q 1463 3103 1205 2759 
Q 947 2416 947 1791 
Q 947 1169 1205 825 
Q 1463 481 1925 481 
Q 2391 481 2648 825 
Q 2906 1169 2906 1791 
z
M 3481 434 
Q 3481 -459 3084 -895 
Q 2688 -1331 1869 -1331 
Q 1566 -1331 1297 -1286 
Q 1028 -1241 775 -1147 
L 775 -588 
Q 1028 -725 1275 -790 
Q 1522 -856 1778 -856 
Q 2344 -856 2625 -561 
Q 2906 -266 2906 331 
L 2906 616 
Q 2728 306 2450 153 
Q 2172 0 1784 0 
Q 1141 0 747 490 
Q 353 981 353 1791 
Q 353 2603 747 3093 
Q 1141 3584 1784 3584 
Q 2172 3584 2450 3431 
Q 2728 3278 2906 2969 
L 2906 3500 
L 3481 3500 
L 3481 434 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_g1-DejaVuSans-4f" d="M 603 4863 
L 1178 4863 
L 1178 0 
L 603 0 
L 603 4863 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_g1-DejaVuSans-56" d="M 2834 3397 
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
     </defs>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-33"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-58" transform="translate(58.546875 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-51" transform="translate(121.921875 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-57" transform="translate(185.296875 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-52" transform="translate(224.5 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-3" transform="translate(285.6875 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-44" transform="translate(317.46875 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-51" transform="translate(378.75 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-4a" transform="translate(442.125 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-52" transform="translate(505.609375 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-4f" transform="translate(566.796875 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-52" transform="translate(594.578125 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-56" transform="translate(655.765625 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-52" transform="translate(707.859375 0)"/>
    </g>
   </g>
   <g id="analisi1_lez31a_g1-text_19">
    <!-- Minimo locale -->
    <g style="fill: currentColor" transform="translate(469.975786 112.224768) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez31a_g1-DejaVuSans-30" d="M 628 4666 
L 1569 4666 
L 2759 1491 
L 3956 4666 
L 4897 4666 
L 4897 0 
L 4281 0 
L 4281 4097 
L 3078 897 
L 2444 897 
L 1241 4097 
L 1241 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_g1-DejaVuSans-4c" d="M 603 3500 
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
      <path id="analisi1_lez31a_g1-DejaVuSans-50" d="M 3328 2828 
Q 3544 3216 3844 3400 
Q 4144 3584 4550 3584 
Q 5097 3584 5394 3201 
Q 5691 2819 5691 2113 
L 5691 0 
L 5113 0 
L 5113 2094 
Q 5113 2597 4934 2840 
Q 4756 3084 4391 3084 
Q 3944 3084 3684 2787 
Q 3425 2491 3425 1978 
L 3425 0 
L 2847 0 
L 2847 2094 
Q 2847 2600 2669 2842 
Q 2491 3084 2119 3084 
Q 1678 3084 1418 2786 
Q 1159 2488 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1356 3278 1631 3431 
Q 1906 3584 2284 3584 
Q 2666 3584 2933 3390 
Q 3200 3197 3328 2828 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_g1-DejaVuSans-46" d="M 3122 3366 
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
      <path id="analisi1_lez31a_g1-DejaVuSans-48" d="M 3597 1894 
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
     </defs>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-30"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-4c" transform="translate(86.28125 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-51" transform="translate(114.0625 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-4c" transform="translate(177.4375 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-50" transform="translate(205.21875 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-52" transform="translate(302.625 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-3" transform="translate(363.8125 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-4f" transform="translate(395.59375 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-52" transform="translate(423.375 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-46" transform="translate(484.5625 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-44" transform="translate(539.546875 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-4f" transform="translate(600.828125 0)"/>
     <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-48" transform="translate(628.609375 0)"/>
    </g>
   </g>
   <g id="analisi1_lez31a_g1-line2d_42">
    <defs>
     <path id="analisi1_lez31a_g1-m6ad213c20c" d="M 0 2.75 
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
    <g clip-path="url(#analisi1_lez31a_g1-pce3abd9808)">
     <use xlink:href="#analisi1_lez31a_g1-m6ad213c20c" x="329.6" y="252.167229" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez31a_g1-line2d_43">
    <g clip-path="url(#analisi1_lez31a_g1-pce3abd9808)">
     <use xlink:href="#analisi1_lez31a_g1-m6ad213c20c" x="463.975786" y="118.224768" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez31a_g1-legend_1">
    <g id="analisi1_lez31a_g1-line2d_44">
     <path d="M 554.733594 38.408281 
L 565.733594 38.408281 
L 576.733594 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez31a_g1-text_20">
     <!-- f(x) -->
     <g style="fill: currentColor" transform="translate(585.533594 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez31a_g1-DejaVuSans-49" d="M 2375 4863 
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
       <path id="analisi1_lez31a_g1-DejaVuSans-b" d="M 1984 4856 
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
       <path id="analisi1_lez31a_g1-DejaVuSans-5b" d="M 3513 3500 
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
       <path id="analisi1_lez31a_g1-DejaVuSans-c" d="M 513 4856 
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
      <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-49"/>
      <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-b" transform="translate(35.203125 0)"/>
      <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-5b" transform="translate(74.21875 0)"/>
      <use xlink:href="#analisi1_lez31a_g1-DejaVuSans-c" transform="translate(133.40625 0)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez31a_g1-pce3abd9808">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>`
        },
        {
            id: "s31-esercizio-funzione-pari",
            type: "esercizio_svolto",
            title: "Esercizio svolto — Studio della funzione pari con valore assoluto e logaritmo",
            icon: "✎",
            source: "docente",
            content: `<p>Studiare monotonia, estremi, derivabilità e convessità della funzione pari:</p><p>$$g(x)=|x|+3\\log\\left(\\frac{|x|-1}{|x|-2}\\right).$$</p><blockquote><p><strong>Nota sulla funzione in esame.</strong> A questo punto della lezione, il professore prosegue l'analisi assumendo che la funzione sia pari. Questa proprietà non è verificata dalla funzione $f(x)=|x|+3\\log\\left(\\frac{|x-1|}{|x-2|}\\right)$ analizzata in precedenza. La trattazione seguente riguarda quindi la diversa funzione $g$.</p></blockquote>`,
            steps: [
                `<p><strong>1. Dominio e confronto con f.</strong> L'argomento del logaritmo deve essere strettamente positivo:</p><p>$$\\frac{|x|-1}{|x|-2}\\gt0\\quad\\Longleftrightarrow\\quad |x|\\lt1\\ \\text{oppure}\\ |x|\\gt2.$$</p><p>Pertanto:</p><p>$$D_g=(-\\infty,-2)\\cup(-1,1)\\cup(2,+\\infty).$$</p><p>Per $x\\in[0,1)\\cup(2,+\\infty)$, $g$ coincide con la funzione originaria e si scrive:</p><p>$$g(x)=x+3\\log\\left(\\frac{x-1}{x-2}\\right).$$</p><p><strong>Il confronto vale soltanto su questi intervalli:</strong> $f$ è definita anche in $(1,2)$, mentre $g$ non lo è. Manteniamo la notazione $g$ per distinguere le due funzioni.</p><p>Poiché $g$ è pari, il comportamento per $x\\lt0$ si deduce per simmetria da quello per $x\\ge0$ nel dominio. Se $x_0\\gt0$ è un massimo o minimo relativo, anche $-x_0$ è un punto dello stesso tipo. Poniamo:</p><p>$$a=\\frac{3+\\sqrt{13}}2.$$</p><p>Il minimo sul semiasse positivo è in $x=a$; il suo simmetrico è $x=-a$.</p>`,

                `<p><strong>2. Derivata e monotonia sul semiasse positivo.</strong> Per $x\\in(0,1)\\cup(2,+\\infty)$:</p><p>$$g'(x)=1-\\frac{3}{(x-1)(x-2)}=\\frac{x^2-3x-1}{(x-1)(x-2)}.$$</p><p>Il denominatore è positivo su entrambi gli intervalli. Gli zeri del numeratore sono:</p><p>$$\\frac{3-\\sqrt{13}}2\\lt0,\\qquad a=\\frac{3+\\sqrt{13}}2\\gt2.$$</p><p>La derivata è quindi negativa in $(0,1)$ e $(2,a)$, positiva in $(a,+\\infty)$.</p>`,

                `<p><strong>3. Monotonia per simmetria.</strong> Derivando $g(-x)=g(x)$ nei punti di derivabilità:</p><p>$$-g'(-x)=g'(x),\\qquad\\text{ossia}\\qquad g'(-x)=-g'(x).$$</p><p>La derivata è dispari: il suo segno cambia sul tratto riflesso. <strong>La simmetria conserva il tipo di estremo, ma inverte il verso di monotonia.</strong></p><p><strong>Riepilogo della monotonia:</strong></p><ul><li><p>$g$ è strettamente decrescente in $(2,a)$ e $(0,1)$, dove $g'\\lt0$, e in $(-\\infty,-a)$, riflesso di $(a,+\\infty)$.</p></li><li><p>$g$ è strettamente crescente in $(a,+\\infty)$, dove $g'\\gt0$, e in $(-a,-2)$ e $(-1,0)$, riflessi rispettivamente di $(2,a)$ e $(0,1)$.</p></li></ul><p>In forma compatta:</p><p>$$\\begin{aligned}g'(x)\\lt0&\\quad\\text{per }x\\in(-\\infty,-a)\\cup(0,1)\\cup(2,a),\\\\g'(x)\\gt0&\\quad\\text{per }x\\in(-a,-2)\\cup(-1,0)\\cup(a,+\\infty).\\end{aligned}$$</p>`,

                `<p><strong>4. Estremi relativi.</strong></p><ul><li><p>$x=a$ è un <strong>minimo relativo</strong>: la derivata passa da negativa in $(2,a)$ a positiva in $(a,+\\infty)$.</p></li><li><p>$x=-a$ è un <strong>minimo relativo</strong>: la derivata è negativa in $(-\\infty,-a)$ e positiva in $(-a,-2)$.</p></li><li><p>$x=0$ è un <strong>massimo relativo</strong>: la funzione è crescente in $(-1,0)$, decrescente in $(0,1)$ e continua in zero, come verifichiamo nel seguito.</p></li></ul><p>Per parità, i due minimi hanno la stessa ordinata:</p><p>$$g(-a)=g(a)=a+3\\log\\left(\\frac{a-1}{a-2}\\right).$$</p><p><strong>Osservazione:</strong> il massimo in zero non è stato trovato annullando la derivata. Emerge dal raccordo delle due espressioni determinate dal valore assoluto: occorre verificare separatamente la derivabilità.</p>`,

                `<p><strong>5. Continuità e definizione delle derivate laterali in zero.</strong></p><p>$$g'_+(0)=\\lim_{h\\to0^+}\\frac{g(h)-g(0)}h,\\qquad g'_-(0)=\\lim_{h\\to0^-}\\frac{g(h)-g(0)}h.$$</p><p>Verifichiamo prima valore e continuità:</p><p>$$g(0)=3\\log\\left(\\frac12\\right),$$</p><p>$$\\lim_{x\\to0}g(x)=0+3\\log\\left(\\frac{0-1}{0-2}\\right)=3\\log\\left(\\frac12\\right)=g(0).$$</p><p>Il passaggio al limite è lecito perché l'argomento del logaritmo è positivo in un intorno di zero e tende a $1/2$.</p><p>Possiamo calcolare le derivate laterali attraverso i limiti laterali di $g'$: $g$ è continua in zero e derivabile su $(-1,0)$ e $(0,1)$. Per il <strong>teorema di Lagrange</strong>, per ogni $h\\ne0$ sufficientemente vicino a zero esiste $c_h$ strettamente compreso tra $0$ e $h$ tale che:</p><p>$$\\frac{g(h)-g(0)}h=g'(c_h).$$</p><p>Poiché $c_h$ tende a zero dallo stesso lato di $h$, l'esistenza di un limite laterale finito di $g'$ consente di identificarlo con la corrispondente derivata laterale.</p>`,

                `<p><strong>6. Calcolo delle derivate laterali.</strong> Per $x\\in(0,1)$:</p><p>$$g'(x)=\\frac{x^2-3x-1}{(x-1)(x-2)}.$$</p><p>A destra:</p><p>$$\\lim_{x\\to0^+}g'(x)=\\lim_{x\\to0^+}\\frac{x^2-3x-1}{(x-1)(x-2)}=\\frac{0-0-1}{(0-1)(0-2)}=-\\frac12.$$</p><p>Per la conseguenza del teorema di Lagrange appena richiamata:</p><p>$$g'_+(0)=-\\frac12.$$</p><p>A sinistra sfruttiamo $g'(x)=-g'(-x)$. Ponendo $y=-x$, quando $x\\to0^-$ si ha $y\\to0^+$:</p><p>$$\\begin{aligned}\\lim_{x\\to0^-}g'(x)&=\\lim_{x\\to0^-}[-g'(-x)]\\\\&=-\\lim_{y\\to0^+}g'(y)=-\\left(-\\frac12\\right)=\\frac12.\\end{aligned}$$</p><p>Applicando lo stesso ragionamento basato su Lagrange a sinistra:</p><p>$$g'_-(0)=\\frac12.$$</p>`,

                `<p><strong>7. Calcolo alternativo della derivata a sinistra.</strong> Per $x\\in(-\\infty,-2)\\cup(-1,0)$:</p><p>$$g(x)=-x+3\\log\\left(\\frac{-x-1}{-x-2}\\right)=-x+3\\log\\left(\\frac{x+1}{x+2}\\right).$$</p><p>La derivata è:</p><p>$$\\begin{aligned}g'(x)&=-1+\\frac{3}{(x+1)(x+2)}\\\\&=\\frac{-(x^2+3x+2)+3}{x^2+3x+2}\\\\&=\\frac{-x^2-3x+1}{x^2+3x+2}.\\end{aligned}$$</p><p>Il limite per $x\\to0^-$ è $1/2$, in accordo con il calcolo per simmetria.</p>`,

                `<p><strong>8. Definizione e classificazione del punto angoloso.</strong> Sia $u$ definita in un intorno di $x_0$ e continua in $x_0$. Il punto $(x_0,u(x_0))$ è un <strong>punto angoloso</strong> se le derivate laterali $u'_-(x_0)$ e $u'_+(x_0)$ esistono, sono finite e sono diverse. La funzione non è allora derivabile in $x_0$.</p><p>Nel nostro caso:</p><p>$$g'_+(0)=-\\frac12\\ne\\frac12=g'_-(0).$$</p><p>Quindi $g$ non è derivabile in zero e:</p><p>$$\\left(0,3\\log\\left(\\frac12\\right)\\right)$$</p><p>è un <strong>punto angoloso e un massimo relativo</strong>.</p>`,

                `<p><strong>9. Derivata seconda e simmetria.</strong> Su un intervallo in cui la funzione è due volte derivabile, il segno della derivata seconda fornisce un criterio di convessità o concavità e permette di precisare la forma del grafico, anche vicino agli asintoti.</p><p>Poiché $g$ è pari, $g'$ è dispari e $g''$, dove esiste, è di nuovo <strong>pari</strong>:</p><p>$$g''(-x)=g''(x).$$</p><p>Calcoliamo quindi $g''$ sul semiasse positivo e deduciamo il segno sul semiasse negativo per simmetria. <strong>In zero non esistono né $g'$ né $g''$.</strong></p><p>Per $x\\in(0,1)\\cup(2,+\\infty)$:</p><p>$$g'(x)=\\frac{x^2-3x-1}{x^2-3x+2}.$$</p><p>Derivando il quoziente:</p><p>$$\\begin{aligned}g''(x)&=\\frac{d}{dx}\\left(\\frac{x^2-3x-1}{x^2-3x+2}\\right)\\\\&=\\frac{(2x-3)(x^2-3x+2)-(x^2-3x-1)(2x-3)}{(x^2-3x+2)^2}\\\\&=\\frac{(2x-3)\\left[(x^2-3x+2)-(x^2-3x-1)\\right]}{(x^2-3x+2)^2}\\\\&=\\frac{(2x-3)(2-(-1))}{(x^2-3x+2)^2}\\\\&=\\frac{3(2x-3)}{(x^2-3x+2)^2}.\\end{aligned}$$</p>`,

                `<p><strong>10. Segno della derivata seconda.</strong> Negli intervalli in cui usiamo questa formula, il denominatore:</p><p>$$(x^2-3x+2)^2=((x-1)(x-2))^2$$</p><p>è strettamente positivo. Il segno dipende quindi soltanto da $3(2x-3)$.</p><p>Per $x\\gt0$, restringiamo lo studio a $x\\in(0,1)\\cup(2,+\\infty)$. La condizione:</p><p>$$3(2x-3)\\ge0\\quad\\Longleftrightarrow\\quad x\\ge\\frac32$$</p><p>va intersecata con il dominio.</p><ul><li><p>In $(2,+\\infty)$ si ha $x\\gt2\\gt3/2$, dunque $g''(x)\\gt0$: $g$ è <strong>convessa</strong>.</p></li><li><p>In $(0,1)$ si ha $x\\lt1\\lt3/2$, dunque $g''(x)\\lt0$: $g$ è <strong>concava</strong>.</p></li></ul><p><strong>$x=3/2$ non appartiene al dominio</strong> e non individua un punto del grafico.</p><p>Poiché $g''$ è pari, il segno si conserva sugli intervalli riflessi:</p><ul><li><p>Su $(-\\infty,-2)$, riflesso di $(2,+\\infty)$, $g''\\gt0$ e $g$ è <strong>convessa</strong>.</p></li><li><p>Su $(-1,0)$, riflesso di $(0,1)$, $g''\\lt0$ e $g$ è <strong>concava</strong>.</p></li></ul>`,

                `<p><strong>11. Raccordo della concavità in zero.</strong> Il solo segno di $g''$ sui due lati non basta a concludere che $g$ sia concava su tutto $(-1,1)$: dobbiamo controllare il raccordo.</p><p>La funzione è continua in zero e:</p><p>$$g'_-(0)=\\frac12\\gt-\\frac12=g'_+(0).$$</p><p>La pendenza passa da $1/2$ a $-1/2$ con un salto verso il basso. Su ciascun lato $g''\\lt0$, quindi $g'$ è decrescente. Il criterio di raccordo per funzioni concave richiede continuità nel punto e pendenza sinistra non inferiore a quella destra. Quindi <strong>$g$ è concava su tutto $(-1,1)$, pur non essendo derivabile in zero</strong>.</p><p><strong>Riepilogo della convessità:</strong> $g$ è convessa su ciascuno degli intervalli $(-\\infty,-2)$ e $(2,+\\infty)$; è concava sull'intero $(-1,1)$, incluso il punto angoloso.</p><p><strong>Non ci sono punti di flesso.</strong> In zero la concavità non cambia; i rami convessi e il ramo concavo sono separati da intervalli esclusi dal dominio. Un cambiamento di concavità tra componenti distinte del dominio non individua un flesso.</p>`,

                `<p><strong>12. Grafico della funzione pari.</strong> Rappresentiamo:</p><p>$$g(x)=|x|+3\\log\\left(\\frac{|x|-1}{|x|-2}\\right).$$</p><figure class="figura" data-id="analisi1_lez31b_g2"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez31b_g2-figure_1">
  <g id="analisi1_lez31b_g2-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez31b_g2-axes_1">
   <g id="analisi1_lez31b_g2-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez31b_g2-matplotlib.axis_1">
    <g id="analisi1_lez31b_g2-xtick_1">
     <g id="analisi1_lez31b_g2-line2d_1">
      <path d="M 85.485714 364 
L 85.485714 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_2">
      <defs>
       <path id="analisi1_lez31b_g2-mcf6a21bbd2" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez31b_g2-mcf6a21bbd2" x="85.485714" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_1">
      <!-- -6 -->
      <g style="fill: currentColor" transform="translate(80.002042 265.524089) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_g2-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez31b_g2-DejaVuSans-19" d="M 2113 2584 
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
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-19" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-xtick_2">
     <g id="analisi1_lez31b_g2-line2d_3">
      <path d="M 166.857143 364 
L 166.857143 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-mcf6a21bbd2" x="166.857143" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_2">
      <!-- -4 -->
      <g style="fill: currentColor" transform="translate(161.373471 265.524089) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_g2-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-17" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-xtick_3">
     <g id="analisi1_lez31b_g2-line2d_5">
      <path d="M 195.224214 364 
L 195.224214 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-mcf6a21bbd2" x="195.224214" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_3">
      <!-- -3.3 -->
      <g style="fill: currentColor" transform="translate(184.493198 265.524089) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_g2-DejaVuSans-16" d="M 2597 2516 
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
        <path id="analisi1_lez31b_g2-DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-16" transform="translate(36.078125 0)"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-11" transform="translate(99.703125 0)"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-16" transform="translate(131.484375 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-xtick_4">
     <g id="analisi1_lez31b_g2-line2d_7">
      <path d="M 248.228571 364 
L 248.228571 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-mcf6a21bbd2" x="248.228571" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_4">
      <!-- -2 -->
      <g style="fill: currentColor" transform="translate(242.7449 265.524089) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_g2-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-15" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-xtick_5">
     <g id="analisi1_lez31b_g2-line2d_9">
      <path d="M 288.914286 364 
L 288.914286 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-mcf6a21bbd2" x="288.914286" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_5">
      <!-- -1 -->
      <g style="fill: currentColor" transform="translate(283.430614 265.524089) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_g2-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-14" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-xtick_6">
     <g id="analisi1_lez31b_g2-line2d_11">
      <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-mcf6a21bbd2" x="329.6" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_6">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(326.100625 265.524089) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_g2-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-xtick_7">
     <g id="analisi1_lez31b_g2-line2d_13">
      <path d="M 370.285714 364 
L 370.285714 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-mcf6a21bbd2" x="370.285714" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_7">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(366.786339 265.524089) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-xtick_8">
     <g id="analisi1_lez31b_g2-line2d_15">
      <path d="M 410.971429 364 
L 410.971429 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-mcf6a21bbd2" x="410.971429" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_8">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(407.472054 265.524089) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-xtick_9">
     <g id="analisi1_lez31b_g2-line2d_17">
      <path d="M 463.975786 364 
L 463.975786 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-mcf6a21bbd2" x="463.975786" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_9">
      <!-- 3.3 -->
      <g style="fill: currentColor" transform="translate(455.229067 265.524089) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-16"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-16" transform="translate(95.40625 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-xtick_10">
     <g id="analisi1_lez31b_g2-line2d_19">
      <path d="M 492.342857 364 
L 492.342857 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_20">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-mcf6a21bbd2" x="492.342857" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_10">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(488.843482 265.524089) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-17"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-xtick_11">
     <g id="analisi1_lez31b_g2-line2d_21">
      <path d="M 573.714286 364 
L 573.714286 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_22">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-mcf6a21bbd2" x="573.714286" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_11">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(570.214911 265.524089) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-19"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez31b_g2-matplotlib.axis_2">
    <g id="analisi1_lez31b_g2-ytick_1">
     <g id="analisi1_lez31b_g2-line2d_23">
      <path d="M 44.8 318.666667 
L 614.4 318.666667 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_24">
      <defs>
       <path id="analisi1_lez31b_g2-m2632da52fe" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez31b_g2-m2632da52fe" x="329.6" y="318.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_12">
      <!-- -3 -->
      <g style="fill: currentColor" transform="translate(312.132656 322.845378) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-16" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-ytick_2">
     <g id="analisi1_lez31b_g2-line2d_25">
      <path d="M 44.8 297.800675 
L 614.4 297.800675 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_26">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-m2632da52fe" x="329.6" y="297.800675" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_13">
      <!-- -2.08 -->
      <g style="fill: currentColor" transform="translate(294.639219 301.979386) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_g2-DejaVuSans-1b" d="M 2034 2216 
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
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-15" transform="translate(36.078125 0)"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-11" transform="translate(99.703125 0)"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-13" transform="translate(131.484375 0)"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-1b" transform="translate(195.109375 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-ytick_3">
     <g id="analisi1_lez31b_g2-line2d_27">
      <path d="M 44.8 250.666667 
L 614.4 250.666667 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_28">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-m2632da52fe" x="329.6" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_14">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(316.10125 254.845378) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-ytick_4">
     <g id="analisi1_lez31b_g2-line2d_29">
      <path d="M 44.8 182.666667 
L 614.4 182.666667 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_30">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-m2632da52fe" x="329.6" y="182.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_15">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(316.10125 186.845378) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-ytick_5">
     <g id="analisi1_lez31b_g2-line2d_31">
      <path d="M 44.8 137.069721 
L 614.4 137.069721 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_32">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-m2632da52fe" x="329.6" y="137.069721" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_16">
      <!-- 5.01 -->
      <g style="fill: currentColor" transform="translate(298.607813 141.248432) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_g2-DejaVuSans-18" d="M 691 4666 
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
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-18"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-13" transform="translate(95.40625 0)"/>
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-14" transform="translate(159.03125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-ytick_6">
     <g id="analisi1_lez31b_g2-line2d_33">
      <path d="M 44.8 114.666667 
L 614.4 114.666667 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_34">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-m2632da52fe" x="329.6" y="114.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_17">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(316.10125 118.845378) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-19"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_g2-ytick_7">
     <g id="analisi1_lez31b_g2-line2d_35">
      <path d="M 44.8 46.666667 
L 614.4 46.666667 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_g2-line2d_36">
      <g>
       <use xlink:href="#analisi1_lez31b_g2-m2632da52fe" x="329.6" y="46.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_g2-text_18">
      <!-- 9 -->
      <g style="fill: currentColor" transform="translate(316.10125 50.845378) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_g2-DejaVuSans-1c" d="M 703 97 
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
       <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-1c"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez31b_g2-line2d_37">
    <defs>
     <path id="analisi1_lez31b_g2-mc1c927225a" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez31b_g2-mc1c927225a" x="614.4" y="250.666667" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez31b_g2-line2d_38">
    <defs>
     <path id="analisi1_lez31b_g2-m03ad798471" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez31b_g2-m03ad798471" x="329.6" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez31b_g2-line2d_39">
    <path d="M 44.8 79.602134 
L 65.702752 89.961738 
L 83.755129 98.672018 
L 99.432193 105.999805 
L 113.209008 112.201352 
L 125.085571 117.316073 
L 135.536947 121.590283 
L 145.038198 125.242688 
L 153.589324 128.291026 
L 161.190325 130.76331 
L 167.841201 132.699699 
L 174.017014 134.264819 
L 179.242702 135.376169 
L 183.993328 136.182287 
L 188.743953 136.755002 
L 193.019516 137.031017 
L 196.820017 137.048247 
L 200.145455 136.85435 
L 203.470892 136.429917 
L 206.321268 135.850478 
L 209.171643 135.036764 
L 211.546956 134.149769 
L 213.922269 133.041164 
L 216.297581 131.674043 
L 218.672894 130.00238 
L 220.573144 128.407132 
L 222.473394 126.54267 
L 224.373645 124.362674 
L 226.273895 121.808781 
L 228.174145 118.806158 
L 230.074395 115.25683 
L 231.499583 112.158644 
L 232.924771 108.60704 
L 234.349958 104.507206 
L 235.775146 99.732904 
L 237.200334 94.111063 
L 238.625521 87.395658 
L 240.050709 79.220415 
L 241.000834 72.686667 
L 241.950959 64.994317 
L 242.901084 55.753995 
L 243.851209 44.344683 
L 244.801334 29.684031 
L 245.75146 9.617026 
L 246.126141 -1 
L 246.126141 -1 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31b_g2-line2d_40">
    <path d="M 292.502906 401 
L 293.257715 389.447707 
L 294.20784 377.944774 
L 295.157965 368.639525 
L 296.10809 360.899586 
L 297.533278 351.397274 
L 298.958465 343.723272 
L 300.383653 337.378615 
L 301.808841 332.041316 
L 303.234028 327.491697 
L 304.659216 323.573341 
L 306.084404 320.171042 
L 307.984654 316.289607 
L 309.884904 313.017915 
L 311.785154 310.242257 
L 313.685405 307.876838 
L 315.585655 305.855432 
L 317.485905 304.125939 
L 319.386155 302.646691 
L 321.761468 301.098644 
L 324.136781 299.836132 
L 326.512093 298.816959 
L 329.362469 297.867714 
L 329.837531 297.867714 
L 332.687907 298.816959 
L 335.063219 299.836132 
L 337.438532 301.098644 
L 339.813845 302.646691 
L 341.714095 304.125939 
L 343.614345 305.855432 
L 345.514595 307.876838 
L 347.414846 310.242257 
L 349.315096 313.017915 
L 351.215346 316.289607 
L 352.640534 319.135919 
L 354.065721 322.386689 
L 355.490909 326.121821 
L 356.916097 330.44602 
L 358.341284 335.500065 
L 359.766472 341.47929 
L 361.19166 348.665614 
L 362.616847 357.487112 
L 363.566972 364.602562 
L 364.517098 373.064332 
L 365.467223 383.367839 
L 366.417348 396.338386 
L 366.697094 401 
L 366.697094 401 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31b_g2-line2d_41">
    <path d="M 413.073859 -1 
L 413.923603 20.538532 
L 414.873728 37.518163 
L 415.823853 50.373095 
L 416.773978 60.599272 
L 417.724103 69.005779 
L 419.149291 79.220415 
L 420.574479 87.395658 
L 421.999666 94.111063 
L 423.424854 99.732904 
L 424.850042 104.507206 
L 426.275229 108.60704 
L 427.700417 112.158644 
L 429.600667 116.201905 
L 431.500917 119.603764 
L 433.401168 122.486065 
L 435.301418 124.940204 
L 437.201668 127.036379 
L 439.101918 128.82959 
L 441.002168 130.363665 
L 443.377481 131.970204 
L 445.752794 133.282271 
L 448.128107 134.343849 
L 450.50342 135.190312 
L 453.353795 135.962321 
L 456.20417 136.506177 
L 459.529608 136.895286 
L 462.855046 137.059207 
L 466.655546 137.012934 
L 470.931109 136.709518 
L 475.206672 136.182287 
L 479.957298 135.376169 
L 485.182986 134.264819 
L 490.883736 132.828655 
L 497.534612 130.909202 
L 504.66055 128.61334 
L 512.736614 125.767916 
L 521.762802 122.340263 
L 531.739116 118.308059 
L 543.140617 113.45061 
L 555.967306 107.735489 
L 570.694245 100.918754 
L 587.321435 92.969699 
L 606.323937 83.634515 
L 614.4 79.602134 
L 614.4 79.602134 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31b_g2-line2d_42">
    <path d="M 370.285714 364 
L 370.285714 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31b_g2-line2d_43">
    <path d="M 288.914286 364 
L 288.914286 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31b_g2-line2d_44">
    <path d="M 410.971429 364 
L 410.971429 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31b_g2-line2d_45">
    <path d="M 248.228571 364 
L 248.228571 24 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31b_g2-line2d_46">
    <path d="M 59.757983 401 
L 614.4 92 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31b_g2-line2d_47">
    <path d="M 44.8 92 
L 599.442017 401 
" clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31b_g2-patch_3">
    <path d="M 329.6 364 
L 329.6 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31b_g2-patch_4">
    <path d="M 44.8 250.666667 
L 614.4 250.666667 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31b_g2-text_19">
    <!-- Massimo locale (punto angoloso) -->
    <g style="fill: currentColor" transform="translate(335.6 291.800675) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez31b_g2-DejaVuSans-30" d="M 628 4666 
L 1569 4666 
L 2759 1491 
L 3956 4666 
L 4897 4666 
L 4897 0 
L 4281 0 
L 4281 4097 
L 3078 897 
L 2444 897 
L 1241 4097 
L 1241 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31b_g2-DejaVuSans-44" d="M 2194 1759 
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
      <path id="analisi1_lez31b_g2-DejaVuSans-56" d="M 2834 3397 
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
      <path id="analisi1_lez31b_g2-DejaVuSans-4c" d="M 603 3500 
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
      <path id="analisi1_lez31b_g2-DejaVuSans-50" d="M 3328 2828 
Q 3544 3216 3844 3400 
Q 4144 3584 4550 3584 
Q 5097 3584 5394 3201 
Q 5691 2819 5691 2113 
L 5691 0 
L 5113 0 
L 5113 2094 
Q 5113 2597 4934 2840 
Q 4756 3084 4391 3084 
Q 3944 3084 3684 2787 
Q 3425 2491 3425 1978 
L 3425 0 
L 2847 0 
L 2847 2094 
Q 2847 2600 2669 2842 
Q 2491 3084 2119 3084 
Q 1678 3084 1418 2786 
Q 1159 2488 1159 1978 
L 1159 0 
L 581 0 
L 581 3500 
L 1159 3500 
L 1159 2956 
Q 1356 3278 1631 3431 
Q 1906 3584 2284 3584 
Q 2666 3584 2933 3390 
Q 3200 3197 3328 2828 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31b_g2-DejaVuSans-52" d="M 1959 3097 
Q 1497 3097 1228 2736 
Q 959 2375 959 1747 
Q 959 1119 1226 758 
Q 1494 397 1959 397 
Q 2419 397 2687 759 
Q 2956 1122 2956 1747 
Q 2956 2369 2687 2733 
Q 2419 3097 1959 3097 
z
M 1959 3584 
Q 2709 3584 3137 3096 
Q 3566 2609 3566 1747 
Q 3566 888 3137 398 
Q 2709 -91 1959 -91 
Q 1206 -91 779 398 
Q 353 888 353 1747 
Q 353 2609 779 3096 
Q 1206 3584 1959 3584 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31b_g2-DejaVuSans-3" transform="scale(0.015625)"/>
      <path id="analisi1_lez31b_g2-DejaVuSans-4f" d="M 603 4863 
L 1178 4863 
L 1178 0 
L 603 0 
L 603 4863 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31b_g2-DejaVuSans-46" d="M 3122 3366 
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
      <path id="analisi1_lez31b_g2-DejaVuSans-48" d="M 3597 1894 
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
      <path id="analisi1_lez31b_g2-DejaVuSans-b" d="M 1984 4856 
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
      <path id="analisi1_lez31b_g2-DejaVuSans-53" d="M 1159 525 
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
      <path id="analisi1_lez31b_g2-DejaVuSans-58" d="M 544 1381 
L 544 3500 
L 1119 3500 
L 1119 1403 
Q 1119 906 1312 657 
Q 1506 409 1894 409 
Q 2359 409 2629 706 
Q 2900 1003 2900 1516 
L 2900 3500 
L 3475 3500 
L 3475 0 
L 2900 0 
L 2900 538 
Q 2691 219 2414 64 
Q 2138 -91 1772 -91 
Q 1169 -91 856 284 
Q 544 659 544 1381 
z
M 1991 3584 
L 1991 3584 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31b_g2-DejaVuSans-51" d="M 3513 2113 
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
      <path id="analisi1_lez31b_g2-DejaVuSans-57" d="M 1172 4494 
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
      <path id="analisi1_lez31b_g2-DejaVuSans-4a" d="M 2906 1791 
Q 2906 2416 2648 2759 
Q 2391 3103 1925 3103 
Q 1463 3103 1205 2759 
Q 947 2416 947 1791 
Q 947 1169 1205 825 
Q 1463 481 1925 481 
Q 2391 481 2648 825 
Q 2906 1169 2906 1791 
z
M 3481 434 
Q 3481 -459 3084 -895 
Q 2688 -1331 1869 -1331 
Q 1566 -1331 1297 -1286 
Q 1028 -1241 775 -1147 
L 775 -588 
Q 1028 -725 1275 -790 
Q 1522 -856 1778 -856 
Q 2344 -856 2625 -561 
Q 2906 -266 2906 331 
L 2906 616 
Q 2728 306 2450 153 
Q 2172 0 1784 0 
Q 1141 0 747 490 
Q 353 981 353 1791 
Q 353 2603 747 3093 
Q 1141 3584 1784 3584 
Q 2172 3584 2450 3431 
Q 2728 3278 2906 2969 
L 2906 3500 
L 3481 3500 
L 3481 434 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31b_g2-DejaVuSans-c" d="M 513 4856 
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
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-30"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-44" transform="translate(86.28125 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-56" transform="translate(147.5625 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-56" transform="translate(199.65625 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-4c" transform="translate(251.75 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-50" transform="translate(279.53125 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-52" transform="translate(376.9375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-3" transform="translate(438.125 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-4f" transform="translate(469.90625 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-52" transform="translate(497.6875 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-46" transform="translate(558.875 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-44" transform="translate(613.859375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-4f" transform="translate(675.140625 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-48" transform="translate(702.921875 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-3" transform="translate(764.453125 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-b" transform="translate(796.234375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-53" transform="translate(835.25 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-58" transform="translate(898.734375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-51" transform="translate(962.109375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-57" transform="translate(1025.484375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-52" transform="translate(1064.6875 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-3" transform="translate(1125.875 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-44" transform="translate(1157.65625 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-51" transform="translate(1218.9375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-4a" transform="translate(1282.3125 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-52" transform="translate(1345.796875 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-4f" transform="translate(1406.984375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-52" transform="translate(1434.765625 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-56" transform="translate(1495.953125 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-52" transform="translate(1548.046875 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-c" transform="translate(1609.234375 0)"/>
    </g>
   </g>
   <g id="analisi1_lez31b_g2-text_20">
    <!-- Minimo locale -->
    <g style="fill: currentColor" transform="translate(469.975786 131.069721) scale(0.11 -0.11)">
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-30"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-4c" transform="translate(86.28125 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-51" transform="translate(114.0625 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-4c" transform="translate(177.4375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-50" transform="translate(205.21875 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-52" transform="translate(302.625 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-3" transform="translate(363.8125 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-4f" transform="translate(395.59375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-52" transform="translate(423.375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-46" transform="translate(484.5625 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-44" transform="translate(539.546875 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-4f" transform="translate(600.828125 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-48" transform="translate(628.609375 0)"/>
    </g>
   </g>
   <g id="analisi1_lez31b_g2-text_21">
    <!-- Minimo locale -->
    <g style="fill: currentColor" transform="translate(201.224214 131.069721) scale(0.11 -0.11)">
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-30"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-4c" transform="translate(86.28125 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-51" transform="translate(114.0625 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-4c" transform="translate(177.4375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-50" transform="translate(205.21875 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-52" transform="translate(302.625 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-3" transform="translate(363.8125 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-4f" transform="translate(395.59375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-52" transform="translate(423.375 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-46" transform="translate(484.5625 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-44" transform="translate(539.546875 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-4f" transform="translate(600.828125 0)"/>
     <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-48" transform="translate(628.609375 0)"/>
    </g>
   </g>
   <g id="analisi1_lez31b_g2-line2d_48">
    <defs>
     <path id="analisi1_lez31b_g2-m4e2e3bada6" d="M 0 2.75 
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
    <g clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)">
     <use xlink:href="#analisi1_lez31b_g2-m4e2e3bada6" x="329.6" y="297.800675" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez31b_g2-line2d_49">
    <g clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)">
     <use xlink:href="#analisi1_lez31b_g2-m4e2e3bada6" x="463.975786" y="137.069721" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez31b_g2-line2d_50">
    <g clip-path="url(#analisi1_lez31b_g2-pbfbb4d9635)">
     <use xlink:href="#analisi1_lez31b_g2-m4e2e3bada6" x="195.224214" y="137.069721" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez31b_g2-legend_1">
    <g id="analisi1_lez31b_g2-line2d_51">
     <path d="M 554.733594 38.408281 
L 565.733594 38.408281 
L 576.733594 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez31b_g2-text_22">
     <!-- f(x) -->
     <g style="fill: currentColor" transform="translate(585.533594 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez31b_g2-DejaVuSans-49" d="M 2375 4863 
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
       <path id="analisi1_lez31b_g2-DejaVuSans-5b" d="M 3513 3500 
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
      <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-49"/>
      <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-b" transform="translate(35.203125 0)"/>
      <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-5b" transform="translate(74.21875 0)"/>
      <use xlink:href="#analisi1_lez31b_g2-DejaVuSans-c" transform="translate(133.40625 0)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez31b_g2-pbfbb4d9635">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure><p>Il dominio matematico è:</p><p>$$(-\\infty,-2)\\cup(-1,1)\\cup(2,+\\infty).$$</p><p>Non basta escludere i quattro punti $-2,-1,1,2$: anche gli intervalli $(-2,-1)$ e $(1,2)$ sono esclusi e devono rimanere vuoti. In essi l'argomento del logaritmo è negativo e la formula non assume valori reali. Il campo dominio della specifica grafica indica invece la finestra di visualizzazione sull'asse orizzontale.</p><p>Il grafico ha un massimo locale angoloso in zero, due minimi locali simmetrici e nessuno zero. Gli asintoti verticali sono $x=-2$, $x=-1$, $x=1$, $x=2$; quelli obliqui sono $y=x$ per $x\\to+\\infty$ e $y=-x$ per $x\\to-\\infty$.</p>`
            ]
        },
        {
            id: "s31-nota-prof-esame",
            type: "alert_box",
            title: "Nota del Prof. per l'esame",
            icon: "⚠️",
            content: `<blockquote><p>Il professore ricorda che durante l'esame <strong>non è consentito usare telefoni o dispositivi elettronici</strong> e che la violazione di questa regola comporta conseguenze gravi. L'esame deve essere svolto con le proprie forze e correttamente, anche se fosse necessario ripeterlo più volte.</p><p>Per esercitarsi, sul sito del corso sono disponibili esercizi, alcuni dei quali tratti dai temi d'esame degli anni passati.</p></blockquote>`
        },
        {
            id: "s31-o-piccolo",
            type: "note_box",
            title: "Chiarimento sulla notazione o-piccolo",
            icon: "🔎",
            content: `<p>Il professore introduce una precisazione sulla notazione degli o-piccoli, fondamentale per il limite successivo. Per $x\\to0$:</p><p>$$\\sin x\\sim x.$$</p><p>Possiamo esprimere questo comportamento in due modi equivalenti:</p><p>$$\\sin x=x+o(x),\\qquad \\sin x=x(1+o(1)).$$</p><p>Infatti:</p><p>$$x(1+o(1))=x\\cdot1+x\\cdot o(1)=x+o(x).$$</p><blockquote><p>Il professore esprime una preferenza per la forma $x(1+o(1))$, perché mette in evidenza il termine principale $x$ e descrive il resto come una correzione relativa che tende a zero.</p></blockquote><p><strong>Chiarimento:</strong> $o(x)$ indica precisamente un resto $r(x)$ tale che $r(x)/x\\to0$. La forma fattorizzata rende visivamente più evidente questa stessa informazione: <strong>le due notazioni sono equivalenti</strong>.</p>`,
            formulas: [
                {
                    label: "Due forme equivalenti dello sviluppo",
                    latex: "\\sin x=x+o(x)=x(1+o(1)),\\qquad x\\to0"
                }
            ]
        },
        {
            id: "s31-nota-sviluppi-taylor",
            type: "note_box",
            title: "Materiale sugli sviluppi di Taylor",
            icon: "📚",
            content: `<blockquote><p>Il professore menziona che fornirà agli studenti un elenco completo degli sviluppi di Taylor più comuni, utili per risolvere gli esercizi.</p></blockquote>`
        },
        {
            id: "s31-limite-taylor",
            type: "esercizio_svolto",
            title: "Esercizio svolto — Limite con sviluppi di Taylor",
            icon: "✎",
            source: "docente",
            content: `<p>L'esercizio, tratto da un esonero degli anni precedenti, richiede l'uso sistematico degli sviluppi asintotici per risolvere una forma indeterminata. Calcolare:</p><p>$$\\lim_{n\\to+\\infty}\\frac{(\\sqrt[n]{5}-1)\\log n-\\sqrt[n]{n+2}+1}{\\sin^2\\left(\\frac{1}{\\sqrt{2n}+5}\\right)\\log(5n^2+2)}.$$</p>`,
            steps: [
                `<p><strong>1. Separare numeratore e denominatore.</strong> Studiamo il comportamento asintotico di:</p><p>$$N(n)=(\\sqrt[n]{5}-1)\\log n-\\sqrt[n]{n+2}+1,$$</p><p>$$D(n)=\\sin^2\\left(\\frac{1}{\\sqrt{2n}+5}\\right)\\log(5n^2+2).$$</p><p>Nel numeratore $\\sqrt[n]{5}\\to1$, $\\log n\\to\\infty$ e $\\sqrt[n]{n+2}\\to1$: occorre sviluppare i termini per risolvere l'indeterminazione.</p>`,

                `<p><strong>2. Primo termine del numeratore.</strong> Scriviamo:</p><p>$$\\sqrt[n]{5}=5^{1/n}=e^{\\frac{\\log5}{n}}.$$</p><p>Poiché $(\\log5)/n\\to0$, usiamo $e^x=1+x+o(x)$ per $x\\to0$:</p><p>$$\\sqrt[n]{5}=1+\\frac{\\log5}{n}+o\\left(\\frac{\\log5}{n}\\right)=1+\\frac{\\log5}{n}+o\\left(\\frac1n\\right),$$</p><p>dove $\\log5$ è una costante. Quindi:</p><p>$$\\sqrt[n]{5}-1=\\frac{\\log5}{n}+o\\left(\\frac1n\\right).$$</p><p>Moltiplicando per $\\log n$:</p><p>$$\\begin{aligned}(\\sqrt[n]{5}-1)\\log n&=\\left(\\frac{\\log5}{n}+o\\left(\\frac1n\\right)\\right)\\log n\\\\&=\\frac{\\log5\\,\\log n}{n}+o\\left(\\frac{\\log n}{n}\\right).\\end{aligned}$$</p>`,

                `<p><strong>3. Secondo termine del numeratore: analisi dell'esponente.</strong></p><p>$$\\sqrt[n]{n+2}=(n+2)^{1/n}=e^{\\frac{\\log(n+2)}n}.$$</p><p>Mettiamo in evidenza $n$ nell'argomento del logaritmo:</p><p>$$\\log(n+2)=\\log\\left(n\\left(1+\\frac2n\\right)\\right)=\\log n+\\log\\left(1+\\frac2n\\right).$$</p><p>Usando $\\log(1+x)=x+o(x)$ con $x=2/n\\to0$:</p><p>$$\\log\\left(1+\\frac2n\\right)=\\frac2n+o\\left(\\frac1n\\right).$$</p><p>L'esponente diventa:</p><p>$$\\begin{aligned}\\frac{\\log(n+2)}n&=\\frac1n\\left(\\log n+\\frac2n+o\\left(\\frac1n\\right)\\right)\\\\&=\\frac{\\log n}{n}+\\frac2{n^2}+o\\left(\\frac1{n^2}\\right).\\end{aligned}$$</p><p>L'esponente tende a zero. Inoltre:</p><p>$$\\frac2{n^2}=o\\left(\\frac{\\log n}{n}\\right),$$</p><p>quindi il suo termine dominante è $(\\log n)/n$.</p>`,

                `<p><strong>4. Sviluppo della radice e composizione del numeratore.</strong> Applichiamo ancora $e^x=1+x+o(x)$:</p><p>$$\\begin{aligned}\\sqrt[n]{n+2}&=e^{\\frac{\\log n}{n}+\\frac2{n^2}+o\\left(\\frac1{n^2}\\right)}\\\\&=1+\\left(\\frac{\\log n}{n}+\\frac2{n^2}+o\\left(\\frac1{n^2}\\right)\\right)+o\\left(\\frac{\\log n}{n}\\right)\\\\&=1+\\frac{\\log n}{n}+o\\left(\\frac{\\log n}{n}\\right).\\end{aligned}$$</p><p>Mettiamo insieme i termini:</p><p>$$\\begin{aligned}N(n)&=\\left[\\frac{\\log5\\,\\log n}{n}+o\\left(\\frac{\\log n}{n}\\right)\\right]-\\left[1+\\frac{\\log n}{n}+o\\left(\\frac{\\log n}{n}\\right)\\right]+1\\\\&=\\frac{\\log5\\,\\log n}{n}-\\frac{\\log n}{n}-1+1+o\\left(\\frac{\\log n}{n}\\right)\\\\&=(\\log5-1)\\frac{\\log n}{n}+o\\left(\\frac{\\log n}{n}\\right).\\end{aligned}$$</p>`,

                `<p><strong>5. Denominatore: sviluppo dell'argomento del seno.</strong> L'argomento tende a zero e si riscrive:</p><p>$$\\frac1{\\sqrt{2n}+5}=\\frac1{\\sqrt{2n}\\left(1+\\frac5{\\sqrt{2n}}\\right)}=\\frac1{\\sqrt{2n}}\\left(1+\\frac5{\\sqrt{2n}}\\right)^{-1}.$$</p><p>Usiamo $(1+x)^\\alpha=1+\\alpha x+o(x)$ con $x=5/\\sqrt{2n}$ e $\\alpha=-1$:</p><p>$$\\left(1+\\frac5{\\sqrt{2n}}\\right)^{-1}=1-\\frac5{\\sqrt{2n}}+o\\left(\\frac1{\\sqrt n}\\right).$$</p><p>Quindi:</p><p>$$\\frac1{\\sqrt{2n}}\\left(1-\\frac5{\\sqrt{2n}}+o\\left(\\frac1{\\sqrt n}\\right)\\right)=\\frac1{\\sqrt{2n}}-\\frac5{2n}+o\\left(\\frac1n\\right).$$</p>`,

                `<p><strong>6. Denominatore: seno e quadrato.</strong> Con $\\sin x=x+o(x)$:</p><p>$$\\begin{aligned}\\sin\\left(\\frac1{\\sqrt{2n}+5}\\right)&=\\left(\\frac1{\\sqrt{2n}}-\\frac5{2n}+o\\left(\\frac1n\\right)\\right)+o\\left(\\frac1{\\sqrt n}\\right)\\\\&=\\frac1{\\sqrt{2n}}+o\\left(\\frac1{\\sqrt n}\\right).\\end{aligned}$$</p><p>Elevando al quadrato:</p><p>$$\\begin{aligned}\\sin^2\\left(\\frac1{\\sqrt{2n}+5}\\right)&=\\left(\\frac1{\\sqrt{2n}}+o\\left(\\frac1{\\sqrt n}\\right)\\right)^2\\\\&=\\left(\\frac1{\\sqrt{2n}}\\right)^2+2\\cdot\\frac1{\\sqrt{2n}}\\cdot o\\left(\\frac1{\\sqrt n}\\right)+\\left(o\\left(\\frac1{\\sqrt n}\\right)\\right)^2\\\\&=\\frac1{2n}+o\\left(\\frac1n\\right).\\end{aligned}$$</p>`,

                `<p><strong>7. Denominatore: termine logaritmico.</strong></p><p>$$\\begin{aligned}\\log(5n^2+2)&=\\log\\left(5n^2\\left(1+\\frac2{5n^2}\\right)\\right)\\\\&=\\log(5n^2)+\\log\\left(1+\\frac2{5n^2}\\right)\\\\&=\\log5+\\log(n^2)+\\left(\\frac2{5n^2}+o\\left(\\frac1{n^2}\\right)\\right)\\\\&=\\log5+2\\log n+o(1).\\end{aligned}$$</p><p>Il termine dominante è $2\\log n$. Possiamo quindi scrivere:</p><p>$$\\log(5n^2+2)\\sim2\\log n,$$</p><p>oppure:</p><p>$$\\log(5n^2+2)=2\\log n+o(\\log n).$$</p>`,

                `<p><strong>8. Composizione del denominatore.</strong> Moltiplichiamo gli sviluppi:</p><p>$$\\begin{aligned}D(n)&=\\left(\\frac1{2n}+o\\left(\\frac1n\\right)\\right)\\left(2\\log n+o(\\log n)\\right)\\\\&=\\frac1{2n}\\cdot2\\log n+\\text{termini di ordine superiore}\\\\&=\\frac{\\log n}{n}+o\\left(\\frac{\\log n}{n}\\right).\\end{aligned}$$</p><p><strong>Integrazione di chiarimento sui resti:</strong> i tre prodotti assorbiti nel resto sono:</p><p>$$\\frac1{2n}\\,o(\\log n)=o\\left(\\frac{\\log n}{n}\\right),$$</p><p>$$2\\log n\\cdot o\\left(\\frac1n\\right)=o\\left(\\frac{\\log n}{n}\\right),$$</p><p>$$o\\left(\\frac1n\\right)o(\\log n)=o\\left(\\frac{\\log n}{n}\\right).$$</p>`,

                `<p><strong>9. Calcolo del limite.</strong> Sostituiamo gli sviluppi e raccogliamo $(\\log n)/n$:</p><p>$$\\begin{aligned}\\lim_{n\\to+\\infty}\\frac{N(n)}{D(n)}&=\\lim_{n\\to+\\infty}\\frac{(\\log5-1)\\frac{\\log n}{n}+o\\left(\\frac{\\log n}{n}\\right)}{\\frac{\\log n}{n}+o\\left(\\frac{\\log n}{n}\\right)}\\\\&=\\lim_{n\\to+\\infty}\\frac{\\frac{\\log n}{n}\\left((\\log5-1)+o(1)\\right)}{\\frac{\\log n}{n}\\left(1+o(1)\\right)}\\\\&=\\frac{\\log5-1}{1}=\\log5-1.\\end{aligned}$$</p><p>Ricordando $1=\\log e$, il risultato si può anche scrivere:</p><p>$$\\log5-\\log e=\\log\\left(\\frac5e\\right).$$</p>`
            ]
        },
        {
            id: "s31-integrazione-esercizi",
            type: "integrazione_box",
            title: "Integrazione — esercizi proposti, non svolti dal docente",
            content: `<p>Esercizi sui contenuti di questa lezione, <strong>generati dal verificatore e non svolti dal docente</strong>. Le soluzioni sono nel box sotto ogni traccia.</p>`
        },
        {
            id: "s31-teoria-1",
            type: "esercizio",
            title: "Teoria 1 — Logaritmi e valore assoluto",
            kind: "teoria",
            source: "integrazione",
            content: `<p>Per due funzioni reali $u$ e $v$, confrontare le condizioni di esistenza di $\\log\\left(\\frac{u(x)}{v(x)}\\right)$ e $\\log\\left|\\frac{u(x)}{v(x)}\\right|$. La seconda espressione coincide con $\\log\\left(\\frac{|u(x)|}{|v(x)|}\\right)$?</p>`,
            solution: `<p>Consideriamo anzitutto i punti in cui $u$ e $v$ sono entrambe definite.</p><p>La prima espressione richiede $v(x)\\ne0$ e $u(x)/v(x)\\gt0$: numeratore e denominatore devono essere <strong>non nulli e concordi</strong>.</p><p>La seconda richiede soltanto $u(x)\\ne0$ e $v(x)\\ne0$: il valore assoluto rende positivo ogni rapporto non nullo.</p><p>Per $v(x)\\ne0$ vale:</p><p>$$\\left|\\frac{u(x)}{v(x)}\\right|=\\frac{|u(x)|}{|v(x)|}.$$</p><p>Le ultime due espressioni coincidono e hanno lo stesso dominio.</p>`
        },
        {
            id: "s31-teoria-2",
            type: "esercizio",
            title: "Teoria 2 — Simmetria, derivate ed estremi",
            kind: "teoria",
            source: "integrazione",
            content: `<p>Sia $u$ una funzione pari su un dominio aperto simmetrico rispetto a zero. Dimostrare che $u'$ è dispari e $u''$ è pari, dove esistono. Spiegare come si riflettono gli intervalli di monotonia e gli estremi relativi.</p>`,
            solution: `<p>Dall'identità $u(-x)=u(x)$, derivando nei punti di derivabilità:</p><p>$$-u'(-x)=u'(x),\\qquad u'(-x)=-u'(x).$$</p><p>Derivando ancora nei punti di doppia derivabilità:</p><p>$$u''(-x)=u''(x).$$</p><p>La riflessione <strong>inverte il verso di monotonia</strong>: se $u$ è strettamente crescente su $I$, è strettamente decrescente su $-I=\\{-x:x\\in I\\}$, e viceversa. Infatti, per $x_1\\lt x_2$ in $-I$ si ha $-x_1\\gt-x_2$ in $I$.</p><p>Il <strong>tipo di estremo si conserva</strong>: se $u(x)\\le u(x_0)$ vicino a $x_0$, allora:</p><p>$$u(y)=u(-y)\\le u(x_0)=u(-x_0)$$</p><p>vicino a $-x_0$. Un massimo relativo in $x_0$ si riflette quindi in un massimo relativo in $-x_0$; analogamente per i minimi.</p>`
        },
        {
            id: "s31-teoria-3",
            type: "esercizio",
            title: "Teoria 3 — Equivalenza asintotica e o-piccolo",
            kind: "teoria",
            source: "integrazione",
            content: `<p>Definire la notazione $r(x)=o(g(x))$ per $x\\to0$, supponendo $g(x)\\ne0$ in un intorno bucato di zero. Dimostrare l'equivalenza tra $f(x)\\sim g(x)$, $f(x)=g(x)+o(g(x))$ e $f(x)=g(x)(1+o(1))$.</p>`,
            solution: `<p>Per definizione:</p><p>$$r(x)=o(g(x))\\quad\\Longleftrightarrow\\quad\\lim_{x\\to0}\\frac{r(x)}{g(x)}=0.$$</p><p>Inoltre:</p><p>$$f(x)\\sim g(x)\\quad\\Longleftrightarrow\\quad\\lim_{x\\to0}\\frac{f(x)}{g(x)}=1.$$</p><p>Quest'ultima condizione equivale a:</p><p>$$\\frac{f(x)-g(x)}{g(x)}\\to0,$$</p><p>ossia $f(x)-g(x)=o(g(x))$. Ponendo:</p><p>$$\\varepsilon(x)=\\frac{f(x)-g(x)}{g(x)},$$</p><p>si ha $\\varepsilon(x)\\to0$ e:</p><p>$$f(x)=g(x)(1+\\varepsilon(x))=g(x)(1+o(1)).$$</p><p>Tutti i passaggi sono reversibili. Per esempio, $\\sin x\\sim x$ equivale sia a $\\sin x=x+o(x)$ sia a $\\sin x=x(1+o(1))$.</p>`
        },
        {
            id: "s31-teoria-4",
            type: "esercizio",
            title: "Teoria 4 — Parità della derivata e ipotesi",
            kind: "teoria",
            source: "integrazione",
            content: `<p>Enunciare e dimostrare le proprietà di parità della derivata di una funzione pari o dispari, precisando le ipotesi.</p>`,
            solution: `<p>Sia $D\\subseteq\\mathbb{R}$ un aperto simmetrico rispetto all'origine e sia $f:D\\to\\mathbb{R}$ derivabile.</p><p>Se $f$ è pari, $f(-x)=f(x)$. Derivando rispetto a $x$:</p><p>$$-f'(-x)=f'(x),$$</p><p>dunque $f'$ è dispari.</p><p>Se $f$ è dispari, $f(-x)=-f(x)$. Derivando:</p><p>$$-f'(-x)=-f'(x),$$</p><p>dunque $f'$ è pari.</p><p>Se inoltre $0\\in D$ e $f$ è pari:</p><p>$$f'(0)=-f'(0),\\qquad f'(0)=0.$$</p><p><strong>La sola parità non garantisce la derivabilità:</strong> $f(x)=|x|$ è pari ma non è derivabile in zero.</p>`
        },
        {
            id: "s31-scritto-1",
            type: "esercizio",
            title: "Scritto 1 — Monotonia di un logaritmo",
            kind: "scritto",
            source: "integrazione",
            content: `<p>Determinare dominio, derivata e intervalli di monotonia di:</p><p>$$u(x)=\\log\\left|\\frac{x-1}{x-2}\\right|.$$</p><p>Stabilire se la funzione ammette estremi locali.</p>`,
            solution: `<p>Il denominatore deve essere non nullo e l'argomento del logaritmo positivo:</p><p>$$D=\\mathbb{R}\\setminus\\{1,2\\}.$$</p><p>Scrivendo $u(x)=\\log|x-1|-\\log|x-2|$, otteniamo:</p><p>$$u'(x)=\\frac1{x-1}-\\frac1{x-2}=-\\frac1{(x-1)(x-2)}.$$</p><p>Il denominatore è positivo per $x\\lt1$ e $x\\gt2$, negativo per $1\\lt x\\lt2$. Quindi $u$ è <strong>strettamente decrescente</strong> su $(-\\infty,1)$ e $(2,+\\infty)$ e <strong>strettamente crescente</strong> su $(1,2)$.</p><p><strong>Non vi sono estremi locali:</strong> la derivata non si annulla e $1,2$ non appartengono al dominio.</p><p>Il grafico di $u(x)=\\log\\left|\\frac{x-1}{x-2}\\right|$ è:</p><figure class="figura" data-id="analisi1_lez31a_gp1"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez31a_gp1-figure_1">
  <g id="analisi1_lez31a_gp1-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez31a_gp1-axes_1">
   <g id="analisi1_lez31a_gp1-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez31a_gp1-matplotlib.axis_1">
    <g id="analisi1_lez31a_gp1-xtick_1">
     <g id="analisi1_lez31a_gp1-line2d_1">
      <path d="M 96.581818 364 
L 96.581818 24 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp1-line2d_2">
      <defs>
       <path id="analisi1_lez31a_gp1-m4fa1689ba7" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez31a_gp1-m4fa1689ba7" x="96.581818" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp1-text_1">
      <!-- -4 -->
      <g style="fill: currentColor" transform="translate(91.098146 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp1-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez31a_gp1-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-17" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp1-xtick_2">
     <g id="analisi1_lez31a_gp1-line2d_3">
      <path d="M 200.145455 364 
L 200.145455 24 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp1-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez31a_gp1-m4fa1689ba7" x="200.145455" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp1-text_2">
      <!-- -2 -->
      <g style="fill: currentColor" transform="translate(194.661783 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp1-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-15" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp1-xtick_3">
     <g id="analisi1_lez31a_gp1-line2d_5">
      <path d="M 303.709091 364 
L 303.709091 24 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp1-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez31a_gp1-m4fa1689ba7" x="303.709091" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp1-text_3">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(300.209716 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp1-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp1-xtick_4">
     <g id="analisi1_lez31a_gp1-line2d_7">
      <path d="M 355.490909 364 
L 355.490909 24 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp1-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez31a_gp1-m4fa1689ba7" x="355.490909" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp1-text_4">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(351.991534 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp1-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp1-xtick_5">
     <g id="analisi1_lez31a_gp1-line2d_9">
      <path d="M 381.381818 364 
L 381.381818 24 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp1-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez31a_gp1-m4fa1689ba7" x="381.381818" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp1-text_5">
      <!-- 1.5 -->
      <g style="fill: currentColor" transform="translate(372.635099 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp1-DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez31a_gp1-DejaVuSans-18" d="M 691 4666 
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
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-14"/>
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-18" transform="translate(95.40625 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp1-xtick_6">
     <g id="analisi1_lez31a_gp1-line2d_11">
      <path d="M 407.272727 364 
L 407.272727 24 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp1-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez31a_gp1-m4fa1689ba7" x="407.272727" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp1-text_6">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(403.773352 208.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp1-xtick_7">
     <g id="analisi1_lez31a_gp1-line2d_13">
      <path d="M 510.836364 364 
L 510.836364 24 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp1-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez31a_gp1-m4fa1689ba7" x="510.836364" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp1-text_7">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(507.336989 208.857422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp1-xtick_8">
     <g id="analisi1_lez31a_gp1-line2d_15">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp1-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez31a_gp1-m4fa1689ba7" x="614.4" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp1-text_8">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(610.900625 208.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp1-DejaVuSans-19" d="M 2113 2584 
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
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-19"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez31a_gp1-matplotlib.axis_2">
    <g id="analisi1_lez31a_gp1-ytick_1">
     <g id="analisi1_lez31a_gp1-line2d_17">
      <path d="M 44.8 330 
L 614.4 330 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp1-line2d_18">
      <defs>
       <path id="analisi1_lez31a_gp1-mbf69de94e1" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez31a_gp1-mbf69de94e1" x="303.709091" y="330" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp1-text_9">
      <!-- -4 -->
      <g style="fill: currentColor" transform="translate(286.241747 334.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-17" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp1-ytick_2">
     <g id="analisi1_lez31a_gp1-line2d_19">
      <path d="M 44.8 262 
L 614.4 262 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp1-line2d_20">
      <g>
       <use xlink:href="#analisi1_lez31a_gp1-mbf69de94e1" x="303.709091" y="262" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp1-text_10">
      <!-- -2 -->
      <g style="fill: currentColor" transform="translate(286.241747 266.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-15" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp1-ytick_3">
     <g id="analisi1_lez31a_gp1-line2d_21">
      <path d="M 44.8 194 
L 614.4 194 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp1-line2d_22">
      <g>
       <use xlink:href="#analisi1_lez31a_gp1-mbf69de94e1" x="303.709091" y="194" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp1-text_11">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(290.210341 198.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp1-ytick_4">
     <g id="analisi1_lez31a_gp1-line2d_23">
      <path d="M 44.8 126 
L 614.4 126 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp1-line2d_24">
      <g>
       <use xlink:href="#analisi1_lez31a_gp1-mbf69de94e1" x="303.709091" y="126" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp1-text_12">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(290.210341 130.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp1-ytick_5">
     <g id="analisi1_lez31a_gp1-line2d_25">
      <path d="M 44.8 58 
L 614.4 58 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp1-line2d_26">
      <g>
       <use xlink:href="#analisi1_lez31a_gp1-mbf69de94e1" x="303.709091" y="58" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp1-text_13">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(290.210341 62.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez31a_gp1-line2d_27">
    <defs>
     <path id="analisi1_lez31a_gp1-m474324b026" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez31a_gp1-m474324b026" x="614.4" y="194" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez31a_gp1-line2d_28">
    <defs>
     <path id="analisi1_lez31a_gp1-m0e0d1ef774" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez31a_gp1-m0e0d1ef774" x="303.709091" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez31a_gp1-line2d_29">
    <path d="M 44.8 199.241123 
L 89.930942 200.056716 
L 126.510759 200.931645 
L 156.4397 201.861662 
L 181.142952 202.841904 
L 202.045705 203.886291 
L 219.623019 204.978394 
L 234.825021 206.140331 
L 247.65171 207.333479 
L 259.053211 208.613105 
L 269.029525 209.956764 
L 277.580651 211.326582 
L 285.181651 212.76337 
L 291.832527 214.237536 
L 298.00834 215.837818 
L 303.234028 217.412106 
L 307.984654 219.063578 
L 312.260217 220.773567 
L 316.060717 222.514262 
L 319.861218 224.51322 
L 323.186656 226.525829 
L 326.037031 228.493992 
L 328.887406 230.740189 
L 331.262719 232.873838 
L 333.638032 235.302646 
L 336.013344 238.10015 
L 337.913595 240.671416 
L 339.813845 243.616863 
L 341.714095 247.038567 
L 343.139283 250.00406 
L 344.56447 253.408462 
L 345.989658 257.378724 
L 347.414846 262.104331 
L 348.840033 267.886319 
L 349.790158 272.570052 
L 350.740284 278.202306 
L 351.690409 285.212901 
L 352.640534 294.40787 
L 353.115596 300.309858 
L 353.590659 307.597178 
L 354.065721 317.076144 
L 354.540784 330.557023 
L 355.015847 353.816332 
L 355.015847 353.816332 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_gp1-line2d_30">
    <path d="M 355.965972 353.192462 
L 356.441034 329.309176 
L 356.916097 315.204111 
L 357.391159 305.100644 
L 357.866222 297.188402 
L 358.341284 290.660964 
L 358.816347 285.088131 
L 359.29141 280.213085 
L 359.766472 275.870151 
L 360.241535 271.946182 
L 360.716597 268.360455 
L 361.19166 265.053347 
L 361.666722 261.97956 
L 362.141785 259.103865 
L 362.616847 256.398316 
L 363.09191 253.840366 
L 363.566972 251.411558 
L 364.042035 249.096583 
L 364.517098 246.882603 
L 364.99216 244.758739 
L 365.467223 242.715689 
L 365.942285 240.745433 
L 366.417348 238.841005 
L 366.89241 236.996312 
L 367.367473 235.205993 
L 367.842535 233.465298 
L 368.317598 231.770001 
L 368.792661 230.116318 
L 369.267723 228.500847 
L 369.742786 226.920516 
L 370.217848 225.372535 
L 370.692911 223.854364 
L 371.167973 222.363676 
L 371.643036 220.898338 
L 372.118098 219.456379 
L 372.593161 218.035977 
L 373.068224 216.635439 
L 373.543286 215.253186 
L 374.018349 213.887742 
L 374.493411 212.53772 
L 374.968474 211.201812 
L 375.443536 209.878782 
L 375.918599 208.567457 
L 376.393661 207.26672 
L 376.868724 205.9755 
L 377.343786 204.692773 
L 377.818849 203.417551 
L 378.293912 202.148877 
L 378.768974 200.885825 
L 379.244037 199.627491 
L 379.719099 198.372991 
L 380.194162 197.121457 
L 380.669224 195.872032 
L 381.144287 194.623871 
L 381.619349 193.376129 
L 382.094412 192.127968 
L 382.569475 190.878543 
L 383.044537 189.627009 
L 383.5196 188.372509 
L 383.994662 187.114175 
L 384.469725 185.851123 
L 384.944787 184.582449 
L 385.41985 183.307227 
L 385.894912 182.0245 
L 386.369975 180.73328 
L 386.845038 179.432543 
L 387.3201 178.121218 
L 387.795163 176.798188 
L 388.270225 175.46228 
L 388.745288 174.112258 
L 389.22035 172.746814 
L 389.695413 171.364561 
L 390.170475 169.964023 
L 390.645538 168.543621 
L 391.120601 167.101662 
L 391.595663 165.636324 
L 392.070726 164.145636 
L 392.545788 162.627465 
L 393.020851 161.079484 
L 393.495913 159.499153 
L 393.970976 157.883682 
L 394.446038 156.229999 
L 394.921101 154.534702 
L 395.396163 152.794007 
L 395.871226 151.003688 
L 396.346289 149.158995 
L 396.821351 147.254567 
L 397.296414 145.284311 
L 397.771476 143.241261 
L 398.246539 141.117397 
L 398.721601 138.903417 
L 399.196664 136.588442 
L 399.671726 134.159634 
L 400.146789 131.601684 
L 400.621852 128.896135 
L 401.096914 126.02044 
L 401.571977 122.946653 
L 402.047039 119.639545 
L 402.522102 116.053818 
L 402.997164 112.129849 
L 403.472227 107.786915 
L 403.947289 102.911869 
L 404.422352 97.339036 
L 404.897415 90.811598 
L 405.372477 82.899356 
L 405.84754 72.795889 
L 406.322602 58.690824 
L 406.797665 34.807538 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_gp1-line2d_31">
    <path d="M 407.74779 34.183668 
L 408.222852 57.442977 
L 408.697915 70.923856 
L 409.64804 87.690142 
L 410.598165 98.538879 
L 411.54829 106.502358 
L 412.498415 112.75372 
L 413.44854 117.871563 
L 414.873728 124.105349 
L 416.298916 129.141896 
L 417.724103 133.338734 
L 419.149291 136.915225 
L 420.574479 140.015602 
L 422.474729 143.577184 
L 424.374979 146.630697 
L 426.275229 149.287727 
L 428.650542 152.170136 
L 431.025855 154.666039 
L 433.401168 156.85387 
L 436.251543 159.152565 
L 439.101918 161.163093 
L 442.427356 163.215684 
L 445.752794 165.012453 
L 449.553294 166.812558 
L 453.828857 168.576455 
L 458.579483 170.275952 
L 463.805171 171.892447 
L 469.505922 173.414986 
L 475.681735 174.83841 
L 482.807673 176.249186 
L 490.883736 177.611824 
L 499.909925 178.903043 
L 510.361301 180.161999 
L 522.237865 181.357151 
L 535.539616 182.470116 
L 551.216681 183.552122 
L 569.269058 184.569586 
L 590.646872 185.543507 
L 614.4 186.413119 
L 614.4 186.413119 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_gp1-line2d_32">
    <path d="M 355.490909 364 
L 355.490909 24 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31a_gp1-line2d_33">
    <path d="M 407.272727 364 
L 407.272727 24 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31a_gp1-line2d_34">
    <path d="M 44.8 194 
L 614.4 194 
" clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31a_gp1-patch_3">
    <path d="M 303.709091 364 
L 303.709091 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_gp1-patch_4">
    <path d="M 44.8 194 
L 614.4 194 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_gp1-text_14">
    <g style="fill: currentColor" transform="translate(387.381818 188) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez31a_gp1-DejaVuSans-Oblique-3d" d="M 838 4666 
L 4500 4666 
L 4409 4184 
L 794 531 
L 3769 531 
L 3669 0 
L -141 0 
L -50 481 
L 3566 4134 
L 738 4134 
L 838 4666 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_gp1-DejaVuSans-Oblique-48" d="M 3078 2063 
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
      <path id="analisi1_lez31a_gp1-DejaVuSans-Oblique-55" d="M 2853 2969 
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
      <path id="analisi1_lez31a_gp1-DejaVuSans-Oblique-52" d="M 1625 -91 
Q 1009 -91 651 289 
Q 294 669 294 1325 
Q 294 1706 417 2101 
Q 541 2497 738 2766 
Q 1047 3184 1428 3384 
Q 1809 3584 2291 3584 
Q 2888 3584 3255 3212 
Q 3622 2841 3622 2241 
Q 3622 1825 3500 1412 
Q 3378 1000 3181 728 
Q 2875 309 2494 109 
Q 2113 -91 1625 -91 
z
M 891 1344 
Q 891 869 1089 633 
Q 1288 397 1691 397 
Q 2269 397 2648 901 
Q 3028 1406 3028 2181 
Q 3028 2634 2825 2865 
Q 2622 3097 2228 3097 
Q 1903 3097 1650 2945 
Q 1397 2794 1197 2484 
Q 1050 2253 970 1956 
Q 891 1659 891 1344 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_gp1-DejaVuSans-1d" d="M 750 794 
L 1409 794 
L 1409 0 
L 750 0 
L 750 794 
z
M 750 3309 
L 1409 3309 
L 1409 2516 
L 750 2516 
L 750 3309 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_gp1-DejaVuSans-Oblique-5b" d="M 3841 3500 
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
      <path id="analisi1_lez31a_gp1-DejaVuSans-20" d="M 678 2906 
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
      <path id="analisi1_lez31a_gp1-DejaVuSans-16" d="M 2597 2516 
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
      <path id="analisi1_lez31a_gp1-DejaVuSans-12" d="M 1625 4666 
L 2156 4666 
L 531 -594 
L 0 -594 
L 1625 4666 
z
" transform="scale(0.015625)"/>
     </defs>
     <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-Oblique-3d" transform="translate(0 0.78125)"/>
     <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-Oblique-48" transform="translate(68.505859 0.78125)"/>
     <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-Oblique-55" transform="translate(130.029297 0.78125)"/>
     <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-Oblique-52" transform="translate(171.142578 0.78125)"/>
     <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-1d" transform="translate(251.806641 0.78125)"/>
     <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-Oblique-5b" transform="translate(304.980469 0.78125)"/>
     <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-20" transform="translate(383.642578 0.78125)"/>
     <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-16" transform="translate(486.914062 0.78125)"/>
     <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-12" transform="translate(550.537109 0.78125)"/>
     <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-15" transform="translate(584.228516 0.78125)"/>
    </g>
   </g>
   <g id="analisi1_lez31a_gp1-line2d_35">
    <defs>
     <path id="analisi1_lez31a_gp1-m10477036ae" d="M 0 2.75 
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
    <g clip-path="url(#analisi1_lez31a_gp1-p05db6f556f)">
     <use xlink:href="#analisi1_lez31a_gp1-m10477036ae" x="381.381818" y="194" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez31a_gp1-legend_1">
    <g id="analisi1_lez31a_gp1-line2d_36">
     <path d="M 551.634687 38.408281 
L 562.634687 38.408281 
L 573.634687 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez31a_gp1-text_15">
     <!-- u(x) -->
     <g style="fill: currentColor" transform="translate(582.434687 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez31a_gp1-DejaVuSans-58" d="M 544 1381 
L 544 3500 
L 1119 3500 
L 1119 1403 
Q 1119 906 1312 657 
Q 1506 409 1894 409 
Q 2359 409 2629 706 
Q 2900 1003 2900 1516 
L 2900 3500 
L 3475 3500 
L 3475 0 
L 2900 0 
L 2900 538 
Q 2691 219 2414 64 
Q 2138 -91 1772 -91 
Q 1169 -91 856 284 
Q 544 659 544 1381 
z
M 1991 3584 
L 1991 3584 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez31a_gp1-DejaVuSans-b" d="M 1984 4856 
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
       <path id="analisi1_lez31a_gp1-DejaVuSans-5b" d="M 3513 3500 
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
       <path id="analisi1_lez31a_gp1-DejaVuSans-c" d="M 513 4856 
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
      <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-58"/>
      <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-b" transform="translate(63.375 0)"/>
      <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-5b" transform="translate(102.390625 0)"/>
      <use xlink:href="#analisi1_lez31a_gp1-DejaVuSans-c" transform="translate(161.578125 0)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez31a_gp1-p05db6f556f">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure><p>Per determinarne lo zero:</p><p>$$u(x)=0\\quad\\Longleftrightarrow\\quad|x-1|=|x-2|,\\qquad x=\\frac32.$$</p><p>Inoltre:</p><p>$$\\lim_{x\\to1^\\pm}u(x)=-\\infty,\\qquad\\lim_{x\\to2^\\pm}u(x)=+\\infty,\\qquad\\lim_{x\\to\\pm\\infty}u(x)=0.$$</p>`
        },
        {
            id: "s31-scritto-2",
            type: "esercizio",
            title: "Scritto 2 — Punto angoloso e semitangenti",
            kind: "scritto",
            source: "integrazione",
            content: `<p>Per $u(x)=x^2+|x|$, verificare la continuità in zero, calcolare le derivate laterali e classificare il punto del grafico di ascissa zero. Determinare le due semitangenti.</p>`,
            solution: `<p>La funzione $u(x)=x^2+|x|$ è definita su $\\mathbb{R}$, è pari e soddisfa $u(0)=0$.</p><figure class="figura" data-id="analisi1_lez31b_gp1"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez31b_gp1-figure_1">
  <g id="analisi1_lez31b_gp1-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez31b_gp1-axes_1">
   <g id="analisi1_lez31b_gp1-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez31b_gp1-matplotlib.axis_1">
    <g id="analisi1_lez31b_gp1-xtick_1">
     <g id="analisi1_lez31b_gp1-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez31b_gp1-p4c145d8106)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_gp1-line2d_2">
      <defs>
       <path id="analisi1_lez31b_gp1-mac551497db" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez31b_gp1-mac551497db" x="44.8" y="321.5" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_gp1-text_1">
      <!-- -2 -->
      <g style="fill: currentColor" transform="translate(39.316328 336.357422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_gp1-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
        <path id="analisi1_lez31b_gp1-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-15" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_gp1-xtick_2">
     <g id="analisi1_lez31b_gp1-line2d_3">
      <path d="M 187.2 364 
L 187.2 24 
" clip-path="url(#analisi1_lez31b_gp1-p4c145d8106)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_gp1-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez31b_gp1-mac551497db" x="187.2" y="321.5" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_gp1-text_2">
      <!-- -1 -->
      <g style="fill: currentColor" transform="translate(181.716328 336.357422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_gp1-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-14" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_gp1-xtick_3">
     <g id="analisi1_lez31b_gp1-line2d_5">
      <path d="M 329.6 364 
L 329.6 24 
" clip-path="url(#analisi1_lez31b_gp1-p4c145d8106)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_gp1-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez31b_gp1-mac551497db" x="329.6" y="321.5" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_gp1-text_3">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(326.100625 336.357422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_gp1-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_gp1-xtick_4">
     <g id="analisi1_lez31b_gp1-line2d_7">
      <path d="M 472 364 
L 472 24 
" clip-path="url(#analisi1_lez31b_gp1-p4c145d8106)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_gp1-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez31b_gp1-mac551497db" x="472" y="321.5" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_gp1-text_4">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(468.500625 336.357422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_gp1-xtick_5">
     <g id="analisi1_lez31b_gp1-line2d_9">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez31b_gp1-p4c145d8106)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_gp1-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez31b_gp1-mac551497db" x="614.4" y="321.5" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_gp1-text_5">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(610.900625 336.357422) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez31b_gp1-matplotlib.axis_2">
    <g id="analisi1_lez31b_gp1-ytick_1">
     <g id="analisi1_lez31b_gp1-line2d_11">
      <path d="M 44.8 321.5 
L 614.4 321.5 
" clip-path="url(#analisi1_lez31b_gp1-p4c145d8106)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_gp1-line2d_12">
      <defs>
       <path id="analisi1_lez31b_gp1-ma493d0b233" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez31b_gp1-ma493d0b233" x="329.6" y="321.5" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_gp1-text_6">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(316.10125 325.678711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_gp1-ytick_2">
     <g id="analisi1_lez31b_gp1-line2d_13">
      <path d="M 44.8 236.5 
L 614.4 236.5 
" clip-path="url(#analisi1_lez31b_gp1-p4c145d8106)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_gp1-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez31b_gp1-ma493d0b233" x="329.6" y="236.5" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_gp1-text_7">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(316.10125 240.678711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_gp1-ytick_3">
     <g id="analisi1_lez31b_gp1-line2d_15">
      <path d="M 44.8 151.5 
L 614.4 151.5 
" clip-path="url(#analisi1_lez31b_gp1-p4c145d8106)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_gp1-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez31b_gp1-ma493d0b233" x="329.6" y="151.5" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_gp1-text_8">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(316.10125 155.678711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_gp1-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31b_gp1-ytick_4">
     <g id="analisi1_lez31b_gp1-line2d_17">
      <path d="M 44.8 66.5 
L 614.4 66.5 
" clip-path="url(#analisi1_lez31b_gp1-p4c145d8106)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31b_gp1-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez31b_gp1-ma493d0b233" x="329.6" y="66.5" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31b_gp1-text_9">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(316.10125 70.678711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31b_gp1-DejaVuSans-19" d="M 2113 2584 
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
       <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-19"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez31b_gp1-line2d_19">
    <defs>
     <path id="analisi1_lez31b_gp1-mab42dda738" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez31b_gp1-mab42dda738" x="614.4" y="321.5" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez31b_gp1-line2d_20">
    <defs>
     <path id="analisi1_lez31b_gp1-m65fa124f83" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez31b_gp1-m65fa124f83" x="329.6" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez31b_gp1-line2d_21">
    <path d="M 44.8 66.5 
L 54.776314 81.178809 
L 64.277565 94.770758 
L 73.778816 107.984299 
L 83.280067 120.819432 
L 92.781318 133.276157 
L 102.282569 145.354474 
L 111.308757 156.478374 
L 120.334946 167.26076 
L 129.361134 177.701634 
L 138.387323 187.800994 
L 147.413511 197.55884 
L 156.4397 206.975174 
L 164.990826 215.580885 
L 173.541952 223.880087 
L 182.093078 231.872777 
L 190.644204 239.558957 
L 199.195329 246.938627 
L 207.746455 254.011785 
L 215.822519 260.41055 
L 223.898582 266.535914 
L 231.974646 272.387878 
L 240.050709 277.966443 
L 248.126772 283.271608 
L 256.202836 288.303372 
L 264.278899 293.061737 
L 271.8799 297.290449 
L 279.480901 301.276979 
L 287.081902 305.021328 
L 294.682902 308.523496 
L 302.283903 311.783483 
L 309.884904 314.801288 
L 317.485905 317.576912 
L 325.086906 320.110355 
L 329.362469 321.428989 
L 329.837531 321.428989 
L 337.438532 319.031773 
L 345.039533 316.392376 
L 352.640534 313.510798 
L 360.241535 310.387038 
L 367.842535 307.021097 
L 375.443536 303.412975 
L 383.044537 299.562672 
L 390.645538 295.470187 
L 398.246539 291.135521 
L 406.322602 286.26458 
L 414.398666 281.120239 
L 422.474729 275.702498 
L 430.550792 270.011357 
L 438.626856 264.046816 
L 446.702919 257.808875 
L 454.778982 251.297534 
L 462.855046 244.512794 
L 471.406172 237.030954 
L 479.957298 229.242604 
L 488.508424 221.147743 
L 497.05955 212.746372 
L 505.610676 204.038489 
L 514.161802 195.024097 
L 523.18799 185.176378 
L 532.214178 174.987146 
L 541.240367 164.456401 
L 550.266555 153.584142 
L 559.292744 142.37037 
L 568.318932 130.815085 
L 577.820183 118.282678 
L 587.321435 105.371864 
L 596.822686 92.082641 
L 606.323937 78.41501 
L 614.4 66.5 
L 614.4 66.5 
" clip-path="url(#analisi1_lez31b_gp1-p4c145d8106)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31b_gp1-patch_3">
    <path d="M 329.6 364 
L 329.6 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31b_gp1-patch_4">
    <path d="M 44.8 321.5 
L 614.4 321.5 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31b_gp1-line2d_22">
    <defs>
     <path id="analisi1_lez31b_gp1-m016ae55aa1" d="M 0 2.75 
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
    <g clip-path="url(#analisi1_lez31b_gp1-p4c145d8106)">
     <use xlink:href="#analisi1_lez31b_gp1-m016ae55aa1" x="329.6" y="321.5" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez31b_gp1-legend_1">
    <g id="analisi1_lez31b_gp1-line2d_23">
     <path d="M 551.634687 38.408281 
L 562.634687 38.408281 
L 573.634687 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez31b_gp1-text_10">
     <!-- u(x) -->
     <g style="fill: currentColor" transform="translate(582.434687 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez31b_gp1-DejaVuSans-58" d="M 544 1381 
L 544 3500 
L 1119 3500 
L 1119 1403 
Q 1119 906 1312 657 
Q 1506 409 1894 409 
Q 2359 409 2629 706 
Q 2900 1003 2900 1516 
L 2900 3500 
L 3475 3500 
L 3475 0 
L 2900 0 
L 2900 538 
Q 2691 219 2414 64 
Q 2138 -91 1772 -91 
Q 1169 -91 856 284 
Q 544 659 544 1381 
z
M 1991 3584 
L 1991 3584 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez31b_gp1-DejaVuSans-b" d="M 1984 4856 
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
       <path id="analisi1_lez31b_gp1-DejaVuSans-5b" d="M 3513 3500 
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
       <path id="analisi1_lez31b_gp1-DejaVuSans-c" d="M 513 4856 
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
      <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-58"/>
      <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-b" transform="translate(63.375 0)"/>
      <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-5b" transform="translate(102.390625 0)"/>
      <use xlink:href="#analisi1_lez31b_gp1-DejaVuSans-c" transform="translate(161.578125 0)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez31b_gp1-p4c145d8106">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure><p>Poiché:</p><p>$$\\lim_{x\\to0}(x^2+|x|)=0,$$</p><p>è continua in zero. Per $h\\gt0$, il rapporto incrementale è:</p><p>$$\\frac{u(h)-u(0)}h=h+1,$$</p><p>quindi $u'_+(0)=1$. Per $h\\lt0$, il rapporto incrementale è $h-1$, quindi $u'_-(0)=-1$.</p><p>Le derivate laterali sono finite e diverse: $(0,0)$ è un <strong>punto angoloso</strong>. Inoltre $x^2+|x|\\ge0$, con uguaglianza soltanto per $x=0$: zero è l'<strong>unico punto di minimo assoluto</strong>.</p><p>La semitangente sinistra giace sulla retta $y=-x$ e quella destra sulla retta $y=x$.</p>`
        },
        {
            id: "s31-scritto-3",
            type: "esercizio",
            title: "Scritto 3 — Limite di una radice n-esima",
            kind: "scritto",
            source: "integrazione",
            content: `<p>Calcolare mediante uno sviluppo asintotico:</p><p>$$\\lim_{n\\to+\\infty}n\\left(\\sqrt[n]{7}-1\\right).$$</p>`,
            solution: `<p>Scriviamo:</p><p>$$\\sqrt[n]{7}=e^{(\\log7)/n}.$$</p><p>Poiché $(\\log7)/n\\to0$, dallo sviluppo $e^t=1+t+o(t)$ segue:</p><p>$$\\sqrt[n]{7}=1+\\frac{\\log7}{n}+o\\left(\\frac1n\\right).$$</p><p>Sottraendo $1$ e moltiplicando per $n$:</p><p>$$n(\\sqrt[n]{7}-1)=\\log7+o(1).$$</p><p>Il limite è quindi $\\log7$.</p>`
        },
        {
            id: "s31-scritto-4",
            type: "esercizio",
            title: "Scritto 4 — Disequazione razionale su un intervallo",
            kind: "scritto",
            source: "integrazione",
            content: `<p>Risolvere nell'intervallo $[0,4]$ la disequazione:</p><p>$$\\frac{x^2-3x-1}{(x-1)(x-2)}\\ge0,$$</p><p>precisando quali estremi sono inclusi.</p>`,
            solution: `<p>Poniamo:</p><p>$$R(x)=\\frac{x^2-3x-1}{(x-1)(x-2)}.$$</p><figure class="figura" data-id="analisi1_lez31a_gp2"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez31a_gp2-figure_1">
  <g id="analisi1_lez31a_gp2-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez31a_gp2-axes_1">
   <g id="analisi1_lez31a_gp2-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez31a_gp2-FillBetweenPolyCollection_1">
    <path d="M 200.665875 283.047619 
L 200.665875 -9447.673882 
L 201.186295 -4615.06454 
L 201.706715 -3004.362488 
L 202.227136 -2199.139194 
L 202.747556 -1716.108984 
L 203.267976 -1394.176659 
L 203.788397 -1164.301446 
L 204.308817 -991.962977 
L 204.829237 -857.983292 
L 205.349657 -750.855631 
L 205.870078 -663.25753 
L 206.390498 -590.307359 
L 206.910918 -528.625546 
L 207.431339 -475.798125 
L 207.951759 -430.054865 
L 208.472179 -390.068111 
L 208.992599 -354.822606 
L 209.51302 -323.528721 
L 210.03344 -295.563074 
L 210.55386 -270.426975 
L 211.07428 -247.716732 
L 211.594701 -227.102062 
L 212.115121 -208.310136 
L 212.635541 -191.113605 
L 213.155962 -175.321511 
L 213.676382 -160.77228 
L 214.196802 -147.328288 
L 214.717222 -134.871584 
L 215.237643 -123.300493 
L 215.758063 -112.526909 
L 216.278483 -102.474106 
L 216.798904 -93.074957 
L 217.319324 -84.270485 
L 217.839744 -76.008658 
L 218.360164 -68.243405 
L 218.880585 -60.933781 
L 219.401005 -54.043281 
L 219.921425 -47.539252 
L 220.441846 -41.392399 
L 220.962266 -35.57637 
L 221.482686 -30.067393 
L 222.003106 -24.843971 
L 222.523527 -19.886617 
L 223.043947 -15.177629 
L 223.564367 -10.700886 
L 224.084788 -6.441684 
L 224.605208 -2.386578 
L 225.125628 1.476742 
L 225.646048 5.159572 
L 226.166469 8.672291 
L 226.686889 12.024453 
L 227.207309 15.224864 
L 227.72773 18.281653 
L 228.24815 21.202335 
L 228.76857 23.993867 
L 229.28899 26.662694 
L 229.809411 29.214798 
L 230.329831 31.655731 
L 230.850251 33.990661 
L 231.370672 36.224392 
L 231.891092 38.361402 
L 232.411512 40.405866 
L 232.931932 42.361678 
L 233.452353 44.232474 
L 233.972773 46.02165 
L 234.493193 47.732383 
L 235.013614 49.367642 
L 235.534034 50.930207 
L 236.054454 52.422679 
L 236.574874 53.847492 
L 237.095295 55.206929 
L 237.615715 56.503125 
L 238.136135 57.73808 
L 238.656556 58.913668 
L 239.176976 60.031644 
L 239.697396 61.093649 
L 240.217816 62.10122 
L 240.738237 63.055793 
L 241.258657 63.95871 
L 241.779077 64.811224 
L 242.299497 65.614504 
L 242.819918 66.369636 
L 243.340338 67.077631 
L 243.860758 67.739426 
L 244.381179 68.35589 
L 244.901599 68.927822 
L 245.422019 69.455958 
L 245.942439 69.940973 
L 246.46286 70.383482 
L 246.98328 70.78404 
L 247.5037 71.143148 
L 248.024121 71.461253 
L 248.544541 71.738747 
L 249.064961 71.975973 
L 249.585381 72.173222 
L 250.105802 72.330733 
L 250.626222 72.448699 
L 251.146642 72.527264 
L 251.667063 72.566522 
L 252.187483 72.566522 
L 252.707903 72.527264 
L 253.228323 72.448699 
L 253.748744 72.330733 
L 254.269164 72.173222 
L 254.789584 71.975973 
L 255.310005 71.738747 
L 255.830425 71.461253 
L 256.350845 71.143148 
L 256.871265 70.78404 
L 257.391686 70.383482 
L 257.912106 69.940973 
L 258.432526 69.455958 
L 258.952947 68.927822 
L 259.473367 68.35589 
L 259.993787 67.739426 
L 260.514207 67.077631 
L 261.034628 66.369636 
L 261.555048 65.614504 
L 262.075468 64.811224 
L 262.595889 63.95871 
L 263.116309 63.055793 
L 263.636729 62.10122 
L 264.157149 61.093649 
L 264.67757 60.031644 
L 265.19799 58.913668 
L 265.71841 57.73808 
L 266.238831 56.503125 
L 266.759251 55.206929 
L 267.279671 53.847492 
L 267.800091 52.422679 
L 268.320512 50.930207 
L 268.840932 49.367642 
L 269.361352 47.732383 
L 269.881772 46.02165 
L 270.402193 44.232474 
L 270.922613 42.361678 
L 271.443033 40.405866 
L 271.963454 38.361402 
L 272.483874 36.224392 
L 273.004294 33.990661 
L 273.524714 31.655731 
L 274.045135 29.214798 
L 274.565555 26.662694 
L 275.085975 23.993867 
L 275.606396 21.202335 
L 276.126816 18.281653 
L 276.647236 15.224864 
L 277.167656 12.024453 
L 277.688077 8.672291 
L 278.208497 5.159572 
L 278.728917 1.476742 
L 279.249338 -2.386578 
L 279.769758 -6.441684 
L 280.290178 -10.700886 
L 280.810598 -15.177629 
L 281.331019 -19.886617 
L 281.851439 -24.843971 
L 282.371859 -30.067393 
L 282.89228 -35.57637 
L 283.4127 -41.392399 
L 283.93312 -47.539252 
L 284.45354 -54.043281 
L 284.973961 -60.933781 
L 285.494381 -68.243405 
L 286.014801 -76.008658 
L 286.535222 -84.270485 
L 287.055642 -93.074957 
L 287.576062 -102.474106 
L 288.096482 -112.526909 
L 288.616903 -123.300493 
L 289.137323 -134.871584 
L 289.657743 -147.328288 
L 290.178164 -160.77228 
L 290.698584 -175.321511 
L 291.219004 -191.113605 
L 291.739424 -208.310136 
L 292.259845 -227.102062 
L 292.780265 -247.716732 
L 293.300685 -270.426975 
L 293.821106 -295.563074 
L 294.341526 -323.528721 
L 294.861946 -354.822606 
L 295.382366 -390.068111 
L 295.902787 -430.054865 
L 296.423207 -475.798125 
L 296.943627 -528.625546 
L 297.464048 -590.307359 
L 297.984468 -663.25753 
L 298.504888 -750.855631 
L 299.025308 -857.983292 
L 299.545729 -991.962977 
L 300.066149 -1164.301446 
L 300.586569 -1394.176659 
L 301.106989 -1716.108984 
L 301.62741 -2199.139194 
L 302.14783 -3004.362488 
L 302.66825 -4615.06454 
L 303.188671 -9447.673882 
L 303.188671 283.047619 
L 303.188671 283.047619 
L 302.66825 283.047619 
L 302.14783 283.047619 
L 301.62741 283.047619 
L 301.106989 283.047619 
L 300.586569 283.047619 
L 300.066149 283.047619 
L 299.545729 283.047619 
L 299.025308 283.047619 
L 298.504888 283.047619 
L 297.984468 283.047619 
L 297.464048 283.047619 
L 296.943627 283.047619 
L 296.423207 283.047619 
L 295.902787 283.047619 
L 295.382366 283.047619 
L 294.861946 283.047619 
L 294.341526 283.047619 
L 293.821106 283.047619 
L 293.300685 283.047619 
L 292.780265 283.047619 
L 292.259845 283.047619 
L 291.739424 283.047619 
L 291.219004 283.047619 
L 290.698584 283.047619 
L 290.178164 283.047619 
L 289.657743 283.047619 
L 289.137323 283.047619 
L 288.616903 283.047619 
L 288.096482 283.047619 
L 287.576062 283.047619 
L 287.055642 283.047619 
L 286.535222 283.047619 
L 286.014801 283.047619 
L 285.494381 283.047619 
L 284.973961 283.047619 
L 284.45354 283.047619 
L 283.93312 283.047619 
L 283.4127 283.047619 
L 282.89228 283.047619 
L 282.371859 283.047619 
L 281.851439 283.047619 
L 281.331019 283.047619 
L 280.810598 283.047619 
L 280.290178 283.047619 
L 279.769758 283.047619 
L 279.249338 283.047619 
L 278.728917 283.047619 
L 278.208497 283.047619 
L 277.688077 283.047619 
L 277.167656 283.047619 
L 276.647236 283.047619 
L 276.126816 283.047619 
L 275.606396 283.047619 
L 275.085975 283.047619 
L 274.565555 283.047619 
L 274.045135 283.047619 
L 273.524714 283.047619 
L 273.004294 283.047619 
L 272.483874 283.047619 
L 271.963454 283.047619 
L 271.443033 283.047619 
L 270.922613 283.047619 
L 270.402193 283.047619 
L 269.881772 283.047619 
L 269.361352 283.047619 
L 268.840932 283.047619 
L 268.320512 283.047619 
L 267.800091 283.047619 
L 267.279671 283.047619 
L 266.759251 283.047619 
L 266.238831 283.047619 
L 265.71841 283.047619 
L 265.19799 283.047619 
L 264.67757 283.047619 
L 264.157149 283.047619 
L 263.636729 283.047619 
L 263.116309 283.047619 
L 262.595889 283.047619 
L 262.075468 283.047619 
L 261.555048 283.047619 
L 261.034628 283.047619 
L 260.514207 283.047619 
L 259.993787 283.047619 
L 259.473367 283.047619 
L 258.952947 283.047619 
L 258.432526 283.047619 
L 257.912106 283.047619 
L 257.391686 283.047619 
L 256.871265 283.047619 
L 256.350845 283.047619 
L 255.830425 283.047619 
L 255.310005 283.047619 
L 254.789584 283.047619 
L 254.269164 283.047619 
L 253.748744 283.047619 
L 253.228323 283.047619 
L 252.707903 283.047619 
L 252.187483 283.047619 
L 251.667063 283.047619 
L 251.146642 283.047619 
L 250.626222 283.047619 
L 250.105802 283.047619 
L 249.585381 283.047619 
L 249.064961 283.047619 
L 248.544541 283.047619 
L 248.024121 283.047619 
L 247.5037 283.047619 
L 246.98328 283.047619 
L 246.46286 283.047619 
L 245.942439 283.047619 
L 245.422019 283.047619 
L 244.901599 283.047619 
L 244.381179 283.047619 
L 243.860758 283.047619 
L 243.340338 283.047619 
L 242.819918 283.047619 
L 242.299497 283.047619 
L 241.779077 283.047619 
L 241.258657 283.047619 
L 240.738237 283.047619 
L 240.217816 283.047619 
L 239.697396 283.047619 
L 239.176976 283.047619 
L 238.656556 283.047619 
L 238.136135 283.047619 
L 237.615715 283.047619 
L 237.095295 283.047619 
L 236.574874 283.047619 
L 236.054454 283.047619 
L 235.534034 283.047619 
L 235.013614 283.047619 
L 234.493193 283.047619 
L 233.972773 283.047619 
L 233.452353 283.047619 
L 232.931932 283.047619 
L 232.411512 283.047619 
L 231.891092 283.047619 
L 231.370672 283.047619 
L 230.850251 283.047619 
L 230.329831 283.047619 
L 229.809411 283.047619 
L 229.28899 283.047619 
L 228.76857 283.047619 
L 228.24815 283.047619 
L 227.72773 283.047619 
L 227.207309 283.047619 
L 226.686889 283.047619 
L 226.166469 283.047619 
L 225.646048 283.047619 
L 225.125628 283.047619 
L 224.605208 283.047619 
L 224.084788 283.047619 
L 223.564367 283.047619 
L 223.043947 283.047619 
L 222.523527 283.047619 
L 222.003106 283.047619 
L 221.482686 283.047619 
L 220.962266 283.047619 
L 220.441846 283.047619 
L 219.921425 283.047619 
L 219.401005 283.047619 
L 218.880585 283.047619 
L 218.360164 283.047619 
L 217.839744 283.047619 
L 217.319324 283.047619 
L 216.798904 283.047619 
L 216.278483 283.047619 
L 215.758063 283.047619 
L 215.237643 283.047619 
L 214.717222 283.047619 
L 214.196802 283.047619 
L 213.676382 283.047619 
L 213.155962 283.047619 
L 212.635541 283.047619 
L 212.115121 283.047619 
L 211.594701 283.047619 
L 211.07428 283.047619 
L 210.55386 283.047619 
L 210.03344 283.047619 
L 209.51302 283.047619 
L 208.992599 283.047619 
L 208.472179 283.047619 
L 207.951759 283.047619 
L 207.431339 283.047619 
L 206.910918 283.047619 
L 206.390498 283.047619 
L 205.870078 283.047619 
L 205.349657 283.047619 
L 204.829237 283.047619 
L 204.308817 283.047619 
L 203.788397 283.047619 
L 203.267976 283.047619 
L 202.747556 283.047619 
L 202.227136 283.047619 
L 201.706715 283.047619 
L 201.186295 283.047619 
L 200.665875 283.047619 
z
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: #7c4dff; fill-opacity: 0.15"/>
   </g>
   <g id="analisi1_lez31a_gp2-FillBetweenPolyCollection_2">
    <defs>
     <path id="analisi1_lez31a_gp2-m2f9f8a513c" d="M 438.629273 -116.952381 
L 438.629273 -116.952381 
L 438.992123 -117.020336 
L 439.354973 -117.087854 
L 439.717822 -117.154938 
L 440.080672 -117.221592 
L 440.443522 -117.287819 
L 440.806372 -117.353623 
L 441.169221 -117.419009 
L 441.532071 -117.483979 
L 441.894921 -117.548538 
L 442.25777 -117.612688 
L 442.62062 -117.676433 
L 442.98347 -117.739778 
L 443.346319 -117.802724 
L 443.709169 -117.865276 
L 444.072019 -117.927437 
L 444.434869 -117.989211 
L 444.797718 -118.050599 
L 445.160568 -118.111607 
L 445.523418 -118.172237 
L 445.886267 -118.232492 
L 446.249117 -118.292375 
L 446.611967 -118.35189 
L 446.974816 -118.411039 
L 447.337666 -118.469827 
L 447.700516 -118.528254 
L 448.063366 -118.586326 
L 448.426215 -118.644043 
L 448.789065 -118.701411 
L 449.151915 -118.758431 
L 449.514764 -118.815106 
L 449.877614 -118.871439 
L 450.240464 -118.927433 
L 450.603313 -118.983091 
L 450.966163 -119.038415 
L 451.329013 -119.093409 
L 451.691863 -119.148074 
L 452.054712 -119.202413 
L 452.417562 -119.25643 
L 452.780412 -119.310127 
L 453.143261 -119.363505 
L 453.506111 -119.416569 
L 453.868961 -119.46932 
L 454.23181 -119.521761 
L 454.59466 -119.573894 
L 454.95751 -119.625722 
L 455.32036 -119.677248 
L 455.683209 -119.728473 
L 456.046059 -119.7794 
L 456.408909 -119.830031 
L 456.771758 -119.880369 
L 457.134608 -119.930416 
L 457.497458 -119.980174 
L 457.860307 -120.029646 
L 458.223157 -120.078834 
L 458.586007 -120.127739 
L 458.948857 -120.176365 
L 459.311706 -120.224713 
L 459.674556 -120.272786 
L 460.037406 -120.320585 
L 460.400255 -120.368113 
L 460.763105 -120.415372 
L 461.125955 -120.462364 
L 461.488804 -120.509091 
L 461.851654 -120.555554 
L 462.214504 -120.601757 
L 462.577354 -120.647701 
L 462.940203 -120.693388 
L 463.303053 -120.738819 
L 463.665903 -120.783998 
L 464.028752 -120.828925 
L 464.391602 -120.873602 
L 464.754452 -120.918033 
L 465.117301 -120.962217 
L 465.480151 -121.006158 
L 465.843001 -121.049857 
L 466.205851 -121.093316 
L 466.5687 -121.136536 
L 466.93155 -121.17952 
L 467.2944 -121.222269 
L 467.657249 -121.264784 
L 468.020099 -121.307069 
L 468.382949 -121.349123 
L 468.745798 -121.39095 
L 469.108648 -121.432551 
L 469.471498 -121.473926 
L 469.834348 -121.515079 
L 470.197197 -121.55601 
L 470.560047 -121.596722 
L 470.922897 -121.637215 
L 471.285746 -121.677492 
L 471.648596 -121.717554 
L 472.011446 -121.757402 
L 472.374295 -121.797039 
L 472.737145 -121.836465 
L 473.099995 -121.875682 
L 473.462845 -121.914692 
L 473.825694 -121.953495 
L 474.188544 -121.992095 
L 474.551394 -122.030491 
L 474.914243 -122.068686 
L 475.277093 -122.106681 
L 475.639943 -122.144477 
L 476.002792 -122.182076 
L 476.365642 -122.219479 
L 476.728492 -122.256687 
L 477.091342 -122.293702 
L 477.454191 -122.330526 
L 477.817041 -122.367159 
L 478.179891 -122.403603 
L 478.54274 -122.439859 
L 478.90559 -122.475929 
L 479.26844 -122.511814 
L 479.631289 -122.547514 
L 479.994139 -122.583032 
L 480.356989 -122.618369 
L 480.719839 -122.653526 
L 481.082688 -122.688504 
L 481.445538 -122.723304 
L 481.808388 -122.757928 
L 482.171237 -122.792376 
L 482.534087 -122.826651 
L 482.896937 -122.860752 
L 483.259786 -122.894683 
L 483.622636 -122.928442 
L 483.985486 -122.962033 
L 484.348336 -122.995455 
L 484.711185 -123.02871 
L 485.074035 -123.061799 
L 485.436885 -123.094724 
L 485.799734 -123.127485 
L 486.162584 -123.160083 
L 486.525434 -123.19252 
L 486.888283 -123.224797 
L 487.251133 -123.256914 
L 487.613983 -123.288873 
L 487.976833 -123.320674 
L 488.339682 -123.35232 
L 488.702532 -123.38381 
L 489.065382 -123.415147 
L 489.428231 -123.44633 
L 489.791081 -123.477361 
L 490.153931 -123.508241 
L 490.51678 -123.538971 
L 490.87963 -123.569552 
L 491.24248 -123.599985 
L 491.60533 -123.630271 
L 491.968179 -123.660411 
L 492.331029 -123.690405 
L 492.693879 -123.720255 
L 493.056728 -123.749962 
L 493.419578 -123.779526 
L 493.782428 -123.808949 
L 494.145277 -123.838231 
L 494.508127 -123.867374 
L 494.870977 -123.896378 
L 495.233827 -123.925244 
L 495.596676 -123.953973 
L 495.959526 -123.982566 
L 496.322376 -124.011023 
L 496.685225 -124.039346 
L 497.048075 -124.067536 
L 497.410925 -124.095593 
L 497.773774 -124.123518 
L 498.136624 -124.151313 
L 498.499474 -124.178977 
L 498.862324 -124.206511 
L 499.225173 -124.233918 
L 499.588023 -124.261196 
L 499.950873 -124.288348 
L 500.313722 -124.315373 
L 500.676572 -124.342273 
L 501.039422 -124.369049 
L 501.402271 -124.395701 
L 501.765121 -124.42223 
L 502.127971 -124.448636 
L 502.490821 -124.474922 
L 502.85367 -124.501086 
L 503.21652 -124.52713 
L 503.57937 -124.553056 
L 503.942219 -124.578863 
L 504.305069 -124.604552 
L 504.667919 -124.630124 
L 505.030768 -124.655579 
L 505.393618 -124.68092 
L 505.756468 -124.706145 
L 506.119318 -124.731256 
L 506.482167 -124.756253 
L 506.845017 -124.781138 
L 507.207867 -124.805911 
L 507.570716 -124.830572 
L 507.933566 -124.855123 
L 508.296416 -124.879563 
L 508.659265 -124.903894 
L 509.022115 -124.928116 
L 509.384965 -124.95223 
L 509.747815 -124.976237 
L 510.110664 -125.000137 
L 510.473514 -125.023931 
L 510.836364 -125.047619 
L 510.836364 -116.952381 
L 510.836364 -116.952381 
L 510.473514 -116.952381 
L 510.110664 -116.952381 
L 509.747815 -116.952381 
L 509.384965 -116.952381 
L 509.022115 -116.952381 
L 508.659265 -116.952381 
L 508.296416 -116.952381 
L 507.933566 -116.952381 
L 507.570716 -116.952381 
L 507.207867 -116.952381 
L 506.845017 -116.952381 
L 506.482167 -116.952381 
L 506.119318 -116.952381 
L 505.756468 -116.952381 
L 505.393618 -116.952381 
L 505.030768 -116.952381 
L 504.667919 -116.952381 
L 504.305069 -116.952381 
L 503.942219 -116.952381 
L 503.57937 -116.952381 
L 503.21652 -116.952381 
L 502.85367 -116.952381 
L 502.490821 -116.952381 
L 502.127971 -116.952381 
L 501.765121 -116.952381 
L 501.402271 -116.952381 
L 501.039422 -116.952381 
L 500.676572 -116.952381 
L 500.313722 -116.952381 
L 499.950873 -116.952381 
L 499.588023 -116.952381 
L 499.225173 -116.952381 
L 498.862324 -116.952381 
L 498.499474 -116.952381 
L 498.136624 -116.952381 
L 497.773774 -116.952381 
L 497.410925 -116.952381 
L 497.048075 -116.952381 
L 496.685225 -116.952381 
L 496.322376 -116.952381 
L 495.959526 -116.952381 
L 495.596676 -116.952381 
L 495.233827 -116.952381 
L 494.870977 -116.952381 
L 494.508127 -116.952381 
L 494.145277 -116.952381 
L 493.782428 -116.952381 
L 493.419578 -116.952381 
L 493.056728 -116.952381 
L 492.693879 -116.952381 
L 492.331029 -116.952381 
L 491.968179 -116.952381 
L 491.60533 -116.952381 
L 491.24248 -116.952381 
L 490.87963 -116.952381 
L 490.51678 -116.952381 
L 490.153931 -116.952381 
L 489.791081 -116.952381 
L 489.428231 -116.952381 
L 489.065382 -116.952381 
L 488.702532 -116.952381 
L 488.339682 -116.952381 
L 487.976833 -116.952381 
L 487.613983 -116.952381 
L 487.251133 -116.952381 
L 486.888283 -116.952381 
L 486.525434 -116.952381 
L 486.162584 -116.952381 
L 485.799734 -116.952381 
L 485.436885 -116.952381 
L 485.074035 -116.952381 
L 484.711185 -116.952381 
L 484.348336 -116.952381 
L 483.985486 -116.952381 
L 483.622636 -116.952381 
L 483.259786 -116.952381 
L 482.896937 -116.952381 
L 482.534087 -116.952381 
L 482.171237 -116.952381 
L 481.808388 -116.952381 
L 481.445538 -116.952381 
L 481.082688 -116.952381 
L 480.719839 -116.952381 
L 480.356989 -116.952381 
L 479.994139 -116.952381 
L 479.631289 -116.952381 
L 479.26844 -116.952381 
L 478.90559 -116.952381 
L 478.54274 -116.952381 
L 478.179891 -116.952381 
L 477.817041 -116.952381 
L 477.454191 -116.952381 
L 477.091342 -116.952381 
L 476.728492 -116.952381 
L 476.365642 -116.952381 
L 476.002792 -116.952381 
L 475.639943 -116.952381 
L 475.277093 -116.952381 
L 474.914243 -116.952381 
L 474.551394 -116.952381 
L 474.188544 -116.952381 
L 473.825694 -116.952381 
L 473.462845 -116.952381 
L 473.099995 -116.952381 
L 472.737145 -116.952381 
L 472.374295 -116.952381 
L 472.011446 -116.952381 
L 471.648596 -116.952381 
L 471.285746 -116.952381 
L 470.922897 -116.952381 
L 470.560047 -116.952381 
L 470.197197 -116.952381 
L 469.834348 -116.952381 
L 469.471498 -116.952381 
L 469.108648 -116.952381 
L 468.745798 -116.952381 
L 468.382949 -116.952381 
L 468.020099 -116.952381 
L 467.657249 -116.952381 
L 467.2944 -116.952381 
L 466.93155 -116.952381 
L 466.5687 -116.952381 
L 466.205851 -116.952381 
L 465.843001 -116.952381 
L 465.480151 -116.952381 
L 465.117301 -116.952381 
L 464.754452 -116.952381 
L 464.391602 -116.952381 
L 464.028752 -116.952381 
L 463.665903 -116.952381 
L 463.303053 -116.952381 
L 462.940203 -116.952381 
L 462.577354 -116.952381 
L 462.214504 -116.952381 
L 461.851654 -116.952381 
L 461.488804 -116.952381 
L 461.125955 -116.952381 
L 460.763105 -116.952381 
L 460.400255 -116.952381 
L 460.037406 -116.952381 
L 459.674556 -116.952381 
L 459.311706 -116.952381 
L 458.948857 -116.952381 
L 458.586007 -116.952381 
L 458.223157 -116.952381 
L 457.860307 -116.952381 
L 457.497458 -116.952381 
L 457.134608 -116.952381 
L 456.771758 -116.952381 
L 456.408909 -116.952381 
L 456.046059 -116.952381 
L 455.683209 -116.952381 
L 455.32036 -116.952381 
L 454.95751 -116.952381 
L 454.59466 -116.952381 
L 454.23181 -116.952381 
L 453.868961 -116.952381 
L 453.506111 -116.952381 
L 453.143261 -116.952381 
L 452.780412 -116.952381 
L 452.417562 -116.952381 
L 452.054712 -116.952381 
L 451.691863 -116.952381 
L 451.329013 -116.952381 
L 450.966163 -116.952381 
L 450.603313 -116.952381 
L 450.240464 -116.952381 
L 449.877614 -116.952381 
L 449.514764 -116.952381 
L 449.151915 -116.952381 
L 448.789065 -116.952381 
L 448.426215 -116.952381 
L 448.063366 -116.952381 
L 447.700516 -116.952381 
L 447.337666 -116.952381 
L 446.974816 -116.952381 
L 446.611967 -116.952381 
L 446.249117 -116.952381 
L 445.886267 -116.952381 
L 445.523418 -116.952381 
L 445.160568 -116.952381 
L 444.797718 -116.952381 
L 444.434869 -116.952381 
L 444.072019 -116.952381 
L 443.709169 -116.952381 
L 443.346319 -116.952381 
L 442.98347 -116.952381 
L 442.62062 -116.952381 
L 442.25777 -116.952381 
L 441.894921 -116.952381 
L 441.532071 -116.952381 
L 441.169221 -116.952381 
L 440.806372 -116.952381 
L 440.443522 -116.952381 
L 440.080672 -116.952381 
L 439.717822 -116.952381 
L 439.354973 -116.952381 
L 438.992123 -116.952381 
L 438.629273 -116.952381 
z
"/>
    </defs>
    <g clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)">
     <use xlink:href="#analisi1_lez31a_gp2-m2f9f8a513c" x="0" y="400" style="fill: #7c4dff; fill-opacity: 0.15"/>
    </g>
   </g>
   <g id="analisi1_lez31a_gp2-matplotlib.axis_1">
    <g id="analisi1_lez31a_gp2-xtick_1">
     <g id="analisi1_lez31a_gp2-line2d_1">
      <path d="M 96.581818 364 
L 96.581818 24 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_2">
      <defs>
       <path id="analisi1_lez31a_gp2-m3db515a805" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-m3db515a805" x="96.581818" y="283.047619" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_1">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(93.082443 297.905041) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp2-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp2-xtick_2">
     <g id="analisi1_lez31a_gp2-line2d_3">
      <path d="M 200.145455 364 
L 200.145455 24 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-m3db515a805" x="200.145455" y="283.047619" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_2">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(196.64608 297.905041) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp2-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp2-xtick_3">
     <g id="analisi1_lez31a_gp2-line2d_5">
      <path d="M 303.709091 364 
L 303.709091 24 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-m3db515a805" x="303.709091" y="283.047619" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_3">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(300.209716 297.905041) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp2-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp2-xtick_4">
     <g id="analisi1_lez31a_gp2-line2d_7">
      <path d="M 407.272727 364 
L 407.272727 24 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-m3db515a805" x="407.272727" y="283.047619" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_4">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(403.773352 297.905041) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp2-DejaVuSans-16" d="M 2597 2516 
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
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp2-xtick_5">
     <g id="analisi1_lez31a_gp2-line2d_9">
      <path d="M 438.629273 364 
L 438.629273 24 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-m3db515a805" x="438.629273" y="283.047619" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_5">
      <!-- 3.3 -->
      <g style="fill: currentColor" transform="translate(429.882555 297.905041) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp2-DejaVuSans-11" d="M 684 794 
L 1344 794 
L 1344 0 
L 684 0 
L 684 794 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-16"/>
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-16" transform="translate(95.40625 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp2-xtick_6">
     <g id="analisi1_lez31a_gp2-line2d_11">
      <path d="M 510.836364 364 
L 510.836364 24 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-m3db515a805" x="510.836364" y="283.047619" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_6">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(507.336989 297.905041) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp2-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-17"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp2-xtick_7">
     <g id="analisi1_lez31a_gp2-line2d_13">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-m3db515a805" x="614.4" y="283.047619" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_7">
      <!-- 5 -->
      <g style="fill: currentColor" transform="translate(610.900625 297.905041) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp2-DejaVuSans-18" d="M 691 4666 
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
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-18"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez31a_gp2-matplotlib.axis_2">
    <g id="analisi1_lez31a_gp2-ytick_1">
     <g id="analisi1_lez31a_gp2-line2d_15">
      <path d="M 44.8 331.619048 
L 614.4 331.619048 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_16">
      <defs>
       <path id="analisi1_lez31a_gp2-md32a1ac8bd" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-md32a1ac8bd" x="96.581818" y="331.619048" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_8">
      <!-- -3 -->
      <g style="fill: currentColor" transform="translate(79.114474 335.797759) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp2-DejaVuSans-10" d="M 313 2009 
L 1997 2009 
L 1997 1497 
L 313 1497 
L 313 2009 
z
" transform="scale(0.015625)"/>
       </defs>
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-10"/>
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-16" transform="translate(36.078125 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp2-ytick_2">
     <g id="analisi1_lez31a_gp2-line2d_17">
      <path d="M 44.8 283.047619 
L 614.4 283.047619 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_18">
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-md32a1ac8bd" x="96.581818" y="283.047619" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_9">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(83.083068 287.22633) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp2-ytick_3">
     <g id="analisi1_lez31a_gp2-line2d_19">
      <path d="M 44.8 274.952381 
L 614.4 274.952381 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_20">
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-md32a1ac8bd" x="96.581818" y="274.952381" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_10">
      <!-- 0.5 -->
      <g style="fill: currentColor" transform="translate(72.588381 279.131092) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-13"/>
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-11" transform="translate(63.625 0)"/>
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-18" transform="translate(95.40625 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp2-ytick_4">
     <g id="analisi1_lez31a_gp2-line2d_21">
      <path d="M 44.8 234.47619 
L 614.4 234.47619 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_22">
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-md32a1ac8bd" x="96.581818" y="234.47619" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_11">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(83.083068 238.654901) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp2-ytick_5">
     <g id="analisi1_lez31a_gp2-line2d_23">
      <path d="M 44.8 185.904762 
L 614.4 185.904762 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_24">
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-md32a1ac8bd" x="96.581818" y="185.904762" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_12">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(83.083068 190.083473) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp2-DejaVuSans-19" d="M 2113 2584 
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
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-19"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp2-ytick_6">
     <g id="analisi1_lez31a_gp2-line2d_25">
      <path d="M 44.8 137.333333 
L 614.4 137.333333 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_26">
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-md32a1ac8bd" x="96.581818" y="137.333333" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_13">
      <!-- 9 -->
      <g style="fill: currentColor" transform="translate(83.083068 141.512044) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez31a_gp2-DejaVuSans-1c" d="M 703 97 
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
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-1c"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp2-ytick_7">
     <g id="analisi1_lez31a_gp2-line2d_27">
      <path d="M 44.8 88.761905 
L 614.4 88.761905 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_28">
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-md32a1ac8bd" x="96.581818" y="88.761905" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_14">
      <!-- 12 -->
      <g style="fill: currentColor" transform="translate(76.084318 92.940616) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-14"/>
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-15" transform="translate(63.625 0)"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez31a_gp2-ytick_8">
     <g id="analisi1_lez31a_gp2-line2d_29">
      <path d="M 44.8 40.190476 
L 614.4 40.190476 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez31a_gp2-line2d_30">
      <g>
       <use xlink:href="#analisi1_lez31a_gp2-md32a1ac8bd" x="96.581818" y="40.190476" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez31a_gp2-text_15">
      <!-- 15 -->
      <g style="fill: currentColor" transform="translate(76.084318 44.369187) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-14"/>
       <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-18" transform="translate(63.625 0)"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez31a_gp2-line2d_31">
    <defs>
     <path id="analisi1_lez31a_gp2-m721bfd7054" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez31a_gp2-m721bfd7054" x="614.4" y="283.047619" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez31a_gp2-line2d_32">
    <defs>
     <path id="analisi1_lez31a_gp2-m13643c485b" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez31a_gp2-m13643c485b" x="96.581818" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez31a_gp2-line2d_33">
    <path d="M 44.8 279.809524 
L 54.776314 281.25312 
L 63.802502 282.783652 
L 71.878565 284.376182 
L 79.004504 285.994966 
L 85.655379 287.724341 
L 91.831193 289.557054 
L 97.531943 291.480677 
L 102.757631 293.476627 
L 107.508257 295.519322 
L 111.78382 297.575611 
L 116.059383 299.87307 
L 119.859883 302.150762 
L 123.660384 304.686484 
L 126.985822 307.150198 
L 130.311259 309.878456 
L 133.636697 312.912781 
L 136.487073 315.795164 
L 139.337448 318.97755 
L 142.187823 322.505855 
L 145.038198 326.435621 
L 147.413511 330.065571 
L 149.788824 334.06855 
L 152.164137 338.50147 
L 154.53945 343.433197 
L 156.914762 348.947849 
L 159.290075 355.149239 
L 161.190325 360.690825 
L 163.090575 366.835858 
L 164.990826 373.683715 
L 166.891076 381.356576 
L 168.791326 390.006341 
L 170.691576 399.824226 
L 170.901234 401 
L 170.901234 401 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_gp2-line2d_34">
    <path d="M 224.790265 -1 
L 225.798832 6.208027 
L 227.22402 15.325207 
L 229.12427 25.830875 
L 231.02452 34.749695 
L 232.924771 42.335348 
L 234.825021 48.783589 
L 236.725271 54.246977 
L 238.150459 57.771222 
L 239.575646 60.850131 
L 241.000834 63.517769 
L 242.426022 65.802481 
L 243.851209 67.727694 
L 245.276397 69.31255 
L 246.701585 70.5724 
L 248.126772 71.519191 
L 249.55196 72.161751 
L 250.977148 72.505996 
L 252.402335 72.555075 
L 253.827523 72.309434 
L 255.252711 71.766831 
L 256.677898 70.922284 
L 258.103086 69.767955 
L 259.528274 68.292965 
L 260.953461 66.483135 
L 262.378649 64.320636 
L 263.803837 61.783531 
L 265.229024 58.845196 
L 266.654212 55.473574 
L 268.079399 51.630236 
L 269.504587 47.269189 
L 270.929775 42.335348 
L 272.354962 36.762588 
L 273.78015 30.471216 
L 275.205338 23.364678 
L 276.630525 15.325207 
L 278.055713 6.208027 
L 279.064281 -1 
L 279.064281 -1 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_gp2-line2d_35">
    <path d="M 332.953312 401 
L 334.588157 392.342795 
L 336.488407 383.420723 
L 338.388657 375.519223 
L 340.288907 368.477595 
L 342.189158 362.166965 
L 344.089408 356.482791 
L 346.464721 350.129458 
L 348.840033 344.486488 
L 351.215346 339.445463 
L 353.590659 334.918725 
L 355.965972 330.834653 
L 358.341284 327.134165 
L 361.19166 323.131274 
L 364.042035 319.54021 
L 366.89241 316.303592 
L 369.742786 313.374052 
L 373.068224 310.292123 
L 376.393661 307.522868 
L 379.719099 305.023621 
L 383.5196 302.452822 
L 387.3201 300.144934 
L 391.595663 297.818293 
L 395.871226 295.736992 
L 400.621852 293.670503 
L 405.84754 291.652337 
L 411.54829 289.708289 
L 417.724103 287.857039 
L 424.374979 286.111018 
L 431.500917 284.477415 
L 439.101918 282.959187 
L 447.653044 281.47937 
L 457.154295 280.066877 
L 467.605671 278.741245 
L 479.482235 277.467129 
L 492.783987 276.272354 
L 507.985988 275.14134 
L 525.08824 274.099032 
L 544.565805 273.136973 
L 567.368807 272.237627 
L 594.447373 271.401415 
L 614.4 270.904762 
L 614.4 270.904762 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_gp2-line2d_36">
    <path d="M 200.145455 364 
L 200.145455 24 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31a_gp2-line2d_37">
    <path d="M 303.709091 364 
L 303.709091 24 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez31a_gp2-line2d_38">
    <path d="M 224.790265 -1 
L 225.798832 6.208027 
L 227.22402 15.325207 
L 229.12427 25.830875 
L 231.02452 34.749695 
L 232.924771 42.335348 
L 234.825021 48.783589 
L 236.725271 54.246977 
L 238.150459 57.771222 
L 239.575646 60.850131 
L 241.000834 63.517769 
L 242.426022 65.802481 
L 243.851209 67.727694 
L 245.276397 69.31255 
L 246.701585 70.5724 
L 248.126772 71.519191 
L 249.55196 72.161751 
L 250.977148 72.505996 
L 252.402335 72.555075 
L 253.827523 72.309434 
L 255.252711 71.766831 
L 256.677898 70.922284 
L 258.103086 69.767955 
L 259.528274 68.292965 
L 260.953461 66.483135 
L 262.378649 64.320636 
L 263.803837 61.783531 
L 265.229024 58.845196 
L 266.654212 55.473574 
L 268.079399 51.630236 
L 269.504587 47.269189 
L 270.929775 42.335348 
L 272.354962 36.762588 
L 273.78015 30.471216 
L 275.205338 23.364678 
L 276.630525 15.325207 
L 278.055713 6.208027 
L 279.064281 -1 
L 279.064281 -1 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #7c4dff; stroke-opacity: 0.9; stroke-width: 3.6; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_gp2-line2d_39">
    <path d="M 439.101918 282.959187 
L 447.653044 281.47937 
L 457.154295 280.066877 
L 467.605671 278.741245 
L 479.482235 277.467129 
L 492.783987 276.272354 
L 507.985988 275.14134 
L 510.836364 274.952381 
L 510.836364 274.952381 
" clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)" style="fill: none; stroke: #7c4dff; stroke-opacity: 0.9; stroke-width: 3.6; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_gp2-patch_3">
    <path d="M 96.581818 364 
L 96.581818 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_gp2-patch_4">
    <path d="M 44.8 283.047619 
L 614.4 283.047619 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez31a_gp2-text_16">
    <!-- β -->
    <g style="fill: currentColor" transform="translate(444.629273 277.047619) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez31a_gp2-DejaVuSans-346" d="M 1178 216 
L 1178 -1331 
L 600 -1331 
L 600 3478 
Q 600 4903 1931 4903 
Q 3288 4903 3288 3700 
Q 3288 2844 2750 2531 
Q 3625 2250 3625 1416 
Q 3625 -66 2119 -66 
Q 1456 -66 1178 216 
z
M 1178 966 
Q 1525 425 2141 425 
Q 3041 425 3041 1406 
Q 3041 2288 1591 2219 
L 1591 2750 
Q 2725 2750 2725 3750 
Q 2725 4434 1994 4434 
Q 1178 4434 1178 3459 
L 1178 966 
z
" transform="scale(0.015625)"/>
     </defs>
     <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-346"/>
    </g>
   </g>
   <g id="analisi1_lez31a_gp2-text_17">
    <!-- Incluso -->
    <g style="fill: currentColor" transform="translate(516.836364 268.952381) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez31a_gp2-DejaVuSans-2c" d="M 628 4666 
L 1259 4666 
L 1259 0 
L 628 0 
L 628 4666 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_gp2-DejaVuSans-51" d="M 3513 2113 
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
      <path id="analisi1_lez31a_gp2-DejaVuSans-46" d="M 3122 3366 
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
      <path id="analisi1_lez31a_gp2-DejaVuSans-4f" d="M 603 4863 
L 1178 4863 
L 1178 0 
L 603 0 
L 603 4863 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_gp2-DejaVuSans-58" d="M 544 1381 
L 544 3500 
L 1119 3500 
L 1119 1403 
Q 1119 906 1312 657 
Q 1506 409 1894 409 
Q 2359 409 2629 706 
Q 2900 1003 2900 1516 
L 2900 3500 
L 3475 3500 
L 3475 0 
L 2900 0 
L 2900 538 
Q 2691 219 2414 64 
Q 2138 -91 1772 -91 
Q 1169 -91 856 284 
Q 544 659 544 1381 
z
M 1991 3584 
L 1991 3584 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez31a_gp2-DejaVuSans-56" d="M 2834 3397 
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
      <path id="analisi1_lez31a_gp2-DejaVuSans-52" d="M 1959 3097 
Q 1497 3097 1228 2736 
Q 959 2375 959 1747 
Q 959 1119 1226 758 
Q 1494 397 1959 397 
Q 2419 397 2687 759 
Q 2956 1122 2956 1747 
Q 2956 2369 2687 2733 
Q 2419 3097 1959 3097 
z
M 1959 3584 
Q 2709 3584 3137 3096 
Q 3566 2609 3566 1747 
Q 3566 888 3137 398 
Q 2709 -91 1959 -91 
Q 1206 -91 779 398 
Q 353 888 353 1747 
Q 353 2609 779 3096 
Q 1206 3584 1959 3584 
z
" transform="scale(0.015625)"/>
     </defs>
     <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-2c"/>
     <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-51" transform="translate(29.5 0)"/>
     <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-46" transform="translate(92.875 0)"/>
     <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-4f" transform="translate(147.859375 0)"/>
     <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-58" transform="translate(175.640625 0)"/>
     <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-56" transform="translate(239.015625 0)"/>
     <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-52" transform="translate(291.109375 0)"/>
    </g>
   </g>
   <g id="analisi1_lez31a_gp2-line2d_40">
    <defs>
     <path id="analisi1_lez31a_gp2-m6a01c929b9" d="M 0 2.75 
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
    <g clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)">
     <use xlink:href="#analisi1_lez31a_gp2-m6a01c929b9" x="438.629273" y="283.047619" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez31a_gp2-line2d_41">
    <g clip-path="url(#analisi1_lez31a_gp2-pcf58e41958)">
     <use xlink:href="#analisi1_lez31a_gp2-m6a01c929b9" x="510.836364" y="274.952381" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez31a_gp2-legend_1">
    <g id="analisi1_lez31a_gp2-line2d_42">
     <path d="M 550.962656 38.408281 
L 561.962656 38.408281 
L 572.962656 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez31a_gp2-text_18">
     <!-- R(x) -->
     <g style="fill: currentColor" transform="translate(581.762656 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez31a_gp2-DejaVuSans-35" d="M 2841 2188 
Q 3044 2119 3236 1894 
Q 3428 1669 3622 1275 
L 4263 0 
L 3584 0 
L 2988 1197 
Q 2756 1666 2539 1819 
Q 2322 1972 1947 1972 
L 1259 1972 
L 1259 0 
L 628 0 
L 628 4666 
L 2053 4666 
Q 2853 4666 3247 4331 
Q 3641 3997 3641 3322 
Q 3641 2881 3436 2590 
Q 3231 2300 2841 2188 
z
M 1259 4147 
L 1259 2491 
L 2053 2491 
Q 2509 2491 2742 2702 
Q 2975 2913 2975 3322 
Q 2975 3731 2742 3939 
Q 2509 4147 2053 4147 
L 1259 4147 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez31a_gp2-DejaVuSans-b" d="M 1984 4856 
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
       <path id="analisi1_lez31a_gp2-DejaVuSans-5b" d="M 3513 3500 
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
       <path id="analisi1_lez31a_gp2-DejaVuSans-c" d="M 513 4856 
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
      <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-35"/>
      <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-b" transform="translate(69.484375 0)"/>
      <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-5b" transform="translate(108.5 0)"/>
      <use xlink:href="#analisi1_lez31a_gp2-DejaVuSans-c" transform="translate(167.6875 0)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez31a_gp2-pcf58e41958">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure><p>Occorre escludere $x=1,2$. Le radici del numeratore sono:</p><p>$$\\alpha=\\frac{3-\\sqrt{13}}2\\lt0,\\qquad\\beta=\\frac{3+\\sqrt{13}}2\\in(2,4).$$</p><p>In $[0,4]$, il numeratore è negativo per $x\\lt\\beta$, nullo in $\\beta$ e positivo per $x\\gt\\beta$. Il denominatore è positivo su $[0,1)$ e $(2,4]$, negativo su $(1,2)$.</p><p>Quindi $R\\lt0$ su $[0,1)$ e $(2,\\beta)$, mentre $R\\gt0$ su $(1,2)$ e $(\\beta,4]$. La soluzione è:</p><p>$$S=(1,2)\\cup[\\beta,4].$$</p><p>I punti $1,2$ sono esclusi perché annullano il denominatore; $\\beta$ è incluso perché annulla soltanto il numeratore; $4$ è incluso perché $R(4)=1/2\\gt0$.</p>`
        }
    ],

    oral_cards: [
        {
            type: "tranello",
            front: "Le funzioni $f(x)=|x|+3\\log\\left(\\frac{|x-1|}{|x-2|}\\right)$ e $g(x)=|x|+3\\log\\left(\\frac{|x|-1}{|x|-2}\\right)$ coincidono?",
            back: "No. Il dominio di $f$ è $\\mathbb{R}\\setminus\\{1,2\\}$ e $f$ non è né pari né dispari. Il dominio di $g$ è $(-\\infty,-2)\\cup(-1,1)\\cup(2,+\\infty)$ e $g$ è pari. Coincidono su $[0,1)\\cup(2,+\\infty)$."
        },
        {
            type: "formula",
            front: "Qual è la derivata della funzione iniziale f sui due semiassi?",
            back: "Per $x\\gt0$, con $x\\ne1,2$, $f'(x)=1-\\frac3{(x-1)(x-2)}=\\frac{x^2-3x-1}{(x-1)(x-2)}$. Per $x\\lt0$, $f'(x)=-1-\\frac3{(x-1)(x-2)}\\lt0$. In zero la derivata non esiste."
        },
        {
            type: "domanda",
            front: "Quali sono monotonia ed estremi locali di f?",
            back: "Posto $b=\\frac{3+\\sqrt{13}}2$, $f$ è strettamente decrescente su $(-\\infty,1)$ e $(2,b]$, crescente su $(1,2)$ e $[b,+\\infty)$. L'unico estremo locale è un minimo in $x=b$."
        },
        {
            type: "tranello",
            front: "Il punto angoloso in zero è un estremo sia per f sia per g?",
            back: "Per $f$ non è un estremo: $f'_-(0)=-\\frac52$ e $f'_+(0)=-\\frac12$, e la funzione decresce attraverso zero. Per $g$ è un massimo relativo: $g'_-(0)=\\frac12$ e $g'_+(0)=-\\frac12$."
        },
        {
            type: "domanda",
            front: "Quali asintoti ha la funzione iniziale f?",
            back: "Ha asintoti verticali $x=1$ e $x=2$: $f(x)\\to-\\infty$ da entrambi i lati di $1$ e $f(x)\\to+\\infty$ da entrambi i lati di $2$. Gli asintoti obliqui sono $y=x$ a $+\\infty$ e $y=-x$ a $-\\infty$."
        },
        {
            type: "dimostrazione",
            front: "Come si dimostrano le proprietà di parità della derivata?",
            back: "Su un dominio aperto simmetrico, per una funzione derivabile: se $u(-x)=u(x)$, derivando si ottiene $-u'(-x)=u'(x)$, quindi $u'$ è dispari. Se $u(-x)=-u(x)$, si ottiene $-u'(-x)=-u'(x)$, quindi $u'$ è pari."
        },
        {
            type: "domanda",
            front: "Come si riflettono monotonia ed estremi di una funzione pari?",
            back: "La riflessione inverte il verso di monotonia e conserva il tipo di estremo: un intervallo crescente si riflette in uno decrescente; un massimo si riflette in un massimo e un minimo in un minimo."
        },
        {
            type: "domanda",
            front: "Quali sono gli estremi relativi della funzione pari g?",
            back: "Posto $a=\\frac{3+\\sqrt{13}}2$, ci sono due minimi relativi in $x=\\pm a$, con $g(-a)=g(a)=a+3\\log\\left(\\frac{a-1}{a-2}\\right)$, e un massimo relativo angoloso in zero, con $g(0)=3\\log(1/2)$."
        },
        {
            type: "definizione",
            front: "Che cos'è un punto angoloso?",
            back: "Per una funzione $u$ definita in un intorno di $x_0$ e continua in $x_0$, il punto $(x_0,u(x_0))$ è angoloso se le derivate laterali esistono, sono finite e sono diverse. La funzione non è derivabile in $x_0$."
        },
        {
            type: "dimostrazione",
            front: "Perché nello studio di g possiamo ricavare le derivate laterali in zero dai limiti di g'?",
            back: "La funzione è continua in zero e derivabile su ciascun lato. Per Lagrange, $\\frac{g(h)-g(0)}h=g'(c_h)$ per un punto $c_h$ tra zero e $h$. Poiché $c_h\\to0$ dallo stesso lato di $h$, il limite laterale finito di $g'$ coincide con la derivata laterale."
        },
        {
            type: "formula",
            front: "Qual è la derivata seconda di g sul semiasse positivo?",
            back: "Per $x\\in(0,1)\\cup(2,+\\infty)$, $g''(x)=\\frac{3(2x-3)}{(x^2-3x+2)^2}$. Dove esiste è pari, quindi $g''(-x)=g''(x)$. In zero non esiste."
        },
        {
            type: "domanda",
            front: "Dove g è convessa e dove è concava? Ha flessi?",
            back: "È convessa su ciascuno degli intervalli $(-\\infty,-2)$ e $(2,+\\infty)$; è concava su tutto $(-1,1)$, incluso zero. Non ha flessi: in zero la concavità non cambia, mentre i rami con concavità diversa sono separati da intervalli esclusi dal dominio."
        },
        {
            type: "tranello",
            front: "Perché $x=3/2$ non è un flesso di g?",
            back: "Anche se annulla il numeratore della formula di $g''$ sul semiasse positivo, $x=3/2$ non appartiene al dominio di $g$. Non individua quindi alcun punto del grafico."
        },
        {
            type: "domanda",
            front: "Come si giustifica la concavità di g attraverso il punto angoloso?",
            back: "Su entrambi i lati di zero $g''\\lt0$, quindi le pendenze decrescono. Inoltre $g$ è continua in zero e $g'_-(0)=\\frac12\\gt-\\frac12=g'_+(0)$: il raccordo presenta un salto della pendenza verso il basso. Queste condizioni permettono la concavità su tutto $(-1,1)$."
        },
        {
            type: "definizione",
            front: "Che cosa significa $r(x)=o(g(x))$ per $x\\to0$?",
            back: "Supponendo $g(x)\\ne0$ in un intorno bucato di zero, significa $\\lim_{x\\to0}\\frac{r(x)}{g(x)}=0$: il resto è trascurabile rispetto a $g(x)$."
        },
        {
            type: "dimostrazione",
            front: "Perché $\\sin x=x+o(x)$ e $\\sin x=x(1+o(1))$ sono equivalenti?",
            back: "Sviluppando il prodotto, $x(1+o(1))=x+x\\,o(1)=x+o(x)$. Viceversa, un resto $r(x)=o(x)$ soddisfa $r(x)/x\\to0$, quindi $x+r(x)=x(1+r(x)/x)=x(1+o(1))$. Le due forme contengono la stessa informazione."
        },
        {
            type: "formula",
            front: "Quali sviluppi fondamentali si usano nel limite d'esame?",
            back: "Per $t\\to0$: $e^t=1+t+o(t)$, $\\log(1+t)=t+o(t)$, $\\sin t=t+o(t)$ e $(1+t)^\\alpha=1+\\alpha t+o(t)$. Le radici si riscrivono come esponenziali: $a^{1/n}=e^{(\\log a)/n}$."
        },
        {
            type: "domanda",
            front: "Quali sono i termini principali del numeratore e del denominatore nel limite svolto?",
            back: "Per $n\\to+\\infty$, $N(n)=(\\log5-1)\\frac{\\log n}{n}+o\\left(\\frac{\\log n}{n}\\right)$ e $D(n)=\\frac{\\log n}{n}+o\\left(\\frac{\\log n}{n}\\right)$. Raccogliendo $\\frac{\\log n}{n}$, il rapporto tende a $\\log5-1=\\log(5/e)$."
        },
        {
            type: "tranello",
            front: "Per il dominio di g basta escludere i punti $-2,-1,1,2$?",
            back: "No. Sono esclusi anche gli intervalli $(-2,-1)$ e $(1,2)$, perché l'argomento del logaritmo è negativo. La condizione è $|x|\\lt1$ oppure $|x|\\gt2$."
        },
        {
            type: "domanda",
            front: "La sola parità di una funzione garantisce una derivata nulla in zero?",
            back: "No: occorre anche la derivabilità in zero. Se una funzione pari è derivabile in zero, $u'(0)=-u'(0)$ e dunque $u'(0)=0$. La funzione $u(x)=|x|$ è pari ma non derivabile in zero."
        }
    ]
};

