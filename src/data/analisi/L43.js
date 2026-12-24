const LESSON = {
    id: "L43", date: "Lezione 46 — 21 Dic 2026",
    title: "Numeri Complessi: Forma Trigonometrica, Forma Esponenziale e Radici n-esime",
    abstract: "Dalla forma cartesiana alla forma trigonometrica ed esponenziale: modulo, argomento principale, coniugio, formula di Eulero e di De Moivre. Si arriva poi al teorema sulle radici n-esime (n radici equispaziate su una circonferenza), al Teorema Fondamentale dell'Algebra e alla proprietà delle radici complesse coniugate per polinomi a coefficienti reali.",

    sections: [
      {
        id: "s01-forma-cartesiana-coniugato",
        type: "section",
        title: "Forma cartesiana e complesso coniugato",
        icon: "🧮",
        content: `<p>Nel campo dei numeri complessi $\\mathbb{C}$, caratterizzato dall'unità immaginaria $i$ tale che $i^2 = -1$, ogni elemento può essere scritto in <strong>forma cartesiana</strong> (o algebrica):</p>
<p>$$z = x + iy, \\qquad \\text{con } x, y \\in \\mathbb{R},$$</p>
<p>dove $x = \\operatorname{Re}(z)$ è la parte reale e $y = \\operatorname{Im}(z)$ la parte immaginaria.</p>
<p>Accanto alla rappresentazione cartesiana, ogni numero complesso non nullo $z \\in \\mathbb{C} \\setminus \\{0\\}$ ammette una <strong>forma trigonometrica</strong> (o polare), individuata dalla distanza dall'origine e dall'angolo formato con il semiasse reale positivo.</p>`,
        subsections: [
          {
            subtitle: "Definizione — Coniugato di un numero complesso",
            content: `<p>Sia $z = x + iy \\in \\mathbb{C}$, con $x, y \\in \\mathbb{R}$. Si chiama <strong>complesso coniugato</strong> di $z$ il numero complesso</p>
<p>$$\\overline{z} = x - iy,$$</p>
<p>ottenuto cambiando il segno della sola parte immaginaria. Geometricamente, nel piano di Gauss $\\overline{z}$ è il punto simmetrico di $z$ rispetto all'asse reale.</p>`
          },
          {
            subtitle: "Esempio — Calcolo di alcuni coniugati",
            content: `<ol>
<li>Se $z = 3 + 4i$, allora $\\overline{z} = 3 - 4i$. Si osservi che
<p>$$z \\cdot \\overline{z} = (3+4i)(3-4i) = 9 - (4i)^2 = 9 + 16 = 25 = |z|^2 .$$</p></li>
<li>Se $z = -2 - 5i$, allora $\\overline{z} = -2 + 5i$.</li>
<li>Se $z = 7$ è reale (cioè $y = 0$), allora $\\overline{z} = 7 = z$: <strong>un numero complesso coincide con il proprio coniugato se e solo se è reale</strong>.</li>
<li>Se $z = i$, allora $\\overline{z} = -i$.</li>
</ol>`
          },
          {
            subtitle: "Osservazione — Proprietà algebriche del coniugio",
            content: `<p>Per ogni $z, w \\in \\mathbb{C}$ e ogni $k \\in \\mathbb{N}$ valgono le identità</p>
<p>$$\\overline{z + w} = \\overline{z} + \\overline{w}, \\qquad \\overline{z \\cdot w} = \\overline{z} \\cdot \\overline{w}, \\qquad \\overline{z^k} = \\left(\\overline{z}\\right)^k, \\qquad \\overline{\\overline{z}} = z .$$</p>
<p>Tutte si verificano direttamente scrivendo $z = x+iy$ e $w = u+iv$ ed eseguendo i conti sulle parti reali e immaginarie. Queste proprietà saranno lo <strong>strumento chiave</strong> nella sezione sui polinomi a coefficienti reali.</p>`
          }
        ]
      },
      {
        id: "s02-modulo-argomento",
        type: "section",
        title: "Modulo, argomento e argomento principale",
        icon: "📐",
        content: `<p>La forma trigonometrica si costruisce a partire da due dati: quanto è lontano il punto dall'origine (il modulo) e in che direzione si trova (l'argomento).</p>`,
        subsections: [
          {
            subtitle: "Definizione — Modulo e argomento",
            content: `<p>Sia $z = x + iy \\in \\mathbb{C}$. Si definisce <strong>modulo</strong> di $z$ il numero reale non negativo:</p>
<p>$$|z| = \\rho = \\sqrt{x^2 + y^2}.$$</p>
<p>Se $z \\neq 0$, si definisce <strong>argomento</strong> di $z$ un qualsiasi angolo $\\varphi \\in \\mathbb{R}$ tale che:</p>
<p>$$\\begin{cases} \\cos \\varphi = \\dfrac{x}{|z|} \\\\[2ex] \\sin \\varphi = \\dfrac{y}{|z|} \\end{cases}$$</p>
<p>In tal modo, il numero complesso si esprime nella <strong>forma trigonometrica</strong>:</p>
<p>$$z = |z| (\\cos \\varphi + i \\sin \\varphi).$$</p>`
          },
          {
            subtitle: "Osservazione — Scelta dell'argomento principale",
            content: `<p>Poiché seno e coseno sono periodiche di periodo $2\\pi$, l'argomento è definito <strong>a meno di multipli interi di $2\\pi$</strong>. Si fissa convenzionalmente l'<strong>argomento principale</strong> nell'intervallo:</p>
<p>$$\\varphi = \\arg(z) \\in (-\\pi, \\pi].$$</p>
<p>Per determinare $\\varphi$ a partire da $x$ e $y$ si applica l'arcotangente <em>tenendo conto del quadrante</em>:</p>
<ul>
<li><strong>Se $x \\gt 0$ e $y \\gt 0$</strong> (I quadrante): $\\varphi = \\arctan\\left(\\dfrac{y}{x}\\right) \\in \\left(0, \\dfrac{\\pi}{2}\\right)$;</li>
<li><strong>Se $x \\gt 0$ e $y \\lt 0$</strong> (IV quadrante): $\\varphi = \\arctan\\left(\\dfrac{y}{x}\\right) \\in \\left(-\\dfrac{\\pi}{2}, 0\\right)$;</li>
<li><strong>Se $x \\lt 0$ e $y \\gt 0$</strong> (II quadrante): $\\varphi = \\arctan\\left(\\dfrac{y}{x}\\right) + \\pi \\in \\left(\\dfrac{\\pi}{2}, \\pi\\right)$;</li>
<li><strong>Se $x \\lt 0$ e $y \\lt 0$</strong> (III quadrante): $\\varphi = \\arctan\\left(\\dfrac{y}{x}\\right) - \\pi \\in \\left(-\\pi, -\\dfrac{\\pi}{2}\\right)$.</li>
</ul>
<p>Casi limite lungo gli assi (per $z \\neq 0$): se $x = 0$ con $y \\gt 0$ allora $\\varphi = \\frac{\\pi}{2}$; se $x = 0$ con $y \\lt 0$ allora $\\varphi = -\\frac{\\pi}{2}$; se $y = 0$ con $x \\gt 0$ allora $\\varphi = 0$; se $y = 0$ con $x \\lt 0$ allora $\\varphi = \\pi$.</p>`
          },
          {
            subtitle: "Esempio — L'argomento principale nei quattro quadranti",
            content: `<p>Consideriamo quattro numeri complessi con le medesime componenti in modulo, uno per quadrante.</p>
<ol>
<li>$z_1 = 1 + i$: qui $x = 1 \\gt 0$, $y = 1 \\gt 0$, dunque
<p>$$\\frac{y}{x} = 1 \\Rightarrow \\arg(z_1) = \\arctan(1) = \\frac{\\pi}{4}.$$</p></li>
<li>$z_2 = -1 + i$: qui $x = -1 \\lt 0$, $y = 1 \\gt 0$, dunque $\\frac{y}{x} = -1$ e $\\arctan(-1) = -\\frac{\\pi}{4}$. Essendo nel II quadrante aggiungiamo $\\pi$:
<p>$$\\arg(z_2) = -\\frac{\\pi}{4} + \\pi = \\frac{3}{4}\\pi.$$</p></li>
<li>$z_3 = -1 - i$: qui $x = -1 \\lt 0$, $y = -1 \\lt 0$, dunque $\\frac{y}{x} = 1$ e $\\arctan(1) = \\frac{\\pi}{4}$. Essendo nel III quadrante sottraiamo $\\pi$:
<p>$$\\arg(z_3) = \\frac{\\pi}{4} - \\pi = -\\frac{3}{4}\\pi.$$</p></li>
<li>$z_4 = 1 - i$: qui $x = 1 \\gt 0$, $y = -1 \\lt 0$, dunque
<p>$$\\frac{y}{x} = -1 \\Rightarrow \\arg(z_4) = \\arctan(-1) = -\\frac{\\pi}{4}.$$</p></li>
</ol>
<figure class="figura" data-id="analisi1_lez46a_d1"><?xml version="1.0" encoding="UTF-8"?>
<svg id="analisi1_lez46a_d1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="187.865pt" height="149.696pt" viewBox="0 0 187.865 149.696" version="1.2"><style>#analisi1_lez46a_d1 [fill="rgb(0%,0%,0%)"],#analisi1_lez46a_d1 [style*="fill:rgb(0%,0%,0%)"]{fill:var(--text-primary)!important}#analisi1_lez46a_d1 [stroke="rgb(0%,0%,0%)"],#analisi1_lez46a_d1 [style*="stroke:rgb(0%,0%,0%)"]{stroke:var(--text-primary)!important}</style>
<defs>
<g>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph0-0">
<path style="stroke:none;" d=""/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph0-1">
<path style="stroke:none;" d="M 7.28125 -0.875 C 7.28125 -0.9375 7.28125 -1.046875 7.140625 -1.046875 C 7.03125 -1.046875 7.03125 -0.953125 7.03125 -0.890625 C 6.96875 -0.171875 6.625 0 6.375 0 C 5.890625 0 5.796875 -0.5 5.671875 -1.4375 L 5.53125 -2.21875 C 5.359375 -2.859375 4.875 -3.1875 4.328125 -3.375 C 5.28125 -3.625 6.0625 -4.21875 6.0625 -5 C 6.0625 -5.953125 4.921875 -6.78125 3.46875 -6.78125 L 0.34375 -6.78125 L 0.34375 -6.484375 L 0.59375 -6.484375 C 1.34375 -6.484375 1.375 -6.375 1.375 -6.015625 L 1.375 -0.78125 C 1.375 -0.421875 1.34375 -0.3125 0.59375 -0.3125 L 0.34375 -0.3125 L 0.34375 0 C 0.703125 -0.03125 1.40625 -0.03125 1.796875 -0.03125 C 2.1875 -0.03125 2.890625 -0.03125 3.25 0 L 3.25 -0.3125 L 3.015625 -0.3125 C 2.25 -0.3125 2.21875 -0.421875 2.21875 -0.78125 L 2.21875 -3.296875 L 3.375 -3.296875 C 3.53125 -3.296875 3.9375 -3.296875 4.296875 -2.953125 C 4.671875 -2.59375 4.671875 -2.28125 4.671875 -1.625 C 4.671875 -0.96875 4.671875 -0.578125 5.078125 -0.203125 C 5.484375 0.15625 6.03125 0.21875 6.328125 0.21875 C 7.109375 0.21875 7.28125 -0.59375 7.28125 -0.875 Z M 5.03125 -5 C 5.03125 -4.3125 4.796875 -3.515625 3.328125 -3.515625 L 2.21875 -3.515625 L 2.21875 -6.078125 C 2.21875 -6.3125 2.21875 -6.421875 2.4375 -6.453125 C 2.546875 -6.484375 2.828125 -6.484375 3.03125 -6.484375 C 3.921875 -6.484375 5.03125 -6.4375 5.03125 -5 Z M 5.03125 -5 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph0-2">
<path style="stroke:none;" d="M 4.125 -1.1875 C 4.125 -1.28125 4.046875 -1.296875 4 -1.296875 C 3.90625 -1.296875 3.890625 -1.25 3.859375 -1.15625 C 3.515625 -0.140625 2.625 -0.140625 2.53125 -0.140625 C 2.03125 -0.140625 1.625 -0.4375 1.40625 -0.8125 C 1.109375 -1.28125 1.109375 -1.9375 1.109375 -2.296875 L 3.875 -2.296875 C 4.09375 -2.296875 4.125 -2.296875 4.125 -2.5 C 4.125 -3.484375 3.59375 -4.453125 2.34375 -4.453125 C 1.1875 -4.453125 0.28125 -3.421875 0.28125 -2.1875 C 0.28125 -0.859375 1.328125 0.109375 2.46875 0.109375 C 3.671875 0.109375 4.125 -1 4.125 -1.1875 Z M 3.46875 -2.5 L 1.109375 -2.5 C 1.171875 -3.984375 2 -4.234375 2.34375 -4.234375 C 3.375 -4.234375 3.46875 -2.890625 3.46875 -2.5 Z M 3.46875 -2.5 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph0-3">
<path style="stroke:none;" d="M 3.296875 2.390625 C 3.296875 2.359375 3.296875 2.328125 3.125 2.171875 C 1.875 0.921875 1.5625 -0.96875 1.5625 -2.484375 C 1.5625 -4.21875 1.9375 -5.9375 3.15625 -7.1875 C 3.296875 -7.296875 3.296875 -7.328125 3.296875 -7.359375 C 3.296875 -7.421875 3.25 -7.453125 3.1875 -7.453125 C 3.09375 -7.453125 2.203125 -6.78125 1.609375 -5.515625 C 1.109375 -4.421875 0.984375 -3.3125 0.984375 -2.484375 C 0.984375 -1.703125 1.09375 -0.5 1.640625 0.609375 C 2.234375 1.84375 3.09375 2.484375 3.1875 2.484375 C 3.25 2.484375 3.296875 2.453125 3.296875 2.390625 Z M 3.296875 2.390625 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph0-4">
<path style="stroke:none;" d="M 2.875 -2.484375 C 2.875 -3.265625 2.765625 -4.46875 2.21875 -5.578125 C 1.625 -6.8125 0.765625 -7.453125 0.671875 -7.453125 C 0.609375 -7.453125 0.5625 -7.40625 0.5625 -7.359375 C 0.5625 -7.328125 0.5625 -7.296875 0.75 -7.125 C 1.734375 -6.140625 2.296875 -4.5625 2.296875 -2.484375 C 2.296875 -0.78125 1.921875 0.96875 0.703125 2.21875 C 0.5625 2.328125 0.5625 2.359375 0.5625 2.390625 C 0.5625 2.4375 0.609375 2.484375 0.671875 2.484375 C 0.765625 2.484375 1.65625 1.8125 2.25 0.546875 C 2.75 -0.546875 2.875 -1.65625 2.875 -2.484375 Z M 2.875 -2.484375 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph0-5">
<path style="stroke:none;" d="M 3.3125 0 L 3.3125 -0.3125 L 3.046875 -0.3125 C 2.265625 -0.3125 2.234375 -0.421875 2.234375 -0.78125 L 2.234375 -6.015625 C 2.234375 -6.375 2.265625 -6.484375 3.046875 -6.484375 L 3.3125 -6.484375 L 3.3125 -6.78125 C 2.96875 -6.75 2.171875 -6.75 1.796875 -6.75 C 1.40625 -6.75 0.625 -6.75 0.28125 -6.78125 L 0.28125 -6.484375 L 0.53125 -6.484375 C 1.328125 -6.484375 1.34375 -6.375 1.34375 -6.015625 L 1.34375 -0.78125 C 1.34375 -0.421875 1.328125 -0.3125 0.53125 -0.3125 L 0.28125 -0.3125 L 0.28125 0 C 0.625 -0.03125 1.40625 -0.03125 1.78125 -0.03125 C 2.171875 -0.03125 2.96875 -0.03125 3.3125 0 Z M 3.3125 0 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph0-6">
<path style="stroke:none;" d="M 8.078125 0 L 8.078125 -0.3125 C 7.5625 -0.3125 7.3125 -0.3125 7.296875 -0.609375 L 7.296875 -2.5 C 7.296875 -3.359375 7.296875 -3.671875 7 -4.03125 C 6.859375 -4.1875 6.53125 -4.390625 5.953125 -4.390625 C 5.125 -4.390625 4.6875 -3.796875 4.515625 -3.421875 C 4.375 -4.28125 3.640625 -4.390625 3.1875 -4.390625 C 2.46875 -4.390625 2 -3.96875 1.71875 -3.34375 L 1.71875 -4.390625 L 0.3125 -4.28125 L 0.3125 -3.96875 C 1.015625 -3.96875 1.09375 -3.90625 1.09375 -3.421875 L 1.09375 -0.75 C 1.09375 -0.3125 0.984375 -0.3125 0.3125 -0.3125 L 0.3125 0 L 1.4375 -0.03125 L 2.546875 0 L 2.546875 -0.3125 C 1.890625 -0.3125 1.78125 -0.3125 1.78125 -0.75 L 1.78125 -2.578125 C 1.78125 -3.625 2.484375 -4.171875 3.125 -4.171875 C 3.75 -4.171875 3.859375 -3.640625 3.859375 -3.078125 L 3.859375 -0.75 C 3.859375 -0.3125 3.75 -0.3125 3.078125 -0.3125 L 3.078125 0 L 4.203125 -0.03125 L 5.3125 0 L 5.3125 -0.3125 C 4.65625 -0.3125 4.546875 -0.3125 4.546875 -0.75 L 4.546875 -2.578125 C 4.546875 -3.625 5.25 -4.171875 5.890625 -4.171875 C 6.515625 -4.171875 6.625 -3.640625 6.625 -3.078125 L 6.625 -0.75 C 6.625 -0.3125 6.515625 -0.3125 5.84375 -0.3125 L 5.84375 0 L 6.96875 -0.03125 Z M 8.078125 0 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph0-7">
<path style="stroke:none;" d="M 7.171875 -3.453125 C 7.171875 -3.640625 6.96875 -3.640625 6.84375 -3.640625 L 0.890625 -3.640625 C 0.75 -3.640625 0.5625 -3.640625 0.5625 -3.453125 C 0.5625 -3.25 0.75 -3.25 0.890625 -3.25 L 6.828125 -3.25 C 6.96875 -3.25 7.171875 -3.25 7.171875 -3.453125 Z M 7.171875 -1.515625 C 7.171875 -1.71875 6.96875 -1.71875 6.828125 -1.71875 L 0.890625 -1.71875 C 0.75 -1.71875 0.5625 -1.71875 0.5625 -1.515625 C 0.5625 -1.328125 0.75 -1.328125 0.890625 -1.328125 L 6.84375 -1.328125 C 6.96875 -1.328125 7.171875 -1.328125 7.171875 -1.515625 Z M 7.171875 -1.515625 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph0-8">
<path style="stroke:none;" d="M 4.15625 0 L 4.15625 -0.3125 L 3.84375 -0.3125 C 2.953125 -0.3125 2.921875 -0.421875 2.921875 -0.78125 L 2.921875 -6.359375 C 2.921875 -6.59375 2.921875 -6.625 2.6875 -6.625 C 2.078125 -5.984375 1.203125 -5.984375 0.890625 -5.984375 L 0.890625 -5.671875 C 1.078125 -5.671875 1.671875 -5.671875 2.1875 -5.9375 L 2.1875 -0.78125 C 2.1875 -0.421875 2.15625 -0.3125 1.265625 -0.3125 L 0.9375 -0.3125 L 0.9375 0 C 1.296875 -0.03125 2.15625 -0.03125 2.546875 -0.03125 C 2.953125 -0.03125 3.8125 -0.03125 4.15625 0 Z M 4.15625 0 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph0-9">
<path style="stroke:none;" d="M 7.171875 -2.484375 C 7.171875 -2.6875 6.96875 -2.6875 6.84375 -2.6875 L 4.0625 -2.6875 L 4.0625 -5.46875 C 4.0625 -5.609375 4.0625 -5.796875 3.859375 -5.796875 C 3.671875 -5.796875 3.671875 -5.609375 3.671875 -5.46875 L 3.671875 -2.6875 L 0.890625 -2.6875 C 0.75 -2.6875 0.5625 -2.6875 0.5625 -2.484375 C 0.5625 -2.28125 0.75 -2.28125 0.890625 -2.28125 L 3.671875 -2.28125 L 3.671875 0.5 C 3.671875 0.640625 3.671875 0.828125 3.859375 0.828125 C 4.0625 0.828125 4.0625 0.640625 4.0625 0.5 L 4.0625 -2.28125 L 6.84375 -2.28125 C 6.96875 -2.28125 7.171875 -2.28125 7.171875 -2.484375 Z M 7.171875 -2.484375 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph1-0">
<path style="stroke:none;" d=""/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph1-1">
<path style="stroke:none;" d="M 4.328125 -1.421875 C 4.328125 -1.46875 4.28125 -1.515625 4.203125 -1.515625 C 4.109375 -1.515625 4.09375 -1.453125 4.0625 -1.390625 C 3.828125 -0.75 3.203125 -0.5625 2.875 -0.5625 C 2.671875 -0.5625 2.5 -0.609375 2.28125 -0.6875 C 1.953125 -0.8125 1.796875 -0.859375 1.59375 -0.859375 C 1.59375 -0.859375 1.40625 -0.859375 1.328125 -0.828125 C 1.859375 -1.40625 2.140625 -1.65625 2.5 -1.953125 C 2.5 -1.953125 3.125 -2.5 3.484375 -2.859375 C 4.421875 -3.78125 4.640625 -4.25 4.640625 -4.296875 C 4.640625 -4.390625 4.53125 -4.390625 4.53125 -4.390625 C 4.46875 -4.390625 4.4375 -4.375 4.375 -4.28125 C 4.078125 -3.8125 3.875 -3.640625 3.640625 -3.640625 C 3.40625 -3.640625 3.28125 -3.796875 3.125 -3.96875 C 2.9375 -4.1875 2.765625 -4.390625 2.4375 -4.390625 C 1.703125 -4.390625 1.25 -3.46875 1.25 -3.265625 C 1.25 -3.203125 1.265625 -3.15625 1.359375 -3.15625 C 1.453125 -3.15625 1.46875 -3.203125 1.484375 -3.265625 C 1.671875 -3.71875 2.25 -3.734375 2.328125 -3.734375 C 2.546875 -3.734375 2.734375 -3.65625 2.96875 -3.578125 C 3.359375 -3.421875 3.46875 -3.421875 3.734375 -3.421875 C 3.375 -3 2.53125 -2.28125 2.34375 -2.125 L 1.453125 -1.296875 C 0.78125 -0.625 0.421875 -0.0625 0.421875 0.015625 C 0.421875 0.109375 0.546875 0.109375 0.546875 0.109375 C 0.625 0.109375 0.640625 0.09375 0.703125 -0.015625 C 0.9375 -0.375 1.234375 -0.640625 1.546875 -0.640625 C 1.78125 -0.640625 1.875 -0.546875 2.125 -0.265625 C 2.296875 -0.046875 2.46875 0.109375 2.765625 0.109375 C 3.75 0.109375 4.328125 -1.15625 4.328125 -1.421875 Z M 4.328125 -1.421875 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph1-2">
<path style="stroke:none;" d="M 2.828125 -6.21875 C 2.828125 -6.40625 2.6875 -6.5625 2.453125 -6.5625 C 2.1875 -6.5625 1.921875 -6.3125 1.921875 -6.046875 C 1.921875 -5.859375 2.0625 -5.6875 2.296875 -5.6875 C 2.53125 -5.6875 2.828125 -5.90625 2.828125 -6.21875 Z M 2.90625 -1.421875 C 2.90625 -1.515625 2.828125 -1.515625 2.796875 -1.515625 C 2.6875 -1.515625 2.6875 -1.484375 2.640625 -1.34375 C 2.46875 -0.71875 2.140625 -0.109375 1.625 -0.109375 C 1.453125 -0.109375 1.390625 -0.203125 1.390625 -0.4375 C 1.390625 -0.6875 1.453125 -0.828125 1.671875 -1.4375 L 2.0625 -2.46875 C 2.1875 -2.765625 2.1875 -2.78125 2.28125 -3.046875 C 2.359375 -3.25 2.421875 -3.390625 2.421875 -3.578125 C 2.421875 -4.03125 2.09375 -4.390625 1.59375 -4.390625 C 0.671875 -4.390625 0.28125 -2.953125 0.28125 -2.859375 C 0.28125 -2.765625 0.40625 -2.765625 0.40625 -2.765625 C 0.5 -2.765625 0.515625 -2.78125 0.5625 -2.9375 C 0.828125 -3.875 1.234375 -4.171875 1.5625 -4.171875 C 1.65625 -4.171875 1.8125 -4.171875 1.8125 -3.859375 C 1.8125 -3.640625 1.75 -3.4375 1.703125 -3.34375 C 1.625 -3.078125 1.1875 -1.921875 1.03125 -1.5 C 0.921875 -1.25 0.796875 -0.921875 0.796875 -0.703125 C 0.796875 -0.234375 1.140625 0.109375 1.609375 0.109375 C 2.546875 0.109375 2.90625 -1.328125 2.90625 -1.421875 Z M 2.90625 -1.421875 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph2-0">
<path style="stroke:none;" d=""/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph2-1">
<path style="stroke:none;" d="M 3.28125 0 L 3.28125 -0.25 L 3.03125 -0.25 C 2.328125 -0.25 2.328125 -0.34375 2.328125 -0.5625 L 2.328125 -4.421875 C 2.328125 -4.609375 2.3125 -4.609375 2.125 -4.609375 C 1.671875 -4.171875 1.046875 -4.171875 0.765625 -4.171875 L 0.765625 -3.921875 C 0.921875 -3.921875 1.390625 -3.921875 1.765625 -4.109375 L 1.765625 -0.5625 C 1.765625 -0.34375 1.765625 -0.25 1.078125 -0.25 L 0.8125 -0.25 L 0.8125 0 L 2.046875 -0.03125 Z M 3.28125 0 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph2-2">
<path style="stroke:none;" d="M 3.515625 -1.265625 L 3.28125 -1.265625 C 3.25 -1.109375 3.1875 -0.703125 3.09375 -0.625 C 3.03125 -0.59375 2.5 -0.59375 2.40625 -0.59375 L 1.125 -0.59375 C 1.859375 -1.234375 2.09375 -1.4375 2.515625 -1.765625 C 3.03125 -2.171875 3.515625 -2.59375 3.515625 -3.265625 C 3.515625 -4.109375 2.78125 -4.609375 1.890625 -4.609375 C 1.015625 -4.609375 0.4375 -4.015625 0.4375 -3.375 C 0.4375 -3.015625 0.734375 -2.984375 0.8125 -2.984375 C 0.96875 -2.984375 1.171875 -3.09375 1.171875 -3.34375 C 1.171875 -3.484375 1.125 -3.71875 0.765625 -3.71875 C 0.984375 -4.21875 1.453125 -4.359375 1.78125 -4.359375 C 2.46875 -4.359375 2.84375 -3.828125 2.84375 -3.265625 C 2.84375 -2.65625 2.40625 -2.171875 2.1875 -1.921875 L 0.5 -0.265625 C 0.4375 -0.203125 0.4375 -0.1875 0.4375 0 L 3.296875 0 Z M 3.515625 -1.265625 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph2-3">
<path style="stroke:none;" d="M 3.578125 -1.203125 C 3.578125 -1.75 3.125 -2.28125 2.359375 -2.453125 C 3.09375 -2.71875 3.359375 -3.234375 3.359375 -3.65625 C 3.359375 -4.203125 2.71875 -4.609375 1.953125 -4.609375 C 1.1875 -4.609375 0.59375 -4.234375 0.59375 -3.6875 C 0.59375 -3.453125 0.75 -3.3125 0.953125 -3.3125 C 1.171875 -3.3125 1.3125 -3.484375 1.3125 -3.671875 C 1.3125 -3.875 1.171875 -4.015625 0.953125 -4.03125 C 1.203125 -4.34375 1.671875 -4.421875 1.9375 -4.421875 C 2.25 -4.421875 2.6875 -4.265625 2.6875 -3.65625 C 2.6875 -3.359375 2.59375 -3.046875 2.40625 -2.828125 C 2.171875 -2.5625 1.984375 -2.546875 1.640625 -2.53125 C 1.453125 -2.515625 1.453125 -2.515625 1.40625 -2.515625 C 1.40625 -2.515625 1.34375 -2.5 1.34375 -2.421875 C 1.34375 -2.328125 1.40625 -2.328125 1.515625 -2.328125 L 1.890625 -2.328125 C 2.4375 -2.328125 2.828125 -1.953125 2.828125 -1.203125 C 2.828125 -0.34375 2.328125 -0.078125 1.921875 -0.078125 C 1.640625 -0.078125 1.03125 -0.15625 0.75 -0.5625 C 1.078125 -0.578125 1.140625 -0.8125 1.140625 -0.953125 C 1.140625 -1.1875 0.984375 -1.34375 0.765625 -1.34375 C 0.5625 -1.34375 0.375 -1.21875 0.375 -0.9375 C 0.375 -0.28125 1.09375 0.140625 1.9375 0.140625 C 2.90625 0.140625 3.578125 -0.5 3.578125 -1.203125 Z M 3.578125 -1.203125 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph2-4">
<path style="stroke:none;" d="M 3.671875 -1.140625 L 3.671875 -1.390625 L 2.90625 -1.390625 L 2.90625 -4.484375 C 2.90625 -4.640625 2.90625 -4.6875 2.75 -4.6875 C 2.671875 -4.6875 2.640625 -4.6875 2.578125 -4.59375 L 0.265625 -1.390625 L 0.265625 -1.140625 L 2.3125 -1.140625 L 2.3125 -0.5625 C 2.3125 -0.328125 2.3125 -0.25 1.75 -0.25 L 1.5625 -0.25 L 1.5625 0 L 2.609375 -0.03125 L 3.65625 0 L 3.65625 -0.25 L 3.46875 -0.25 C 2.90625 -0.25 2.90625 -0.328125 2.90625 -0.5625 L 2.90625 -1.140625 Z M 2.359375 -1.390625 L 0.53125 -1.390625 L 2.359375 -3.9375 Z M 2.359375 -1.390625 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph3-0">
<path style="stroke:none;" d=""/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d1-glyph3-1">
<path style="stroke:none;" d="M 6.890625 -2.484375 C 6.890625 -2.6875 6.703125 -2.6875 6.5625 -2.6875 L 1.15625 -2.6875 C 1.015625 -2.6875 0.828125 -2.6875 0.828125 -2.484375 C 0.828125 -2.28125 1.015625 -2.28125 1.15625 -2.28125 L 6.5625 -2.28125 C 6.703125 -2.28125 6.890625 -2.28125 6.890625 -2.484375 Z M 6.890625 -2.484375 "/>
</symbol>
</g>
</defs>
<g id="analisi1_lez46a_d1-surface1">
<path style="fill:none;stroke-width:0.3985;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -62.362018 0.00101598 L 61.964169 0.00101598 " transform="matrix(0.997973,0,0,-0.997973,90.036412,82.981483)"/>
<path style="fill:none;stroke-width:0.3985;stroke-linecap:round;stroke-linejoin:round;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -2.070451 2.392582 C -1.694689 0.956077 -0.849226 0.278923 0.000151928 0.00101598 C -0.849226 -0.280805 -1.694689 -0.957959 -2.070451 -2.39055 " transform="matrix(0.997973,0,0,-0.997973,152.074067,82.981483)"/>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-1" x="155.784891" y="85.466436"/>
  <use xlink:href="#analisi1_lez46a_d1-glyph0-2" x="163.103499" y="85.466436"/>
  <use xlink:href="#analisi1_lez46a_d1-glyph0-3" x="167.522899" y="85.466436"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph1-1" x="171.389202" y="85.466436"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-4" x="176.449925" y="85.466436"/>
</g>
<path style="fill:none;stroke-width:0.3985;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -0.00125841 -62.363658 L -0.00125841 61.962529 " transform="matrix(0.997973,0,0,-0.997973,90.036412,82.981483)"/>
<path style="fill:none;stroke-width:0.3985;stroke-linecap:round;stroke-linejoin:round;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -2.072091 2.392824 C -1.692415 0.956319 -0.850866 0.279165 -0.00148787 0.00125841 C -0.850866 -0.280563 -1.692415 -0.957716 -2.072091 -2.390307 " transform="matrix(0,-0.997973,-0.997973,0,90.036412,20.943828)"/>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-5" x="77.664537" y="14.747052"/>
  <use xlink:href="#analisi1_lez46a_d1-glyph0-6" x="81.254741" y="14.747052"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-3" x="89.609347" y="14.747052"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph1-1" x="93.480418" y="14.747052"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-4" x="98.541141" y="14.747052"/>
</g>
<path style="fill:none;stroke-width:0.3985;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(69.999695%,69.999695%,69.999695%);stroke-opacity:1;stroke-dasharray:2.98883,2.98883;stroke-miterlimit:10;" d="M -42.521026 -28.345495 L 42.518509 -28.345495 M -42.521026 0.00101598 L 42.518509 0.00101598 M -42.521026 28.347527 L 42.518509 28.347527 M -28.34777 -42.518751 L -28.34777 42.520783 M -0.00125841 -42.518751 L -0.00125841 42.520783 M 28.345253 -42.518751 L 28.345253 42.520783 " transform="matrix(0.997973,0,0,-0.997973,90.036412,82.981483)"/>
<path style="fill:none;stroke-width:0.79701;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -0.00125841 0.00101598 L 27.781611 27.783885 " transform="matrix(0.997973,0,0,-0.997973,90.036412,82.981483)"/>
<path style="fill:none;stroke-width:0.79701;stroke-linecap:round;stroke-linejoin:round;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -2.549727 3.109816 C -2.084742 1.244338 -1.046827 0.361419 -0.000609452 0.00160825 C -1.046827 -0.363738 -2.084742 -1.246657 -2.549727 -3.112135 " transform="matrix(0.705667,-0.705667,-0.705667,-0.705667,118.044534,54.973361)"/>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph1-1" x="122.036427" y="49.489498"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph2-1" x="126.661035" y="50.98047"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-7" x="133.882371" y="49.489498"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-8" x="144.379566" y="49.489498"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-9" x="151.557985" y="49.489498"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph1-2" x="161.500285" y="49.489498"/>
</g>
<path style="fill:none;stroke-width:0.79701;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -0.00125841 0.00101598 L -27.784128 27.783885 " transform="matrix(0.997973,0,0,-0.997973,90.036412,82.981483)"/>
<path style="fill:none;stroke-width:0.79701;stroke-linecap:round;stroke-linejoin:round;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -2.550715 3.111147 C -2.08573 1.245669 -1.047815 0.36275 0.00117022 0.000171426 C -1.047815 -0.362407 -2.08573 -1.245326 -2.550715 -3.110804 " transform="matrix(-0.705667,-0.705667,-0.705667,0.705667,62.028291,54.973361)"/>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph1-1" x="7.4142" y="49.489498"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph2-2" x="12.03781" y="50.98047"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-7" x="19.259145" y="49.489498"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph3-1" x="29.754831" y="49.489498"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-8" x="37.487128" y="49.489498"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-9" x="44.665548" y="49.489498"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph1-2" x="54.610355" y="49.489498"/>
</g>
<path style="fill:none;stroke-width:0.79701;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -0.00125841 0.00101598 L -27.784128 -27.781853 " transform="matrix(0.997973,0,0,-0.997973,90.036412,82.981483)"/>
<path style="fill:none;stroke-width:0.79701;stroke-linecap:round;stroke-linejoin:round;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -2.549384 3.112135 C -2.084399 1.246657 -1.046484 0.363738 -0.000266599 -0.00160825 C -1.046484 -0.361419 -2.084399 -1.244338 -2.549384 -3.109816 " transform="matrix(-0.705667,0.705667,0.705667,0.705667,62.028291,110.989604)"/>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph1-1" x="7.4142" y="121.53918"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph2-3" x="12.03781" y="123.030153"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-7" x="19.259145" y="121.53918"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph3-1" x="29.754831" y="121.53918"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-8" x="37.487128" y="121.53918"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph3-1" x="44.668544" y="121.53918"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph1-2" x="54.610355" y="121.53918"/>
</g>
<path style="fill:none;stroke-width:0.79701;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -0.00125841 0.00101598 L 27.781611 -27.781853 " transform="matrix(0.997973,0,0,-0.997973,90.036412,82.981483)"/>
<path style="fill:none;stroke-width:0.79701;stroke-linecap:round;stroke-linejoin:round;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -2.548396 3.110804 C -2.083411 1.245326 -1.045496 0.362407 -0.00204627 -0.000171426 C -1.045496 -0.36275 -2.083411 -1.245669 -2.548396 -3.111147 " transform="matrix(0.705667,0.705667,0.705667,-0.705667,118.044534,110.989604)"/>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph1-1" x="122.036427" y="121.53918"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph2-4" x="126.661035" y="123.030153"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-7" x="133.882371" y="121.53918"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph0-8" x="144.379566" y="121.53918"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph3-1" x="151.558474" y="121.53918"/>
</g>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d1-glyph1-2" x="161.500285" y="121.53918"/>
</g>
<path style=" stroke:none;fill-rule:nonzero;fill:rgb(0%,0%,0%);fill-opacity:1;" d="M 119.816406 54.691406 C 119.816406 53.867188 119.148438 53.199219 118.324219 53.199219 C 117.503906 53.199219 116.835938 53.867188 116.835938 54.691406 C 116.835938 55.515625 117.503906 56.183594 118.324219 56.183594 C 119.148438 56.183594 119.816406 55.515625 119.816406 54.691406 Z M 119.816406 54.691406 "/>
<path style=" stroke:none;fill-rule:nonzero;fill:rgb(0%,0%,0%);fill-opacity:1;" d="M 63.238281 54.691406 C 63.238281 53.867188 62.570312 53.199219 61.746094 53.199219 C 60.921875 53.199219 60.253906 53.867188 60.253906 54.691406 C 60.253906 55.515625 60.921875 56.183594 61.746094 56.183594 C 62.570312 56.183594 63.238281 55.515625 63.238281 54.691406 Z M 63.238281 54.691406 "/>
<path style=" stroke:none;fill-rule:nonzero;fill:rgb(0%,0%,0%);fill-opacity:1;" d="M 63.238281 111.269531 C 63.238281 110.445312 62.570312 109.78125 61.746094 109.78125 C 60.921875 109.78125 60.253906 110.445312 60.253906 111.269531 C 60.253906 112.09375 60.921875 112.761719 61.746094 112.761719 C 62.570312 112.761719 63.238281 112.09375 63.238281 111.269531 Z M 63.238281 111.269531 "/>
<path style=" stroke:none;fill-rule:nonzero;fill:rgb(0%,0%,0%);fill-opacity:1;" d="M 119.816406 111.269531 C 119.816406 110.445312 119.148438 109.78125 118.324219 109.78125 C 117.503906 109.78125 116.835938 110.445312 116.835938 111.269531 C 116.835938 112.09375 117.503906 112.761719 118.324219 112.761719 C 119.148438 112.761719 119.816406 112.09375 119.816406 111.269531 Z M 119.816406 111.269531 "/>
</g>
</svg></figure>
<p>I quattro punti hanno tutti modulo $\\sqrt{2}$ e argomenti principali $\\frac{\\pi}{4}$, $\\frac{3}{4}\\pi$, $-\\frac{3}{4}\\pi$, $-\\frac{\\pi}{4}$. Si noti che $z_3 = \\overline{z_2}$ e $z_4 = \\overline{z_1}$: i punti del terzo e quarto quadrante sono i simmetrici rispetto all'asse reale di quelli del secondo e primo.</p>`
          },
          {
            subtitle: "Osservazione — Uguaglianza in forma trigonometrica",
            content: `<p>Dati due numeri complessi non nulli $z = \\rho_1 (\\cos \\varphi_1 + i \\sin \\varphi_1)$ e $w = \\rho_2 (\\cos \\varphi_2 + i \\sin \\varphi_2)$, l'uguaglianza $z = w$ sussiste se e solo se</p>
<p>$$\\begin{cases} \\rho_1 = \\rho_2 \\\\ \\varphi_1 = \\varphi_2 + 2k\\pi, \\quad k \\in \\mathbb{Z}. \\end{cases}$$</p>
<p>Due numeri complessi coincidono se e solo se hanno lo stesso modulo e argomenti che differiscono per un multiplo intero di $2\\pi$. <strong>Questa condizione è il motore di tutti i calcoli delle radici n-esime.</strong></p>`
          }
        ],
        formulas: [
          { label: "Modulo", latex: "|z| = \\rho = \\sqrt{x^2+y^2}" },
          { label: "Forma trigonometrica", latex: "z = |z|(\\cos\\varphi + i\\sin\\varphi)" },
          { label: "Argomento principale", latex: "\\arg(z) \\in (-\\pi, \\pi]" }
        ]
      },
      {
        id: "s03-esponenziale-demoivre",
        type: "section",
        title: "Forma esponenziale e formula di De Moivre",
        icon: "🌀",
        content: `<p>Grazie alla formula di Eulero, la forma trigonometrica assume una scrittura compatta ed efficace per il calcolo di prodotti, quozienti e potenze.</p>`,
        subsections: [
          {
            subtitle: "Definizione — Formula di Eulero e forma esponenziale",
            content: `<p>Per ogni $\\varphi \\in \\mathbb{R}$ si definisce l'esponenziale a esponente immaginario puro mediante</p>
<p>$$e^{i\\varphi} = \\cos \\varphi + i \\sin \\varphi.$$</p>
<p>Di conseguenza, ogni numero complesso non nullo $z \\in \\mathbb{C} \\setminus \\{0\\}$ si può scrivere nella <strong>forma esponenziale</strong></p>
<p>$$z = \\rho e^{i\\varphi},$$</p>
<p>dove $\\rho = |z|$ è il modulo e $\\varphi = \\arg(z)$ è l'argomento.</p>`
          },
          {
            subtitle: "Proposizione — Prodotto e potenza (De Moivre)",
            content: `<p>Siano $\\varphi, \\theta \\in \\mathbb{R}$ ed $n \\in \\mathbb{Z}$. Valgono:</p>
<ol>
<li><strong>Prodotto:</strong> $e^{i\\varphi} e^{i\\theta} = e^{i(\\varphi + \\theta)}$;</li>
<li><strong>Potenza (De Moivre):</strong> $(e^{i\\varphi})^n = e^{i n \\varphi}$, che in forma trigonometrica diventa
<p>$$(\\cos \\varphi + i \\sin \\varphi)^n = \\cos(n\\varphi) + i \\sin(n\\varphi).$$</p></li>
</ol>`
          },
          {
            subtitle: "Dimostrazione",
            content: `<p>Per la prima proprietà, sviluppando il prodotto secondo la definizione di Eulero:</p>
<p>$$e^{i\\varphi} e^{i\\theta} = (\\cos \\varphi + i \\sin \\varphi)(\\cos \\theta + i \\sin \\theta)$$</p>
<p>$$= (\\cos \\varphi \\cos \\theta - \\sin \\varphi \\sin \\theta) + i (\\sin \\varphi \\cos \\theta + \\cos \\varphi \\sin \\theta).$$</p>
<p>Applicando le formule di addizione</p>
<p>$$\\cos(\\varphi + \\theta) = \\cos \\varphi \\cos \\theta - \\sin \\varphi \\sin \\theta, \\qquad \\sin(\\varphi + \\theta) = \\sin \\varphi \\cos \\theta + \\cos \\varphi \\sin \\theta,$$</p>
<p>si ottiene</p>
<p>$$e^{i\\varphi} e^{i\\theta} = \\cos(\\varphi + \\theta) + i \\sin(\\varphi + \\theta) = e^{i(\\varphi + \\theta)}.$$</p>
<p>La formula di De Moivre discende direttamente per induzione su $n \\in \\mathbb{N}$ applicando la proprietà del prodotto, ed è estendibile a $n \\in \\mathbb{Z}$ osservando che $e^{-i\\varphi} = (e^{i\\varphi})^{-1}$.</p>`
          },
          {
            subtitle: "Osservazione — Esponenziale con esponente complesso arbitrario",
            content: `<p>Se $z = x + iy \\in \\mathbb{C}$, si pone</p>
<p>$$e^z = e^{x+iy} = e^x e^{iy} = e^x (\\cos y + i \\sin y).$$</p>
<ul>
<li><strong>Modulo:</strong> poiché $|e^{iy}| = \\sqrt{\\cos^2 y + \\sin^2 y} = 1$ ed $e^x \\gt 0$ per ogni $x \\in \\mathbb{R}$,
<p>$$|e^z| = |e^x e^{iy}| = |e^x| \\cdot |e^{iy}| = e^x \\cdot 1 = e^x.$$</p></li>
<li><strong>Argomento:</strong> il numero reale $y$ è <em>un</em> argomento di $e^z$. Tutti e soli gli argomenti sono allora $y + 2k\\pi$, $k \\in \\mathbb{Z}$, e si scrive sinteticamente $\\arg(e^z) \\equiv y \\pmod{2\\pi}$.</li>
</ul>`
          },
          {
            subtitle: "Esempio — Calcolo di esponenziali complessi",
            content: `<ol>
<li>Sia $w = e^{2+3i}$. Allora $|w| = e^2$ e un argomento è $y = 3$. Poiché $3 \\lt \\pi \\approx 3{,}1416$, si ha $3 \\in (-\\pi, \\pi]$ e quindi anche l'argomento principale vale $\\arg(w) = 3$.</li>
<li>Sia $w = e^{2 + \\frac{3}{2}\\pi i} = e^2 \\cdot e^{i\\frac{3}{2}\\pi}$. Poiché $e^{i\\frac{3}{2}\\pi} = \\cos\\left(\\frac{3}{2}\\pi\\right) + i \\sin\\left(\\frac{3}{2}\\pi\\right) = -i$, si ha $w = -i e^2$ con $|w| = e^2$. Qui $y = \\frac{3}{2}\\pi$ è un argomento ma <strong>non</strong> quello principale: riducendo modulo $2\\pi$ dentro $(-\\pi,\\pi]$ si trova $\\arg(w) = \\frac{3}{2}\\pi - 2\\pi = -\\frac{\\pi}{2}$.</li>
<li>Valore notevole: per $\\varphi = \\pi$ si ottiene
<p>$$e^{i\\pi} = \\cos \\pi + i \\sin \\pi = -1, \\qquad |e^{i\\pi}| = 1.$$</p></li>
</ol>`
          }
        ],
        formulas: [
          { label: "Formula di Eulero", latex: "e^{i\\varphi} = \\cos\\varphi + i\\sin\\varphi" },
          { label: "Prodotto", latex: "e^{i\\varphi}e^{i\\theta} = e^{i(\\varphi+\\theta)}" },
          { label: "De Moivre", latex: "(\\cos\\varphi + i\\sin\\varphi)^n = \\cos(n\\varphi) + i\\sin(n\\varphi)" },
          { label: "Esponenziale complesso", latex: "e^{x+iy} = e^x(\\cos y + i \\sin y), \\quad |e^{x+iy}| = e^x" }
        ]
      },
      {
        id: "s04-alert-argomento-principale",
        type: "alert_box",
        title: "Attenzione: $y$ non è sempre l'argomento principale",
        icon: "⚠️",
        content: `<p>L'argomento <strong>principale</strong> $\\arg(e^z) \\in (-\\pi, \\pi]$ è l'unico rappresentante della classe $y + 2k\\pi$ che cade in $(-\\pi, \\pi]$: in generale esso <em>non</em> coincide con $y$.</p>
<p>Per esempio, se $y = \\frac{3}{2}\\pi$ allora $y \\notin (-\\pi, \\pi]$ e bisogna sottrarre $2\\pi$:</p>
<p>$$\\frac{3}{2}\\pi - 2\\pi = -\\frac{\\pi}{2} \\in (-\\pi, \\pi] \\Rightarrow \\arg\\!\\left(e^{x + i\\frac{3}{2}\\pi}\\right) = -\\frac{\\pi}{2}.$$</p>
<p>Soltanto quando $y$ appartiene già a $(-\\pi, \\pi]$ si può concludere $\\arg(e^z) = y$.</p>`
      },
      {
        id: "s05-radici-n-esime",
        type: "section",
        title: "Radici n-esime nel campo complesso",
        icon: "🔱",
        content: `<p>Questo è il teorema operativo centrale della lezione: nel campo complesso l'equazione $z^n = w$ si risolve <em>sempre</em>, e si sa esattamente quante soluzioni ha.</p>`,
        subsections: [
          {
            subtitle: "Teorema — Radici n-esime di un numero complesso",
            content: `<p>Sia $n \\in \\mathbb{N}$ con $n \\ge 1$ e sia $w \\in \\mathbb{C}$ fissato. L'equazione $z^n = w$ ammette soluzioni in $\\mathbb{C}$ determinate come segue:</p>
<ul>
<li>Se $w = 0$, vi è l'<strong>unica</strong> soluzione $z = 0$, che è radice di molteplicità $n$ del polinomio $z^n$, poiché $z^n = (z-0)^n$.</li>
<li>Se $w \\neq 0$, scrivendo $w$ in forma esponenziale $w = |w| e^{i \\arg(w)}$, esistono <strong>esattamente $n$ radici complesse distinte</strong>:
<p>$$z_k = \\sqrt[n]{|w|} \\, e^{i \\left( \\frac{\\arg(w) + 2k\\pi}{n} \\right)}, \\qquad k = 0, 1, 2, \\dots, n-1.$$</p></li>
</ul>`
          },
          {
            subtitle: "Dimostrazione",
            content: `<p><strong>Caso $w = 0$.</strong> Se $z^n = 0$ allora, essendo $\\mathbb{C}$ privo di divisori dello zero, necessariamente $z = 0$: c'è la sola soluzione nulla.</p>
<p><strong>Caso $w \\neq 0$.</strong> In questo caso $|w| \\gt 0$ e l'argomento $\\theta = \\arg(w)$ è ben definito; inoltre ogni soluzione $z$ è anch'essa non nulla, perché $z = 0$ darebbe $w = 0$. Possiamo dunque porre $z$ in forma esponenziale incognita $z = \\rho e^{i\\varphi}$ con $\\rho \\gt 0$, e scrivere $w = |w| e^{i\\theta}$. L'equazione diventa</p>
<p>$$(\\rho e^{i\\varphi})^n = |w| e^{i\\theta} \\iff \\rho^n e^{i n\\varphi} = |w| e^{i\\theta}.$$</p>
<p>Applicando la condizione di uguaglianza in coordinate polari:</p>
<p>$$\\begin{cases} \\rho^n = |w| \\\\ n\\varphi = \\theta + 2k\\pi, \\quad k \\in \\mathbb{Z}. \\end{cases}$$</p>
<p>Essendo $\\rho \\gt 0$ e $|w| \\gt 0$, l'equazione sui moduli ammette l'unica soluzione reale positiva $\\rho = \\sqrt[n]{|w|}$. Per l'argomento si ricava</p>
<p>$$\\varphi_k = \\frac{\\theta + 2k\\pi}{n} = \\frac{\\arg(w)}{n} + \\frac{2k\\pi}{n}, \\quad k \\in \\mathbb{Z}.$$</p>
<p>Al variare di $k \\in \\{0, 1, \\dots, n-1\\}$ si ottengono $n$ valori di $\\varphi_k$ distinti modulo $2\\pi$. Per $k = n$ l'angolo risulta $\\varphi_n = \\varphi_0 + 2\\pi$, che descrive lo stesso numero complesso di $k = 0$. Pertanto <strong>le radici distinte sono esattamente $n$</strong>.</p>`
          },
          {
            subtitle: "Osservazione — Geometria delle radici n-esime",
            content: `<p>Nel piano di Gauss le $n$ radici $n$-esime di $w \\neq 0$ stanno tutte sulla circonferenza di centro l'origine e raggio $R = \\sqrt[n]{|w|}$ e, se $n \\ge 3$, formano i <strong>vertici di un poligono regolare di $n$ lati</strong> (per $n = 2$ si riducono a due punti diametralmente opposti, per $n = 1$ a un solo punto). Il motivo è che gli argomenti $\\varphi_k$ differiscono l'uno dal successivo sempre della stessa quantità $\\frac{2\\pi}{n}$: i punti sono dunque equispaziati lungo la circonferenza.</p>`
          }
        ],
        formulas: [
          { label: "Radici n-esime di $w \\neq 0$", latex: "z_k = \\sqrt[n]{|w|}\\, e^{i\\frac{\\arg(w)+2k\\pi}{n}}, \\quad k=0,\\dots,n-1" },
          { label: "Passo angolare", latex: "\\varphi_{k+1} - \\varphi_k = \\frac{2\\pi}{n}" }
        ]
      },
      {
        id: "s06-es-radici-quarte-unita",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Calcolo delle radici quarte dell'unità",
        icon: "✎",
        source: "docente",
        content: `<p>Determinare tutte le soluzioni complesse dell'equazione $z^4 = 1$.</p>`,
        steps: [
          `<p><strong>Metodo algebrico per fattorizzazione.</strong> Riscriviamo l'equazione come</p><p>$$z^4 - 1 = 0 \\iff (z^2 - 1)(z^2 + 1) = 0 \\iff (z - 1)(z + 1)(z^2 + 1) = 0.$$</p>`,
          `<p>Annullando ciascun fattore: $z - 1 = 0 \\Rightarrow z = 1$; $\\;z + 1 = 0 \\Rightarrow z = -1$; $\\;z^2 + 1 = 0 \\Rightarrow z^2 = -1 \\Rightarrow z = i$ oppure $z = -i$. Troviamo le quattro radici $\\{1, -1, i, -i\\}$.</p>`,
          `<p><strong>Metodo trigonometrico generale.</strong> Poniamo $w = 1 = 1 \\cdot e^{i(0 + 2k\\pi)}$ e $z = \\rho e^{i\\varphi}$. L'equazione $z^4 = 1$ diventa</p><p>$$\\rho^4 e^{i 4\\varphi} = 1 \\cdot e^{i 2k\\pi} \\iff \\begin{cases} \\rho^4 = 1 \\Rightarrow \\rho = \\sqrt[4]{1} = 1 \\\\ 4\\varphi = 0 + 2k\\pi \\Rightarrow \\varphi = \\dfrac{2k\\pi}{4} = \\dfrac{k\\pi}{2}, \\ k \\in \\mathbb{Z}. \\end{cases}$$</p>`,
          `<p>Valutiamo per $k = 0, 1, 2, 3$:</p><ul><li>$k = 0$: $z_0 = 1 \\cdot e^{i 0} = 1$;</li><li>$k = 1$: $z_1 = 1 \\cdot e^{i \\frac{\\pi}{2}} = i$;</li><li>$k = 2$: $z_2 = 1 \\cdot e^{i \\pi} = \\cos \\pi + i \\sin \\pi = -1$;</li><li>$k = 3$: $z_3 = 1 \\cdot e^{i \\frac{3}{2}\\pi} = \\cos\\left(\\frac{3}{2}\\pi\\right) + i \\sin\\left(\\frac{3}{2}\\pi\\right) = -i$.</li></ul>`,
          `<p>Le quattro radici dell'unità sono $1, i, -1, -i$: i due metodi forniscono, come deve essere, lo stesso insieme di soluzioni.</p>`
        ]
      },
      {
        id: "s07-es-z4-meno4",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Risoluzione dell'equazione $z^4 = -4$",
        icon: "✎",
        source: "docente",
        content: `<p>Risolvere nel campo complesso l'equazione $z^4 = -4$.</p>`,
        steps: [
          `<p>Identifichiamo il termine noto $w = -4$ e scriviamolo in forma esponenziale determinandone modulo e argomento:</p><p>$$|w| = |-4| = 4, \\qquad \\arg(w) = \\pi,$$</p><p>poiché $w$ giace sul semiasse reale negativo. Dunque $w = 4 e^{i\\pi}$.</p>`,
          `<p>Posto $z = \\rho e^{i\\varphi}$, l'equazione $z^4 = w$ equivale al sistema</p><p>$$\\begin{cases} \\rho^4 = 4 \\\\ 4\\varphi = \\pi + 2k\\pi, \\quad k \\in \\{0,1,2,3\\}. \\end{cases}$$</p>`,
          `<p>Risolvendo per $\\rho$: $\\rho = \\sqrt[4]{4} = \\sqrt[4]{2^2} = \\sqrt{2}$. Risolvendo per $\\varphi$:</p><p>$$\\varphi_k = \\frac{\\pi + 2k\\pi}{4} = \\frac{\\pi}{4} + k \\frac{\\pi}{2}.$$</p>`,
          `<p>$k = 0$: $\\; z_0 = \\sqrt{2} e^{i \\frac{\\pi}{4}} = \\sqrt{2}\\left(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\right) = \\sqrt{2}\\left(\\frac{\\sqrt{2}}{2} + i\\frac{\\sqrt{2}}{2}\\right) = 1 + i$.</p>`,
          `<p>$k = 1$: $\\; z_1 = \\sqrt{2} e^{i \\frac{3}{4}\\pi} = \\sqrt{2}\\left(-\\frac{\\sqrt{2}}{2} + i\\frac{\\sqrt{2}}{2}\\right) = -1 + i$.</p>`,
          `<p>$k = 2$: $\\; z_2 = \\sqrt{2} e^{i \\frac{5}{4}\\pi} = \\sqrt{2}\\left(-\\frac{\\sqrt{2}}{2} - i\\frac{\\sqrt{2}}{2}\\right) = -1 - i$.</p>`,
          `<p>$k = 3$: $\\; z_3 = \\sqrt{2} e^{i \\frac{7}{4}\\pi} = \\sqrt{2}\\left(\\frac{\\sqrt{2}}{2} - i\\frac{\\sqrt{2}}{2}\\right) = 1 - i$.</p>`,
          `<p>L'insieme delle soluzioni è $\\{1+i,\\, -1+i,\\, -1-i,\\, 1-i\\}$: quattro punti sulla circonferenza di raggio $\\sqrt{2}$, vertici di un quadrato.</p><figure class="figura" data-id="analisi1_lez46a_d2"><?xml version="1.0" encoding="UTF-8"?>
<svg id="analisi1_lez46a_d2" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="174.846pt" height="146.597pt" viewBox="0 0 174.846 146.597" version="1.2"><style>#analisi1_lez46a_d2 [fill="rgb(0%,0%,0%)"],#analisi1_lez46a_d2 [style*="fill:rgb(0%,0%,0%)"]{fill:var(--text-primary)!important}#analisi1_lez46a_d2 [stroke="rgb(0%,0%,0%)"],#analisi1_lez46a_d2 [style*="stroke:rgb(0%,0%,0%)"]{stroke:var(--text-primary)!important}#analisi1_lez46a_d2 [fill="rgb(0%,0%,100%)"],#analisi1_lez46a_d2 [style*="fill:rgb(0%,0%,100%)"]{fill:#5c5cff!important}[data-mode="light"] #analisi1_lez46a_d2 [fill="rgb(0%,0%,100%)"],[data-mode="light"] #analisi1_lez46a_d2 [style*="fill:rgb(0%,0%,100%)"]{fill:#0000ff!important}#analisi1_lez46a_d2 [stroke="rgb(0%,0%,100%)"],#analisi1_lez46a_d2 [style*="stroke:rgb(0%,0%,100%)"]{stroke:#5c5cff!important}[data-mode="light"] #analisi1_lez46a_d2 [stroke="rgb(0%,0%,100%)"],[data-mode="light"] #analisi1_lez46a_d2 [style*="stroke:rgb(0%,0%,100%)"]{stroke:#0000ff!important}</style>
<defs>
<g>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph0-0">
<path style="stroke:none;" d=""/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph0-1">
<path style="stroke:none;" d="M 7.28125 -0.875 C 7.28125 -0.9375 7.28125 -1.046875 7.140625 -1.046875 C 7.03125 -1.046875 7.03125 -0.953125 7.03125 -0.890625 C 6.96875 -0.171875 6.625 0 6.375 0 C 5.890625 0 5.796875 -0.5 5.671875 -1.4375 L 5.53125 -2.21875 C 5.359375 -2.859375 4.875 -3.1875 4.328125 -3.375 C 5.28125 -3.625 6.0625 -4.21875 6.0625 -5 C 6.0625 -5.953125 4.921875 -6.78125 3.46875 -6.78125 L 0.34375 -6.78125 L 0.34375 -6.484375 L 0.59375 -6.484375 C 1.34375 -6.484375 1.375 -6.375 1.375 -6.015625 L 1.375 -0.78125 C 1.375 -0.421875 1.34375 -0.3125 0.59375 -0.3125 L 0.34375 -0.3125 L 0.34375 0 C 0.703125 -0.03125 1.40625 -0.03125 1.796875 -0.03125 C 2.1875 -0.03125 2.890625 -0.03125 3.25 0 L 3.25 -0.3125 L 3.015625 -0.3125 C 2.25 -0.3125 2.21875 -0.421875 2.21875 -0.78125 L 2.21875 -3.296875 L 3.375 -3.296875 C 3.53125 -3.296875 3.9375 -3.296875 4.296875 -2.953125 C 4.671875 -2.59375 4.671875 -2.28125 4.671875 -1.625 C 4.671875 -0.96875 4.671875 -0.578125 5.078125 -0.203125 C 5.484375 0.15625 6.03125 0.21875 6.328125 0.21875 C 7.109375 0.21875 7.28125 -0.59375 7.28125 -0.875 Z M 5.03125 -5 C 5.03125 -4.3125 4.796875 -3.515625 3.328125 -3.515625 L 2.21875 -3.515625 L 2.21875 -6.078125 C 2.21875 -6.3125 2.21875 -6.421875 2.4375 -6.453125 C 2.546875 -6.484375 2.828125 -6.484375 3.03125 -6.484375 C 3.921875 -6.484375 5.03125 -6.4375 5.03125 -5 Z M 5.03125 -5 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph0-2">
<path style="stroke:none;" d="M 4.125 -1.1875 C 4.125 -1.28125 4.046875 -1.296875 4 -1.296875 C 3.90625 -1.296875 3.890625 -1.25 3.859375 -1.15625 C 3.515625 -0.140625 2.625 -0.140625 2.53125 -0.140625 C 2.03125 -0.140625 1.625 -0.4375 1.40625 -0.8125 C 1.109375 -1.28125 1.109375 -1.9375 1.109375 -2.296875 L 3.875 -2.296875 C 4.09375 -2.296875 4.125 -2.296875 4.125 -2.5 C 4.125 -3.484375 3.59375 -4.453125 2.34375 -4.453125 C 1.1875 -4.453125 0.28125 -3.421875 0.28125 -2.1875 C 0.28125 -0.859375 1.328125 0.109375 2.46875 0.109375 C 3.671875 0.109375 4.125 -1 4.125 -1.1875 Z M 3.46875 -2.5 L 1.109375 -2.5 C 1.171875 -3.984375 2 -4.234375 2.34375 -4.234375 C 3.375 -4.234375 3.46875 -2.890625 3.46875 -2.5 Z M 3.46875 -2.5 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph0-3">
<path style="stroke:none;" d="M 3.3125 0 L 3.3125 -0.3125 L 3.046875 -0.3125 C 2.265625 -0.3125 2.234375 -0.421875 2.234375 -0.78125 L 2.234375 -6.015625 C 2.234375 -6.375 2.265625 -6.484375 3.046875 -6.484375 L 3.3125 -6.484375 L 3.3125 -6.78125 C 2.96875 -6.75 2.171875 -6.75 1.796875 -6.75 C 1.40625 -6.75 0.625 -6.75 0.28125 -6.78125 L 0.28125 -6.484375 L 0.53125 -6.484375 C 1.328125 -6.484375 1.34375 -6.375 1.34375 -6.015625 L 1.34375 -0.78125 C 1.34375 -0.421875 1.328125 -0.3125 0.53125 -0.3125 L 0.28125 -0.3125 L 0.28125 0 C 0.625 -0.03125 1.40625 -0.03125 1.78125 -0.03125 C 2.171875 -0.03125 2.96875 -0.03125 3.3125 0 Z M 3.3125 0 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph0-4">
<path style="stroke:none;" d="M 8.078125 0 L 8.078125 -0.3125 C 7.5625 -0.3125 7.3125 -0.3125 7.296875 -0.609375 L 7.296875 -2.5 C 7.296875 -3.359375 7.296875 -3.671875 7 -4.03125 C 6.859375 -4.1875 6.53125 -4.390625 5.953125 -4.390625 C 5.125 -4.390625 4.6875 -3.796875 4.515625 -3.421875 C 4.375 -4.28125 3.640625 -4.390625 3.1875 -4.390625 C 2.46875 -4.390625 2 -3.96875 1.71875 -3.34375 L 1.71875 -4.390625 L 0.3125 -4.28125 L 0.3125 -3.96875 C 1.015625 -3.96875 1.09375 -3.90625 1.09375 -3.421875 L 1.09375 -0.75 C 1.09375 -0.3125 0.984375 -0.3125 0.3125 -0.3125 L 0.3125 0 L 1.4375 -0.03125 L 2.546875 0 L 2.546875 -0.3125 C 1.890625 -0.3125 1.78125 -0.3125 1.78125 -0.75 L 1.78125 -2.578125 C 1.78125 -3.625 2.484375 -4.171875 3.125 -4.171875 C 3.75 -4.171875 3.859375 -3.640625 3.859375 -3.078125 L 3.859375 -0.75 C 3.859375 -0.3125 3.75 -0.3125 3.078125 -0.3125 L 3.078125 0 L 4.203125 -0.03125 L 5.3125 0 L 5.3125 -0.3125 C 4.65625 -0.3125 4.546875 -0.3125 4.546875 -0.75 L 4.546875 -2.578125 C 4.546875 -3.625 5.25 -4.171875 5.890625 -4.171875 C 6.515625 -4.171875 6.625 -3.640625 6.625 -3.078125 L 6.625 -0.75 C 6.625 -0.3125 6.515625 -0.3125 5.84375 -0.3125 L 5.84375 0 L 6.96875 -0.03125 Z M 8.078125 0 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph0-5">
<path style="stroke:none;" d="M 7.171875 -3.453125 C 7.171875 -3.640625 6.96875 -3.640625 6.84375 -3.640625 L 0.890625 -3.640625 C 0.75 -3.640625 0.5625 -3.640625 0.5625 -3.453125 C 0.5625 -3.25 0.75 -3.25 0.890625 -3.25 L 6.828125 -3.25 C 6.96875 -3.25 7.171875 -3.25 7.171875 -3.453125 Z M 7.171875 -1.515625 C 7.171875 -1.71875 6.96875 -1.71875 6.828125 -1.71875 L 0.890625 -1.71875 C 0.75 -1.71875 0.5625 -1.71875 0.5625 -1.515625 C 0.5625 -1.328125 0.75 -1.328125 0.890625 -1.328125 L 6.84375 -1.328125 C 6.96875 -1.328125 7.171875 -1.328125 7.171875 -1.515625 Z M 7.171875 -1.515625 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph0-6">
<path style="stroke:none;" d="M 4.15625 0 L 4.15625 -0.3125 L 3.84375 -0.3125 C 2.953125 -0.3125 2.921875 -0.421875 2.921875 -0.78125 L 2.921875 -6.359375 C 2.921875 -6.59375 2.921875 -6.625 2.6875 -6.625 C 2.078125 -5.984375 1.203125 -5.984375 0.890625 -5.984375 L 0.890625 -5.671875 C 1.078125 -5.671875 1.671875 -5.671875 2.1875 -5.9375 L 2.1875 -0.78125 C 2.1875 -0.421875 2.15625 -0.3125 1.265625 -0.3125 L 0.9375 -0.3125 L 0.9375 0 C 1.296875 -0.03125 2.15625 -0.03125 2.546875 -0.03125 C 2.953125 -0.03125 3.8125 -0.03125 4.15625 0 Z M 4.15625 0 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph0-7">
<path style="stroke:none;" d="M 7.171875 -2.484375 C 7.171875 -2.6875 6.96875 -2.6875 6.84375 -2.6875 L 4.0625 -2.6875 L 4.0625 -5.46875 C 4.0625 -5.609375 4.0625 -5.796875 3.859375 -5.796875 C 3.671875 -5.796875 3.671875 -5.609375 3.671875 -5.46875 L 3.671875 -2.6875 L 0.890625 -2.6875 C 0.75 -2.6875 0.5625 -2.6875 0.5625 -2.484375 C 0.5625 -2.28125 0.75 -2.28125 0.890625 -2.28125 L 3.671875 -2.28125 L 3.671875 0.5 C 3.671875 0.640625 3.671875 0.828125 3.859375 0.828125 C 4.0625 0.828125 4.0625 0.640625 4.0625 0.5 L 4.0625 -2.28125 L 6.84375 -2.28125 C 6.96875 -2.28125 7.171875 -2.28125 7.171875 -2.484375 Z M 7.171875 -2.484375 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph1-0">
<path style="stroke:none;" d=""/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph1-1">
<path style="stroke:none;" d="M 4.328125 -1.421875 C 4.328125 -1.46875 4.28125 -1.515625 4.203125 -1.515625 C 4.109375 -1.515625 4.09375 -1.453125 4.0625 -1.390625 C 3.828125 -0.75 3.203125 -0.5625 2.875 -0.5625 C 2.671875 -0.5625 2.5 -0.609375 2.28125 -0.6875 C 1.953125 -0.8125 1.796875 -0.859375 1.59375 -0.859375 C 1.59375 -0.859375 1.40625 -0.859375 1.328125 -0.828125 C 1.859375 -1.40625 2.140625 -1.65625 2.5 -1.953125 C 2.5 -1.953125 3.125 -2.5 3.484375 -2.859375 C 4.421875 -3.78125 4.640625 -4.25 4.640625 -4.296875 C 4.640625 -4.390625 4.53125 -4.390625 4.53125 -4.390625 C 4.46875 -4.390625 4.4375 -4.375 4.375 -4.28125 C 4.078125 -3.8125 3.875 -3.640625 3.640625 -3.640625 C 3.40625 -3.640625 3.28125 -3.796875 3.125 -3.96875 C 2.9375 -4.1875 2.765625 -4.390625 2.4375 -4.390625 C 1.703125 -4.390625 1.25 -3.46875 1.25 -3.265625 C 1.25 -3.203125 1.265625 -3.15625 1.359375 -3.15625 C 1.453125 -3.15625 1.46875 -3.203125 1.484375 -3.265625 C 1.671875 -3.71875 2.25 -3.734375 2.328125 -3.734375 C 2.546875 -3.734375 2.734375 -3.65625 2.96875 -3.578125 C 3.359375 -3.421875 3.46875 -3.421875 3.734375 -3.421875 C 3.375 -3 2.53125 -2.28125 2.34375 -2.125 L 1.453125 -1.296875 C 0.78125 -0.625 0.421875 -0.0625 0.421875 0.015625 C 0.421875 0.109375 0.546875 0.109375 0.546875 0.109375 C 0.625 0.109375 0.640625 0.09375 0.703125 -0.015625 C 0.9375 -0.375 1.234375 -0.640625 1.546875 -0.640625 C 1.78125 -0.640625 1.875 -0.546875 2.125 -0.265625 C 2.296875 -0.046875 2.46875 0.109375 2.765625 0.109375 C 3.75 0.109375 4.328125 -1.15625 4.328125 -1.421875 Z M 4.328125 -1.421875 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph1-2">
<path style="stroke:none;" d="M 2.828125 -6.21875 C 2.828125 -6.40625 2.6875 -6.5625 2.453125 -6.5625 C 2.1875 -6.5625 1.921875 -6.3125 1.921875 -6.046875 C 1.921875 -5.859375 2.0625 -5.6875 2.296875 -5.6875 C 2.53125 -5.6875 2.828125 -5.90625 2.828125 -6.21875 Z M 2.90625 -1.421875 C 2.90625 -1.515625 2.828125 -1.515625 2.796875 -1.515625 C 2.6875 -1.515625 2.6875 -1.484375 2.640625 -1.34375 C 2.46875 -0.71875 2.140625 -0.109375 1.625 -0.109375 C 1.453125 -0.109375 1.390625 -0.203125 1.390625 -0.4375 C 1.390625 -0.6875 1.453125 -0.828125 1.671875 -1.4375 L 2.0625 -2.46875 C 2.1875 -2.765625 2.1875 -2.78125 2.28125 -3.046875 C 2.359375 -3.25 2.421875 -3.390625 2.421875 -3.578125 C 2.421875 -4.03125 2.09375 -4.390625 1.59375 -4.390625 C 0.671875 -4.390625 0.28125 -2.953125 0.28125 -2.859375 C 0.28125 -2.765625 0.40625 -2.765625 0.40625 -2.765625 C 0.5 -2.765625 0.515625 -2.78125 0.5625 -2.9375 C 0.828125 -3.875 1.234375 -4.171875 1.5625 -4.171875 C 1.65625 -4.171875 1.8125 -4.171875 1.8125 -3.859375 C 1.8125 -3.640625 1.75 -3.4375 1.703125 -3.34375 C 1.625 -3.078125 1.1875 -1.921875 1.03125 -1.5 C 0.921875 -1.25 0.796875 -0.921875 0.796875 -0.703125 C 0.796875 -0.234375 1.140625 0.109375 1.609375 0.109375 C 2.546875 0.109375 2.90625 -1.328125 2.90625 -1.421875 Z M 2.90625 -1.421875 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph2-0">
<path style="stroke:none;" d=""/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph2-1">
<path style="stroke:none;" d="M 3.59375 -2.21875 C 3.59375 -2.984375 3.5 -3.53125 3.171875 -4.015625 C 2.96875 -4.34375 2.53125 -4.609375 1.96875 -4.609375 C 0.359375 -4.609375 0.359375 -2.71875 0.359375 -2.21875 C 0.359375 -1.71875 0.359375 0.140625 1.96875 0.140625 C 3.59375 0.140625 3.59375 -1.71875 3.59375 -2.21875 Z M 2.953125 -2.3125 C 2.953125 -1.796875 2.953125 -1.28125 2.859375 -0.84375 C 2.71875 -0.203125 2.25 -0.0625 1.96875 -0.0625 C 1.65625 -0.0625 1.234375 -0.25 1.09375 -0.8125 C 1 -1.21875 1 -1.796875 1 -2.3125 C 1 -2.8125 1 -3.34375 1.09375 -3.734375 C 1.25 -4.28125 1.6875 -4.421875 1.96875 -4.421875 C 2.34375 -4.421875 2.71875 -4.1875 2.84375 -3.796875 C 2.953125 -3.40625 2.953125 -2.90625 2.953125 -2.3125 Z M 2.953125 -2.3125 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph2-2">
<path style="stroke:none;" d="M 3.28125 0 L 3.28125 -0.25 L 3.03125 -0.25 C 2.328125 -0.25 2.328125 -0.34375 2.328125 -0.5625 L 2.328125 -4.421875 C 2.328125 -4.609375 2.3125 -4.609375 2.125 -4.609375 C 1.671875 -4.171875 1.046875 -4.171875 0.765625 -4.171875 L 0.765625 -3.921875 C 0.921875 -3.921875 1.390625 -3.921875 1.765625 -4.109375 L 1.765625 -0.5625 C 1.765625 -0.34375 1.765625 -0.25 1.078125 -0.25 L 0.8125 -0.25 L 0.8125 0 L 2.046875 -0.03125 Z M 3.28125 0 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph2-3">
<path style="stroke:none;" d="M 3.515625 -1.265625 L 3.28125 -1.265625 C 3.25 -1.109375 3.1875 -0.703125 3.09375 -0.625 C 3.03125 -0.59375 2.5 -0.59375 2.40625 -0.59375 L 1.125 -0.59375 C 1.859375 -1.234375 2.09375 -1.4375 2.515625 -1.765625 C 3.03125 -2.171875 3.515625 -2.59375 3.515625 -3.265625 C 3.515625 -4.109375 2.78125 -4.609375 1.890625 -4.609375 C 1.015625 -4.609375 0.4375 -4.015625 0.4375 -3.375 C 0.4375 -3.015625 0.734375 -2.984375 0.8125 -2.984375 C 0.96875 -2.984375 1.171875 -3.09375 1.171875 -3.34375 C 1.171875 -3.484375 1.125 -3.71875 0.765625 -3.71875 C 0.984375 -4.21875 1.453125 -4.359375 1.78125 -4.359375 C 2.46875 -4.359375 2.84375 -3.828125 2.84375 -3.265625 C 2.84375 -2.65625 2.40625 -2.171875 2.1875 -1.921875 L 0.5 -0.265625 C 0.4375 -0.203125 0.4375 -0.1875 0.4375 0 L 3.296875 0 Z M 3.515625 -1.265625 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph2-4">
<path style="stroke:none;" d="M 3.578125 -1.203125 C 3.578125 -1.75 3.125 -2.28125 2.359375 -2.453125 C 3.09375 -2.71875 3.359375 -3.234375 3.359375 -3.65625 C 3.359375 -4.203125 2.71875 -4.609375 1.953125 -4.609375 C 1.1875 -4.609375 0.59375 -4.234375 0.59375 -3.6875 C 0.59375 -3.453125 0.75 -3.3125 0.953125 -3.3125 C 1.171875 -3.3125 1.3125 -3.484375 1.3125 -3.671875 C 1.3125 -3.875 1.171875 -4.015625 0.953125 -4.03125 C 1.203125 -4.34375 1.671875 -4.421875 1.9375 -4.421875 C 2.25 -4.421875 2.6875 -4.265625 2.6875 -3.65625 C 2.6875 -3.359375 2.59375 -3.046875 2.40625 -2.828125 C 2.171875 -2.5625 1.984375 -2.546875 1.640625 -2.53125 C 1.453125 -2.515625 1.453125 -2.515625 1.40625 -2.515625 C 1.40625 -2.515625 1.34375 -2.5 1.34375 -2.421875 C 1.34375 -2.328125 1.40625 -2.328125 1.515625 -2.328125 L 1.890625 -2.328125 C 2.4375 -2.328125 2.828125 -1.953125 2.828125 -1.203125 C 2.828125 -0.34375 2.328125 -0.078125 1.921875 -0.078125 C 1.640625 -0.078125 1.03125 -0.15625 0.75 -0.5625 C 1.078125 -0.578125 1.140625 -0.8125 1.140625 -0.953125 C 1.140625 -1.1875 0.984375 -1.34375 0.765625 -1.34375 C 0.5625 -1.34375 0.375 -1.21875 0.375 -0.9375 C 0.375 -0.28125 1.09375 0.140625 1.9375 0.140625 C 2.90625 0.140625 3.578125 -0.5 3.578125 -1.203125 Z M 3.578125 -1.203125 "/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph3-0">
<path style="stroke:none;" d=""/>
</symbol>
<symbol overflow="visible" id="analisi1_lez46a_d2-glyph3-1">
<path style="stroke:none;" d="M 6.890625 -2.484375 C 6.890625 -2.6875 6.703125 -2.6875 6.5625 -2.6875 L 1.15625 -2.6875 C 1.015625 -2.6875 0.828125 -2.6875 0.828125 -2.484375 C 0.828125 -2.28125 1.015625 -2.28125 1.15625 -2.28125 L 6.5625 -2.28125 C 6.703125 -2.28125 6.890625 -2.28125 6.890625 -2.484375 Z M 6.890625 -2.484375 "/>
</symbol>
</g>
</defs>
<g id="analisi1_lez46a_d2-surface1">
<path style="fill:none;stroke-width:0.3985;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -62.363304 -0.000492143 L 61.965825 -0.000492143 " transform="matrix(0.997259,0,0,-0.997259,89.813429,79.83154)"/>
<path style="fill:none;stroke-width:0.3985;stroke-linecap:round;stroke-linejoin:round;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -2.074052 2.392788 C -1.694104 0.955253 -0.848035 0.277614 0.00195188 -0.000492143 C -0.848035 -0.278598 -1.694104 -0.956237 -2.074052 -2.389855 " transform="matrix(0.997259,0,0,-0.997259,151.806647,79.83154)"/>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph0-1" x="155.514813" y="83.253134"/>
  <use xlink:href="#analisi1_lez46a_d2-glyph0-2" x="162.828179" y="83.253134"/>
</g>
<path style="fill:none;stroke-width:0.3985;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -0.000931185 -62.362865 L -0.000931185 61.966265 " transform="matrix(0.997259,0,0,-0.997259,89.813429,79.83154)"/>
<path style="fill:none;stroke-width:0.3985;stroke-linecap:round;stroke-linejoin:round;stroke:rgb(0%,0%,0%);stroke-opacity:1;stroke-miterlimit:10;" d="M -2.073613 2.390294 C -1.693665 0.956676 -0.851513 0.279037 -0.00152607 0.000931185 C -0.851513 -0.277175 -1.693665 -0.954814 -2.073613 -2.392349 " transform="matrix(0,-0.997259,-0.997259,0,89.813429,17.838322)"/>
<g style="fill:rgb(0%,0%,0%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph0-3" x="83.842842" y="14.130156"/>
  <use xlink:href="#analisi1_lez46a_d2-glyph0-4" x="87.430474" y="14.130156"/>
</g>
<path style="fill:none;stroke-width:0.3985;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(75%,75%,75%);stroke-opacity:1;stroke-miterlimit:10;" d="M 40.081611 -0.000492143 C 40.081611 22.138326 22.137887 40.08205 -0.000931185 40.08205 C -22.135833 40.08205 -40.083474 22.138326 -40.083474 -0.000492143 C -40.083474 -22.135394 -22.135833 -40.083035 -0.000931185 -40.083035 C 22.137887 -40.083035 40.081611 -22.135394 40.081611 -0.000492143 Z M 40.081611 -0.000492143 " transform="matrix(0.997259,0,0,-0.997259,89.813429,79.83154)"/>
<path style="fill:none;stroke-width:0.79701;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%,0%,100%);stroke-opacity:1;stroke-miterlimit:10;" d="M 28.346314 28.346753 L -28.348176 28.346753 L -28.348176 -28.347737 L 28.346314 -28.347737 Z M 28.346314 28.346753 " transform="matrix(0.997259,0,0,-0.997259,89.813429,79.83154)"/>
<path style=" stroke:none;fill-rule:nonzero;fill:rgb(0%,0%,100%);fill-opacity:1;" d="M 119.871094 51.5625 C 119.871094 50.574219 119.070312 49.773438 118.082031 49.773438 C 117.09375 49.773438 116.292969 50.574219 116.292969 51.5625 C 116.292969 52.550781 117.09375 53.351562 118.082031 53.351562 C 119.070312 53.351562 119.871094 52.550781 119.871094 51.5625 Z M 119.871094 51.5625 "/>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph1-1" x="121.592068" y="46.562"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph2-1" x="126.212367" y="48.051904"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph0-5" x="133.429527" y="46.562"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph0-6" x="143.919203" y="46.562"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph0-7" x="151.092481" y="46.562"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph1-2" x="161.027658" y="46.562"/>
</g>
<path style=" stroke:none;fill-rule:nonzero;fill:rgb(0%,0%,100%);fill-opacity:1;" d="M 63.332031 51.5625 C 63.332031 50.574219 62.53125 49.773438 61.542969 49.773438 C 60.554688 49.773438 59.757812 50.574219 59.757812 51.5625 C 59.757812 52.550781 60.554688 53.351562 61.542969 53.351562 C 62.53125 53.351562 63.332031 52.550781 63.332031 51.5625 Z M 63.332031 51.5625 "/>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph1-1" x="7.448852" y="46.562"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph2-2" x="12.06915" y="48.051904"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph0-5" x="19.285313" y="46.562"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph3-1" x="29.77348" y="46.562"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph0-6" x="37.500239" y="46.562"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph0-7" x="44.673517" y="46.562"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph1-2" x="54.611201" y="46.562"/>
</g>
<path style=" stroke:none;fill-rule:nonzero;fill:rgb(0%,0%,100%);fill-opacity:1;" d="M 63.332031 108.101562 C 63.332031 107.113281 62.53125 106.3125 61.542969 106.3125 C 60.554688 106.3125 59.757812 107.113281 59.757812 108.101562 C 59.757812 109.089844 60.554688 109.890625 61.542969 109.890625 C 62.53125 109.890625 63.332031 109.089844 63.332031 108.101562 Z M 63.332031 108.101562 "/>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph1-1" x="7.448852" y="118.162168"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph2-3" x="12.06915" y="119.65307"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph0-5" x="19.28631" y="118.162168"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph3-1" x="29.77348" y="118.162168"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph0-6" x="37.501237" y="118.162168"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph3-1" x="44.676512" y="118.162168"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph1-2" x="54.611201" y="118.162168"/>
</g>
<path style=" stroke:none;fill-rule:nonzero;fill:rgb(0%,0%,100%);fill-opacity:1;" d="M 119.871094 108.101562 C 119.871094 107.113281 119.070312 106.3125 118.082031 106.3125 C 117.09375 106.3125 116.292969 107.113281 116.292969 108.101562 C 116.292969 109.089844 117.09375 109.890625 118.082031 109.890625 C 119.070312 109.890625 119.871094 109.089844 119.871094 108.101562 Z M 119.871094 108.101562 "/>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph1-1" x="121.592068" y="118.162168"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph2-4" x="126.212367" y="119.65307"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph0-5" x="133.429527" y="118.162168"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph0-6" x="143.919203" y="118.162168"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph3-1" x="151.091972" y="118.162168"/>
</g>
<g style="fill:rgb(0%,0%,100%);fill-opacity:1;">
  <use xlink:href="#analisi1_lez46a_d2-glyph1-2" x="161.027658" y="118.162168"/>
</g>
<path style="fill:none;stroke-width:0.3985;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(50%,50%,50%);stroke-opacity:1;stroke-dasharray:2.98883,2.98883;stroke-miterlimit:10;" d="M -0.000931185 -0.000492143 L 28.346314 28.346753 " transform="matrix(0.997259,0,0,-0.997259,89.813429,79.83154)"/>
<path style="fill:none;stroke-width:0.3985;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(50%,50%,50%);stroke-opacity:1;stroke-dasharray:2.98883,2.98883;stroke-miterlimit:10;" d="M -0.000931185 -0.000492143 L -28.348176 28.346753 " transform="matrix(0.997259,0,0,-0.997259,89.813429,79.83154)"/>
<path style="fill:none;stroke-width:0.3985;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(50%,50%,50%);stroke-opacity:1;stroke-dasharray:2.98883,2.98883;stroke-miterlimit:10;" d="M -0.000931185 -0.000492143 L -28.348176 -28.347737 " transform="matrix(0.997259,0,0,-0.997259,89.813429,79.83154)"/>
<path style="fill:none;stroke-width:0.3985;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(50%,50%,50%);stroke-opacity:1;stroke-dasharray:2.98883,2.98883;stroke-miterlimit:10;" d="M -0.000931185 -0.000492143 L 28.346314 -28.347737 " transform="matrix(0.997259,0,0,-0.997259,89.813429,79.83154)"/>
</g>
</svg></figure>`
        ]
      },
      {
        id: "s08-polinomi-tfa",
        type: "section",
        title: "Polinomi nel campo complesso e Teorema Fondamentale dell'Algebra",
        icon: "🏛️",
        content: `<p>Nel campo complesso ogni equazione algebrica di secondo grado $az^2 + bz + c = 0$, con $a, b, c \\in \\mathbb{C}$ e $a \\neq 0$, ammette due soluzioni $z_1, z_2$, eventualmente coincidenti, permettendo la scomposizione in fattori lineari:</p>
<p>$$az^2 + bz + c = a(z - z_1)(z - z_2).$$</p>
<p>In particolare, ogni numero reale negativo ammette in $\\mathbb{C}$ due radici quadrate opposte fra loro: per esempio l'equazione $z^2 = -16$ ha le due soluzioni $z_{\\pm} = \\pm 4i$.</p>`,
        subsections: [
          {
            subtitle: "Osservazione — Convenzione sul simbolo di radice con radicando negativo",
            content: `<p>Va distinto il <em>numero di soluzioni</em> dell'equazione dal <em>significato convenzionale del simbolo</em>. L'equazione $u^2 = \\Delta$, con $\\Delta \\neq 0$, ha sempre <strong>due</strong> soluzioni distinte e opposte; il simbolo $\\sqrt{\\cdot}$ serve soltanto a indicare un <strong>rappresentante fissato per convenzione</strong> fra le due.</p>
<p>Nel caso $\\Delta = -a$ con $a \\gt 0$ le due soluzioni sono $u = i\\sqrt{a}$ e $u = -i\\sqrt{a}$, e nessuna delle due è privilegiata in modo canonico (a differenza del caso $\\Delta \\gt 0$, dove si sceglie per convenzione la radice positiva). Nella formula risolutiva</p>
<p>$$z_{\\pm} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$</p>
<p>basta allora <strong>scegliere una qualsiasi</strong> delle due soluzioni di $u^2 = b^2-4ac$: il segno $\\pm$ esterno si incarica di generare comunque entrambe le radici del polinomio. In questo senso la scrittura $\\sqrt{-3} = i\\sqrt{3}$ che useremo è una scelta di rappresentante, non l'affermazione che $-3$ abbia una sola radice quadrata.</p>`
          },
          {
            subtitle: "Definizione — Molteplicità di una radice",
            content: `<p>Sia $P(z)$ un polinomio non nullo a coefficienti complessi e sia $z_0 \\in \\mathbb{C}$ una sua radice, cioè $P(z_0) = 0$. Si dice che $z_0$ ha <strong>molteplicità</strong> $m \\in \\mathbb{N}$, $m \\ge 1$, se esiste un polinomio $Q(z)$ tale che</p>
<p>$$P(z) = (z - z_0)^m \\, Q(z), \\qquad \\text{con } Q(z_0) \\neq 0 .$$</p>
<p>In altre parole, $m$ è il massimo esponente con cui il fattore $(z - z_0)$ compare nella fattorizzazione di $P$. Una radice di molteplicità $1$ si dice <em>semplice</em>; se $m \\ge 2$ si dice <em>multipla</em>.</p>`
          },
          {
            subtitle: "Esempio — Conteggio delle radici con molteplicità",
            content: `<p>Consideriamo il polinomio di grado $3$ dato da $P(z) = (z - 1)^2 (z + 2)$. Le sue radici sono:</p>
<ul>
<li>$z_0 = 1$, con molteplicità $m = 2$: infatti $P(z) = (z-1)^2 Q(z)$ con $Q(z) = z + 2$ e $Q(1) = 3 \\neq 0$;</li>
<li>$z_1 = -2$, con molteplicità $m = 1$: infatti $P(z) = (z+2)\\widetilde{Q}(z)$ con $\\widetilde{Q}(z) = (z-1)^2$ e $\\widetilde{Q}(-2) = 9 \\neq 0$.</li>
</ul>
<p>Le radici <em>distinte</em> sono dunque due, ma contate con la loro molteplicità sono $2 + 1 = 3$, esattamente quante il grado del polinomio: <strong>è questo il senso in cui va letto l'enunciato del teorema che segue.</strong></p>`
          },
          {
            subtitle: "Teorema Fondamentale dell'Algebra",
            content: `<p>Sia $n \\in \\mathbb{N}$ con $n \\ge 1$ e siano $a_0, a_1, \\dots, a_n \\in \\mathbb{C}$ con $a_n \\neq 0$. Il polinomio a coefficienti complessi</p>
<p>$$P_n(z) = a_n z^n + a_{n-1} z^{n-1} + \\dots + a_1 z + a_0$$</p>
<p>ammette <strong>esattamente $n$ radici complesse</strong> $z_1, z_2, \\dots, z_n \\in \\mathbb{C}$ (contate ciascuna con la propria molteplicità). Di conseguenza $P_n(z)$ si decompone interamente nel prodotto di $n$ fattori lineari:</p>
<p>$$P_n(z) = a_n (z - z_1)(z - z_2) \\cdots (z - z_n).$$</p>`
          },
          {
            subtitle: "Nota sulla dimostrazione",
            content: `<p>La dimostrazione di questo risultato <strong>non è stata svolta a lezione</strong> e richiede strumenti di analisi complessa che esulano dal programma del corso: essa verrà eventualmente ripresa in corsi successivi. Nel seguito il teorema sarà usato come strumento.</p>`
          }
        ],
        formulas: [
          { label: "Molteplicità", latex: "P(z) = (z-z_0)^m Q(z), \\quad Q(z_0) \\neq 0" },
          { label: "Fattorizzazione completa in $\\mathbb{C}$", latex: "P_n(z) = a_n (z-z_1)(z-z_2)\\cdots(z-z_n)" }
        ]
      },
      {
        id: "s09-coefficienti-reali",
        type: "section",
        title: "Polinomi a coefficienti reali e radici complesse coniugate",
        icon: "🔁",
        content: `<p>Una proprietà fondamentale riguarda i polinomi i cui coefficienti appartengono al campo reale $\\mathbb{R}$.</p>`,
        subsections: [
          {
            subtitle: "Proposizione — Radici complesse coniugate",
            content: `<p>Sia $P(z) = a_n z^n + a_{n-1} z^{n-1} + \\dots + a_0$ un polinomio a coefficienti <strong>reali</strong>, cioè $a_k \\in \\mathbb{R}$ per ogni $k = 0, \\dots, n$. Se $z_0 \\in \\mathbb{C}$ è una radice di $P(z)$, allora anche il suo complesso coniugato $\\overline{z_0}$ è una radice di $P(z)$:</p>
<p>$$P(\\overline{z_0}) = 0.$$</p>`
          },
          {
            subtitle: "Dimostrazione",
            content: `<p>Ricordiamo le proprietà del coniugio rispetto a somma, prodotto e potenza:</p>
<p>$$\\overline{z + w} = \\overline{z} + \\overline{w}, \\qquad \\overline{z \\cdot w} = \\overline{z} \\cdot \\overline{w}, \\qquad \\overline{z^k} = (\\overline{z})^k.$$</p>
<p>Inoltre, poiché i coefficienti $a_k$ sono reali, $\\overline{a_k} = a_k$ per ogni $k$. Valutando il polinomio in $\\overline{z_0}$:</p>
<p>$$P(\\overline{z_0}) = a_n (\\overline{z_0})^n + a_{n-1} (\\overline{z_0})^{n-1} + \\dots + a_1 \\overline{z_0} + a_0$$</p>
<p>$$= \\overline{a_n} \\, \\overline{z_0^n} + \\overline{a_{n-1}} \\, \\overline{z_0^{n-1}} + \\dots + \\overline{a_1} \\, \\overline{z_0} + \\overline{a_0} = \\overline{a_n z_0^n + \\dots + a_1 z_0 + a_0} = \\overline{P(z_0)}.$$</p>
<p>Poiché per ipotesi $P(z_0) = 0$, ne segue $P(\\overline{z_0}) = \\overline{0} = 0$, cioè anche $\\overline{z_0}$ è radice di $P(z)$.</p>`
          },
          {
            subtitle: "Esempio — Verifica della coniugazione delle radici",
            content: `<p>Consideriamo l'equazione $z^4 + z^3 + z^2 + 1 = 0$. Poiché tutti i coefficienti sono reali ($1, 1, 1, 0, 1$), se $z_0$ è una soluzione allora</p>
<p>$$P(\\overline{z_0}) = \\overline{z_0}^4 + \\overline{z_0}^3 + \\overline{z_0}^2 + 1 = \\overline{z_0^4 + z_0^3 + z_0^2 + 1} = \\overline{0} = 0,$$</p>
<p>quindi anche $\\overline{z_0}$ è radice. <strong>Le radici non reali compaiono sempre a coppie coniugate.</strong></p>`
          },
          {
            subtitle: "Esempio — Equazione di secondo grado priva di radici reali",
            content: `<p>Consideriamo $P(x) = x^2 + x + 1$. Nel campo complesso, risolvendo $z^2 + z + 1 = 0$ con la formula quadratica, il discriminante vale $b^2 - 4ac = 1 - 4 = -3$. L'equazione ausiliaria $u^2 = -3$ ha le due soluzioni $u = \\pm i\\sqrt{3}$: scegliamo come rappresentante $u = i\\sqrt{3}$ (il segno $\\pm$ della formula genererà comunque entrambe le radici). Allora</p>
<p>$$z_{\\pm} = \\frac{-1 \\pm u}{2} = \\frac{-1 \\pm i\\sqrt{3}}{2},$$</p>
<p>cioè</p>
<p>$$z_1 = -\\frac{1}{2} + i \\frac{\\sqrt{3}}{2}, \\qquad z_2 = -\\frac{1}{2} - i \\frac{\\sqrt{3}}{2} = \\overline{z_1},$$</p>
<p>che risultano complesse coniugate, in accordo con la proposizione precedente. Se avessimo scelto l'altro rappresentante $u = -i\\sqrt{3}$ avremmo ottenuto le stesse due soluzioni, scambiate di ruolo.</p>`
          }
        ],
        formulas: [
          { label: "Coniugio e polinomi reali", latex: "P(\\overline{z_0}) = \\overline{P(z_0)} \\quad \\text{se } a_k \\in \\mathbb{R}" }
        ]
      },
      {
        id: "s10-es-z4-piu1",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Verifica delle radici di $z^4 + 1 = 0$",
        icon: "✎",
        source: "docente",
        content: `<p>Risolvere l'equazione $P(z) = z^4 + 1 = 0$.</p>`,
        steps: [
          `<p>Riscriviamo l'equazione come ricerca delle radici quarte di $-1$: $\\; z^4 = -1$.</p>`,
          `<p>Scriviamo $-1$ in forma esponenziale: $|-1| = 1$ e $\\arg(-1) = \\pi$, da cui $-1 = e^{i\\pi}$.</p>`,
          `<p>Le radici quarte hanno modulo $\\rho = \\sqrt[4]{1} = 1$ e argomenti</p><p>$$\\varphi_k = \\frac{\\pi + 2k\\pi}{4} = \\frac{\\pi}{4} + k\\frac{\\pi}{2}, \\quad k \\in \\{0,1,2,3\\}.$$</p>`,
          `<p>$k = 0$, $\\varphi_0 = \\frac{\\pi}{4}$: $\\; z_0 = e^{i\\frac{\\pi}{4}} = \\frac{1}{\\sqrt{2}} + i\\frac{1}{\\sqrt{2}} = \\frac{1+i}{\\sqrt{2}}$.</p>`,
          `<p>$k = 1$, $\\varphi_1 = \\frac{3}{4}\\pi$: $\\; z_1 = e^{i\\frac{3}{4}\\pi} = -\\frac{1}{\\sqrt{2}} + i\\frac{1}{\\sqrt{2}} = \\frac{-1+i}{\\sqrt{2}}$.</p>`,
          `<p>$k = 2$, $\\varphi_2 = \\frac{5}{4}\\pi$: $\\; z_2 = e^{i\\frac{5}{4}\\pi} = -\\frac{1}{\\sqrt{2}} - i\\frac{1}{\\sqrt{2}} = \\frac{-1-i}{\\sqrt{2}}$.</p>`,
          `<p>$k = 3$, $\\varphi_3 = \\frac{7}{4}\\pi$: $\\; z_3 = e^{i\\frac{7}{4}\\pi} = \\frac{1}{\\sqrt{2}} - i\\frac{1}{\\sqrt{2}} = \\frac{1-i}{\\sqrt{2}}$.</p>`,
          `<p>Le radici si raggruppano in coppie complesse coniugate: $z_3 = \\overline{z_0}$ e $z_2 = \\overline{z_1}$, in perfetto accordo con il fatto che $P(z) = z^4+1$ ha coefficienti reali. Tutte e quattro sono semplici (molteplicità $1$) e il loro numero è pari al grado $4$, come prescrive il Teorema Fondamentale dell'Algebra.</p>`
        ]
      },
      {
        id: "s11-oral-box",
        type: "oral_box",
        title: "Domanda tipica d'esame",
        icon: "🎤",
        content: `<p><strong>«Quante soluzioni ha $z^n = w$ e come sono disposte nel piano?»</strong></p>
<p>La risposta completa richiede tre ingredienti: (1) distinguere $w = 0$ (unica soluzione $z=0$, radice di molteplicità $n$) da $w \\neq 0$; (2) la formula $z_k = \\sqrt[n]{|w|}\\, e^{i\\frac{\\arg(w)+2k\\pi}{n}}$ con $k = 0,\\dots,n-1$, giustificando <em>perché ci si ferma a $n-1$</em> (per $k=n$ l'argomento aumenta di $2\\pi$ e si ritrova $z_0$); (3) la lettura geometrica: tutte sulla circonferenza di raggio $\\sqrt[n]{|w|}$, equispaziate di $\\frac{2\\pi}{n}$, vertici di un poligono regolare per $n \\ge 3$.</p>`
      },
      {
        id: "s12-integrazione-esercizi",
        type: "integrazione_box",
        title: "Esercizi proposti — Integrazione, non svolti dal docente",
        icon: "🧩",
        content: `<p>Esercizi sui contenuti di questa lezione, generati dal verificatore e <strong>non svolti dal docente</strong>. Le soluzioni sono nel box sotto ogni traccia.</p>`
      },
      {
        id: "s13-teoria-1",
        type: "esercizio",
        title: "Teoria 1",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Dare la definizione di modulo e di argomento di un numero complesso $z \\neq 0$, scrivere la forma trigonometrica di $z$ e spiegare perché l'argomento è determinato solo a meno di multipli interi di $2\\pi$. Dedurne la condizione di uguaglianza fra due numeri complessi non nulli scritti in forma trigonometrica.</p>`,
        solution: `<p>Sia $z = x + iy \\neq 0$. Si chiama <strong>modulo</strong> di $z$ il numero reale $|z| = \\rho = \\sqrt{x^2+y^2}$, strettamente positivo perché $z \\neq 0$. Si chiama <strong>argomento</strong> di $z$ ogni numero reale $\\varphi$ tale che</p>
<p>$$\\cos\\varphi = \\frac{x}{\\rho}, \\qquad \\sin\\varphi = \\frac{y}{\\rho};$$</p>
<p>un tale $\\varphi$ esiste perché il punto $\\left(\\dfrac{x}{\\rho}, \\dfrac{y}{\\rho}\\right)$ appartiene alla circonferenza unitaria, essendo</p>
<p>$$\\frac{x^2}{\\rho^2}+\\frac{y^2}{\\rho^2} = \\frac{x^2+y^2}{\\rho^2} = 1 .$$</p>
<p>Con tale $\\varphi$ si ha la forma trigonometrica $z = \\rho(\\cos\\varphi + i\\sin\\varphi)$.</p>
<p>Poiché $\\cos$ e $\\sin$ sono periodiche di periodo $2\\pi$, se $\\varphi$ soddisfa le due condizioni allora anche $\\varphi + 2k\\pi$ le soddisfa per ogni $k \\in \\mathbb{Z}$; viceversa due angoli che danno lo stesso seno e lo stesso coseno differiscono per un multiplo intero di $2\\pi$. Dunque l'argomento è definito a meno di $2k\\pi$; per renderlo unico si sceglie l'argomento principale $\\arg(z) \\in (-\\pi, \\pi]$. Per $z = 0$ si ha $|z| = 0$ e l'argomento non è definito.</p>
<p>Siano ora $z = \\rho_1(\\cos\\varphi_1 + i\\sin\\varphi_1)$ e $w = \\rho_2(\\cos\\varphi_2+i\\sin\\varphi_2)$ non nulli. Se $z = w$, allora $\\rho_1 = |z| = |w| = \\rho_2$ e, dividendo per $\\rho_1 = \\rho_2 \\gt 0$,</p>
<p>$$\\cos\\varphi_1 = \\cos\\varphi_2, \\qquad \\sin\\varphi_1 = \\sin\\varphi_2,$$</p>
<p>cioè $\\varphi_1 = \\varphi_2 + 2k\\pi$ per qualche $k \\in \\mathbb{Z}$. Viceversa, se $\\rho_1 = \\rho_2$ e $\\varphi_1 = \\varphi_2 + 2k\\pi$, la periodicità di seno e coseno dà $z = w$. Quindi</p>
<p>$$z = w \\iff \\rho_1 = \\rho_2 \\ \\text{ e } \\ \\varphi_1 - \\varphi_2 \\in 2\\pi\\mathbb{Z}.$$</p>`
      },
      {
        id: "s14-teoria-2",
        type: "esercizio",
        title: "Teoria 2",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Enunciare e dimostrare, a partire dalla formula di Eulero, la proprietà $e^{i\\varphi}e^{i\\theta} = e^{i(\\varphi+\\theta)}$ e dedurne la formula di De Moivre $(\\cos\\varphi + i\\sin\\varphi)^n = \\cos(n\\varphi) + i\\sin(n\\varphi)$ per ogni $n \\in \\mathbb{Z}$.</p>`,
        solution: `<p>Per definizione $e^{i\\varphi} = \\cos\\varphi + i \\sin\\varphi$ per ogni $\\varphi \\in \\mathbb{R}$.</p>
<p><strong>Prodotto.</strong> Moltiplicando e usando $i^2=-1$:</p>
<p>$$e^{i\\varphi}e^{i\\theta} = (\\cos\\varphi + i\\sin\\varphi)(\\cos\\theta + i\\sin\\theta)$$</p>
<p>$$= \\cos\\varphi\\cos\\theta + i\\cos\\varphi\\sin\\theta + i\\sin\\varphi\\cos\\theta + i^2 \\sin\\varphi\\sin\\theta$$</p>
<p>$$= (\\cos\\varphi\\cos\\theta - \\sin\\varphi\\sin\\theta) + i(\\sin\\varphi\\cos\\theta + \\cos\\varphi\\sin\\theta).$$</p>
<p>Per le formule di addizione la parte reale è $\\cos(\\varphi+\\theta)$ e la parte immaginaria $\\sin(\\varphi+\\theta)$, quindi</p>
<p>$$e^{i\\varphi}e^{i\\theta} = \\cos(\\varphi+\\theta) + i\\sin(\\varphi+\\theta) = e^{i(\\varphi+\\theta)}.$$</p>
<p><strong>Potenza, caso $n \\ge 0$.</strong> Per induzione su $n$. Base ($n=0$): $(e^{i\\varphi})^0 = 1 = e^{i\\cdot 0}$. Passo induttivo:</p>
<p>$$(e^{i\\varphi})^{n+1} = (e^{i\\varphi})^n e^{i\\varphi} = e^{in\\varphi} e^{i\\varphi} = e^{i(n+1)\\varphi},$$</p>
<p>dove si è usata l'ipotesi induttiva e poi la proprietà del prodotto. Dunque $(e^{i\\varphi})^n = e^{in\\varphi}$ per ogni $n \\in \\mathbb{N}$.</p>
<p><strong>Esponenti negativi.</strong> Da $e^{i\\varphi}e^{-i\\varphi} = e^{i0} = 1$ segue che $e^{i\\varphi} \\neq 0$ e $(e^{i\\varphi})^{-1} = e^{-i\\varphi}$. Perciò, se $n \\lt 0$ e si pone $m = -n \\gt 0$:</p>
<p>$$(e^{i\\varphi})^{n} = \\left((e^{i\\varphi})^{m}\\right)^{-1} = \\left(e^{im\\varphi}\\right)^{-1} = e^{-im\\varphi} = e^{in\\varphi}.$$</p>
<p>Quindi $(e^{i\\varphi})^n = e^{in\\varphi}$ per ogni $n \\in \\mathbb{Z}$. Scrivendo l'uguaglianza con la formula di Eulero a entrambi i membri si ottiene l'identità di De Moivre</p>
<p>$$(\\cos\\varphi + i\\sin\\varphi)^n = \\cos(n\\varphi) + i\\sin(n\\varphi)$$</p>
<p>per ogni $n \\in \\mathbb{Z}$ e ogni $\\varphi \\in \\mathbb{R}$.</p>`
      },
      {
        id: "s15-teoria-3",
        type: "esercizio",
        title: "Teoria 3",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Sia $P(z) = a_n z^n + \\dots + a_1 z + a_0$ un polinomio a coefficienti <em>reali</em>. Dimostrare che se $z_0$ è radice di $P$ allora lo è anche $\\overline{z_0}$. Usando il Teorema Fondamentale dell'Algebra, dedurre che ogni polinomio a coefficienti reali di grado dispari possiede almeno una radice reale.</p>`,
        solution: `<p><strong>Radici coniugate.</strong> Il coniugio soddisfa $\\overline{z+w} = \\overline{z}+\\overline{w}$ e $\\overline{zw} = \\overline{z}\\,\\overline{w}$, quindi $\\overline{z^k} = (\\overline{z})^k$; inoltre $\\overline{a} = a$ se e solo se $a \\in \\mathbb{R}$. Poiché $a_k \\in \\mathbb{R}$ per ogni $k$,</p>
<p>$$P(\\overline{z_0}) = \\sum_{k=0}^{n} a_k (\\overline{z_0})^k = \\sum_{k=0}^{n} \\overline{a_k}\\,\\overline{z_0^k} = \\overline{\\sum_{k=0}^{n} a_k z_0^k} = \\overline{P(z_0)}.$$</p>
<p>Se $P(z_0) = 0$ allora $P(\\overline{z_0}) = \\overline{0} = 0$, cioè anche $\\overline{z_0}$ è radice.</p>
<p><strong>Grado dispari.</strong> Sia $n$ dispari e $a_n \\neq 0$. Per il Teorema Fondamentale dell'Algebra $P$ si fattorizza come $P(z) = a_n(z-z_1)\\cdots(z-z_n)$, cioè ha esattamente $n$ radici contate con molteplicità. Supponiamo per assurdo che nessuna radice sia reale. Allora ogni radice $z_0$ è non reale e per il punto precedente anche $\\overline{z_0} \\neq z_0$ è radice; inoltre $z_0$ e $\\overline{z_0}$ hanno la stessa molteplicità, perché coniugando l'identità $P(z) = (z-z_0)^m Q(z)$ con $Q(z_0)\\neq 0$ si ottiene $P(z) = (z-\\overline{z_0})^m \\overline{Q}(z)$ con $\\overline{Q}(\\overline{z_0}) \\neq 0$. Le radici si ripartiscono dunque in coppie $\\{z_0, \\overline{z_0}\\}$ di uguale molteplicità e il loro numero totale, contato con molteplicità, è <em>pari</em>. Ma tale numero vale $n$, che è dispari: assurdo. Quindi $P$ ha almeno una radice reale.</p>`
      },
      {
        id: "s16-scritto-1",
        type: "esercizio",
        title: "Scritto 1",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Dato $z = -1 - i\\sqrt{3}$, determinarne modulo e argomento principale, scriverlo in forma trigonometrica ed esponenziale e calcolare $z^5$ mediante la formula di De Moivre, esprimendo il risultato in forma cartesiana.</p>`,
        solution: `<p><strong>Modulo.</strong></p>
<p>$$|z| = \\sqrt{(-1)^2 + (-\\sqrt{3})^2} = \\sqrt{1+3} = 2 .$$</p>
<p><strong>Argomento principale.</strong> Si ha $x = -1 \\lt 0$ e $y = -\\sqrt{3} \\lt 0$, quindi $z$ sta nel III quadrante e si usa $\\varphi = \\arctan\\!\\left(\\dfrac{y}{x}\\right) - \\pi$. Essendo</p>
<p>$$\\frac{y}{x} = \\frac{-\\sqrt{3}}{-1} = \\sqrt{3}, \\qquad \\arctan(\\sqrt{3}) = \\frac{\\pi}{3},$$</p>
<p>risulta</p>
<p>$$\\arg(z) = \\frac{\\pi}{3} - \\pi = -\\frac{2\\pi}{3} \\in \\left(-\\pi, -\\frac{\\pi}{2}\\right),$$</p>
<p>coerentemente con il quadrante.</p>
<p><strong>Forme polari.</strong></p>
<p>$$z = 2\\left(\\cos\\left(-\\frac{2\\pi}{3}\\right) + i \\sin\\left(-\\frac{2\\pi}{3}\\right)\\right) = 2 e^{-i\\frac{2\\pi}{3}} .$$</p>
<p>Verifica: $2\\left(-\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}\\right) = -1 - i\\sqrt{3}$.</p>
<p><strong>Potenza.</strong> Per De Moivre:</p>
<p>$$z^5 = 2^5 e^{-i\\frac{10\\pi}{3}} = 32\\, e^{-i\\frac{10\\pi}{3}} = 32\\, e^{i\\frac{2\\pi}{3}},$$</p>
<p>avendo ridotto modulo $2\\pi$: $-\\frac{10\\pi}{3} + 4\\pi = \\frac{2\\pi}{3}$. Dunque</p>
<p>$$z^5 = 32\\left(\\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3}\\right) = 32\\left(-\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = -16 + 16\\sqrt{3}\\, i .$$</p>
<p>Controllo del modulo:</p>
<p>$$|z^5| = \\left|-16 + 16\\sqrt{3}\\, i\\right| = 16\\sqrt{1+3} = 32 = |z|^5 .$$</p>`
      },
      {
        id: "s17-scritto-2",
        type: "esercizio",
        title: "Scritto 2",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Risolvere nel campo complesso l'equazione $z^3 = -8i$, scrivendo tutte le soluzioni in forma cartesiana e descrivendone la disposizione nel piano di Gauss.</p>`,
        solution: `<p><strong>Forma esponenziale del termine noto.</strong> Il numero $w = -8i$ ha $|w| = 8$ e, trovandosi sul semiasse immaginario negativo, $\\arg(w) = -\\dfrac{\\pi}{2}$. Dunque $w = 8 e^{-i\\frac{\\pi}{2}}$.</p>
<p><strong>Sistema in coordinate polari.</strong> Posto $z = \\rho e^{i\\varphi}$ con $\\rho \\ge 0$, l'equazione $\\rho^3 e^{i3\\varphi} = 8 e^{-i\\frac{\\pi}{2}}$ equivale a</p>
<p>$$\\begin{cases} \\rho^3 = 8 \\\\[1ex] 3\\varphi = -\\dfrac{\\pi}{2} + 2k\\pi, \\quad k \\in \\mathbb{Z}. \\end{cases}$$</p>
<p>Quindi $\\rho = \\sqrt[3]{8} = 2$ e</p>
<p>$$\\varphi_k = -\\frac{\\pi}{6} + \\frac{2k\\pi}{3}, \\qquad k = 0, 1, 2$$</p>
<p>(gli altri valori di $k$ ripetono gli stessi angoli modulo $2\\pi$).</p>
<p><strong>Le tre radici.</strong></p>
<p>$k = 0$, $\\varphi_0 = -\\frac{\\pi}{6}$: $\\; z_0 = 2\\left(\\cos\\left(-\\frac{\\pi}{6}\\right) + i\\sin\\left(-\\frac{\\pi}{6}\\right)\\right) = 2\\left(\\frac{\\sqrt{3}}{2} - \\frac{i}{2}\\right) = \\sqrt{3} - i$.</p>
<p>$k = 1$, $\\varphi_1 = -\\frac{\\pi}{6} + \\frac{2\\pi}{3} = \\frac{\\pi}{2}$: $\\; z_1 = 2\\left(\\cos\\frac{\\pi}{2} + i\\sin\\frac{\\pi}{2}\\right) = 2i$.</p>
<p>$k = 2$, $\\varphi_2 = -\\frac{\\pi}{6} + \\frac{4\\pi}{3} = \\frac{7\\pi}{6}$: $\\; z_2 = 2\\left(\\cos\\frac{7\\pi}{6} + i\\sin\\frac{7\\pi}{6}\\right) = 2\\left(-\\frac{\\sqrt{3}}{2} - \\frac{i}{2}\\right) = -\\sqrt{3} - i$.</p>
<p><strong>Verifica.</strong> Si ha $(2i)^3 = 8 i^3 = -8i$; inoltre</p>
<p>$$z_0 + z_1 + z_2 = (\\sqrt{3}-i) + 2i + (-\\sqrt{3}-i) = 0.$$</p>
<p>Questo annullarsi non è un caso: sviluppando il prodotto $(z-z_0)(z-z_1)(z-z_2)$ si vede che il coefficiente di $z^2$ vale $-(z_0+z_1+z_2)$. Poiché la fattorizzazione deve riprodurre il polinomio $z^3 - w$, nel quale il coefficiente di $z^2$ è nullo, si ottiene $z_0+z_1+z_2 = 0$.</p>
<p><strong>Geometria.</strong> Le tre soluzioni stanno sulla circonferenza di centro l'origine e raggio $2$, con argomenti che differiscono di $\\dfrac{2\\pi}{3}$: sono i vertici di un triangolo equilatero.</p>`
      },
      {
        id: "s18-scritto-3",
        type: "esercizio",
        title: "Scritto 3",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Risolvere in $\\mathbb{C}$ l'equazione $z^6 + 7z^3 - 8 = 0$, determinando tutte le soluzioni in forma cartesiana e verificando che le soluzioni non reali si presentano a coppie coniugate.</p>`,
        solution: `<p><strong>Sostituzione.</strong> Posto $t = z^3$, l'equazione diventa $t^2 + 7t - 8 = 0$, con soluzioni</p>
<p>$$t = \\frac{-7 \\pm \\sqrt{49 + 32}}{2} = \\frac{-7 \\pm 9}{2},$$</p>
<p>cioè $t_1 = 1$ e $t_2 = -8$.</p>
<p><strong>Caso $z^3 = 1$.</strong> Qui $|w| = 1$ e $\\arg(w) = 0$, quindi $\\rho = 1$ e $\\varphi_k = \\dfrac{2k\\pi}{3}$ per $k = 0,1,2$:</p>
<p>$$k=0: \\ z = e^{i\\cdot 0} = 1; \\qquad k=1: \\ z = e^{i\\frac{2\\pi}{3}} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}; \\qquad k=2: \\ z = e^{i\\frac{4\\pi}{3}} = -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}.$$</p>
<p><strong>Caso $z^3 = -8$.</strong> Qui $|w| = 8$ e $\\arg(w) = \\pi$, quindi $\\rho = \\sqrt[3]{8} = 2$ e $\\varphi_k = \\dfrac{\\pi + 2k\\pi}{3}$ per $k = 0,1,2$:</p>
<p>$$k=0,\\ \\varphi_0 = \\frac{\\pi}{3}: \\ z = 2e^{i\\frac{\\pi}{3}} = 2\\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = 1 + i\\sqrt{3};$$</p>
<p>$$k=1,\\ \\varphi_1 = \\pi: \\ z = 2e^{i\\pi} = -2; \\qquad k=2,\\ \\varphi_2 = \\frac{5\\pi}{3}: \\ z = 2e^{i\\frac{5\\pi}{3}} = 1 - i\\sqrt{3}.$$</p>
<p><strong>Insieme delle soluzioni.</strong></p>
<p>$$S = \\left\\{\\,1,\\; -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2},\\; -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2},\\; -2,\\; 1 + i\\sqrt{3},\\; 1 - i\\sqrt{3}\\,\\right\\},$$</p>
<p>che contiene esattamente $6$ elementi distinti, in accordo con il Teorema Fondamentale dell'Algebra applicato al polinomio di grado $6$ (tutte le radici sono dunque semplici).</p>
<p><strong>Coppie coniugate.</strong> Il polinomio $z^6 + 7z^3 - 8$ ha coefficienti reali, quindi le radici non reali devono comparire a coppie coniugate: infatti</p>
<p>$$\\overline{-\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}} = -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}, \\qquad \\overline{1 + i\\sqrt{3}} = 1 - i\\sqrt{3},$$</p>
<p>mentre le radici reali sono $1$ e $-2$.</p>
<p><strong>Verifica rapida.</strong> Per $z = -2$ si ha $z^3 = -8$, quindi $z^6 + 7z^3 - 8 = 64 - 56 - 8 = 0$; per $z = 1$ si ha $1 + 7 - 8 = 0$.</p>`
      }
    ],

    oral_cards: [
      {
        type: "definizione",
        front: "Definisci modulo e argomento di un numero complesso $z \\neq 0$ e scrivi la forma trigonometrica.",
        back: "Il modulo è $|z| = \\rho = \\sqrt{x^2+y^2}$. Un argomento è ogni $\\varphi \\in \\mathbb{R}$ con $\\cos\\varphi = x/|z|$ e $\\sin\\varphi = y/|z|$. Allora $z = |z|(\\cos\\varphi + i\\sin\\varphi)$. L'argomento è definito a meno di $2k\\pi$; l'argomento principale è quello in $(-\\pi,\\pi]$. Per $z=0$ il modulo è $0$ e l'argomento non è definito."
      },
      {
        type: "formula",
        front: "Come si calcola l'argomento principale a partire da $x$ e $y$ nei quattro quadranti?",
        back: "I quadrante ($x \\gt 0, y \\gt 0$) e IV quadrante ($x \\gt 0, y \\lt 0$): $\\varphi = \\arctan(y/x)$. II quadrante ($x \\lt 0, y \\gt 0$): $\\varphi = \\arctan(y/x) + \\pi$. III quadrante ($x \\lt 0, y \\lt 0$): $\\varphi = \\arctan(y/x) - \\pi$. Sugli assi: $x=0,y \\gt 0 \\Rightarrow \\pi/2$; $x=0,y \\lt 0 \\Rightarrow -\\pi/2$; $y=0,x \\gt 0 \\Rightarrow 0$; $y=0,x \\lt 0 \\Rightarrow \\pi$."
      },
      {
        type: "dimostrazione",
        front: "Dimostra che $e^{i\\varphi}e^{i\\theta} = e^{i(\\varphi+\\theta)}$ partendo dalla formula di Eulero.",
        back: "Si sviluppa $(\\cos\\varphi + i\\sin\\varphi)(\\cos\\theta + i\\sin\\theta) = (\\cos\\varphi\\cos\\theta - \\sin\\varphi\\sin\\theta) + i(\\sin\\varphi\\cos\\theta + \\cos\\varphi\\sin\\theta)$, usando $i^2 = -1$. Per le formule di addizione la parte reale è $\\cos(\\varphi+\\theta)$ e quella immaginaria $\\sin(\\varphi+\\theta)$, quindi il prodotto vale $e^{i(\\varphi+\\theta)}$."
      },
      {
        type: "formula",
        front: "Enuncia la formula di De Moivre.",
        back: "Per ogni $n \\in \\mathbb{Z}$ e $\\varphi \\in \\mathbb{R}$: $(e^{i\\varphi})^n = e^{in\\varphi}$, cioè $(\\cos\\varphi + i\\sin\\varphi)^n = \\cos(n\\varphi) + i\\sin(n\\varphi)$. Si dimostra per induzione per $n \\ge 0$ usando la proprietà del prodotto, e si estende a $n \\lt 0$ con $(e^{i\\varphi})^{-1} = e^{-i\\varphi}$."
      },
      {
        type: "tranello",
        front: "Se $z = x+iy$, è vero che $\\arg(e^z) = y$?",
        back: "No in generale. $y$ è <em>un</em> argomento di $e^z$, ma l'argomento <strong>principale</strong> è l'unico rappresentante di $y + 2k\\pi$ che cade in $(-\\pi,\\pi]$. Esempio: se $y = \\frac{3}{2}\\pi$ allora $\\arg(e^z) = \\frac{3}{2}\\pi - 2\\pi = -\\frac{\\pi}{2}$. Solo se $y \\in (-\\pi,\\pi]$ si ha $\\arg(e^z) = y$. Il modulo invece è sempre $|e^z| = e^x$."
      },
      {
        type: "dimostrazione",
        front: "Quante soluzioni ha $z^n = w$ e perché? Dimostralo.",
        back: "Se $w = 0$ la sola soluzione è $z = 0$ (radice di molteplicità $n$ di $z^n$). Se $w \\neq 0$, posto $z = \\rho e^{i\\varphi}$ con $\\rho \\gt 0$ e $w = |w|e^{i\\theta}$, l'uguaglianza in coordinate polari dà $\\rho^n = |w|$ e $n\\varphi = \\theta + 2k\\pi$, cioè $\\rho = \\sqrt[n]{|w|}$ e $\\varphi_k = \\frac{\\theta + 2k\\pi}{n}$. Per $k = 0,\\dots,n-1$ si ottengono $n$ angoli distinti modulo $2\\pi$; per $k=n$ si ha $\\varphi_n = \\varphi_0 + 2\\pi$, che ridà $z_0$. Quindi le radici distinte sono esattamente $n$."
      },
      {
        type: "domanda",
        front: "Come sono disposte nel piano di Gauss le $n$ radici $n$-esime di $w \\neq 0$?",
        back: "Stanno tutte sulla circonferenza di centro l'origine e raggio $R = \\sqrt[n]{|w|}$, con argomenti che differiscono sempre di $\\frac{2\\pi}{n}$: sono quindi equispaziate. Per $n \\ge 3$ formano i vertici di un poligono regolare di $n$ lati; per $n = 2$ sono due punti diametralmente opposti; per $n = 1$ un solo punto."
      },
      {
        type: "definizione",
        front: "Che cos'è la molteplicità di una radice $z_0$ di un polinomio $P(z)$?",
        back: "È l'intero $m \\ge 1$ tale che $P(z) = (z-z_0)^m Q(z)$ con $Q(z_0) \\neq 0$: il massimo esponente con cui $(z-z_0)$ compare nella fattorizzazione. Se $m = 1$ la radice è semplice, se $m \\ge 2$ è multipla. Esempio: in $P(z) = (z-1)^2(z+2)$ la radice $1$ ha molteplicità $2$ e $-2$ molteplicità $1$; le radici distinte sono $2$, ma contate con molteplicità sono $3 = \\deg P$."
      },
      {
        type: "domanda",
        front: "Enuncia il Teorema Fondamentale dell'Algebra.",
        back: "Se $P_n(z) = a_n z^n + \\dots + a_0$ con $a_k \\in \\mathbb{C}$, $a_n \\neq 0$ e $n \\ge 1$, allora $P_n$ ha esattamente $n$ radici complesse contate con la loro molteplicità e si fattorizza come $P_n(z) = a_n (z-z_1)\\cdots(z-z_n)$. La dimostrazione non è stata svolta a lezione: richiede strumenti di analisi complessa fuori dal programma."
      },
      {
        type: "dimostrazione",
        front: "Perché le radici non reali di un polinomio a coefficienti reali vanno a coppie coniugate?",
        back: "Usando $\\overline{z+w} = \\overline{z}+\\overline{w}$, $\\overline{zw} = \\overline{z}\\,\\overline{w}$, $\\overline{z^k} = (\\overline{z})^k$ e $\\overline{a_k} = a_k$ (coefficienti reali), si ottiene $P(\\overline{z_0}) = \\overline{P(z_0)}$. Se $P(z_0) = 0$ allora $P(\\overline{z_0}) = \\overline{0} = 0$, quindi anche $\\overline{z_0}$ è radice."
      },
      {
        type: "tranello",
        front: "Che cosa significa scrivere $\\sqrt{-3} = i\\sqrt{3}$ nella formula risolutiva di secondo grado?",
        back: "È una <strong>scelta di rappresentante</strong>, non l'affermazione che $-3$ abbia una sola radice quadrata: l'equazione $u^2 = \\Delta$ con $\\Delta \\neq 0$ ha sempre due soluzioni distinte e opposte, e nel caso di discriminante negativo nessuna delle due è privilegiata in modo canonico. Nella formula $z_\\pm = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$ basta fissarne una: il segno $\\pm$ esterno genera comunque entrambe le radici del polinomio."
      },
      {
        type: "domanda",
        front: "Risolvi $z^4 = -4$ e descrivi geometricamente le soluzioni.",
        back: "Si scrive $w = -4 = 4e^{i\\pi}$, da cui $\\rho = \\sqrt[4]{4} = \\sqrt{2}$ e $\\varphi_k = \\frac{\\pi}{4} + k\\frac{\\pi}{2}$ per $k = 0,1,2,3$. Le soluzioni sono $1+i$, $-1+i$, $-1-i$, $1-i$: i vertici di un quadrato inscritto nella circonferenza di raggio $\\sqrt{2}$ centrata nell'origine."
      }
    ]
};

