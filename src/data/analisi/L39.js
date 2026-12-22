const LESSON = {
    id: "L39", date: "Lezione 42 — 11 Dic 2026",
    title: "Integrazione delle funzioni razionali e sostituzioni notevoli",
    abstract: "Metodi sistematici per l'integrazione indefinita delle funzioni razionali fratte: completamento del quadrato, divisione euclidea, scomposizione in fratti semplici e formula di ricorrenza. Nella seconda parte, le sostituzioni notevoli (razionalizzanti, trigonometriche, iperboliche, formule parametriche) che riconducono intere classi di integrali al caso razionale.",

    sections: [
      {
        id: "s39-funzioni-razionali",
        type: "section",
        title: "Funzioni razionali: casi base e completamento del quadrato",
        icon: "➗",
        content: `<p><strong>Definizione (funzione razionale).</strong> Una funzione razionale è una funzione data dal rapporto di due polinomi a coefficienti reali:</p>
<p>$$f(x) = \\frac{P(x)}{Q(x)}, \\qquad P, Q \\in \\mathbb{R}[x], \\quad Q \\neq 0, \\qquad \\mathrm{dom}(f) = \\{x \\in \\mathbb{R} : Q(x) \\neq 0\\}.$$</p>
<p>L'obiettivo fondamentale dell'integrazione delle funzioni razionali è <strong>ridurre il calcolo di $\\int \\frac{P(x)}{Q(x)}\\,dx$ alla somma di integrali elementari immediatamente calcolabili</strong>.</p>`,
        subsections: [
          {
            subtitle: "Integrali elementari immediati",
            content: `<p>I blocchi elementari di base sono costituiti da frazioni con denominatore lineare o quadratico.</p>
<p><strong>Potenze lineari.</strong> Per $a, b \\in \\mathbb{R}$ con $a \\neq 0$ e $m \\in \\mathbb{N}_{\\ge 1}$, su ogni intervallo contenuto nel dominio si ha</p>
<p>$$\\int \\frac{1}{(ax+b)^m}\\,dx =
\\begin{cases}
\\dfrac{1}{a} \\ln|ax+b| + c & \\text{se } m = 1, \\\\[2ex]
\\dfrac{1}{a} \\dfrac{(ax+b)^{-m+1}}{-m+1} + c & \\text{se } m \\neq 1.
\\end{cases}$$</p>
<p><strong>Numeratore proporzionale alla derivata del denominatore.</strong> Se al numeratore compare la derivata (o un suo multiplo) di un polinomio quadratico $x^2 + b$ con $b \\gt 0$ (così da garantire che non vi siano zeri reali):</p>
<p>$$\\int \\frac{2x}{(x^2+b)^m}\\,dx =
\\begin{cases}
\\ln(x^2+b) + c & \\text{se } m = 1, \\\\[2ex]
\\dfrac{(x^2+b)^{-m+1}}{-m+1} + c & \\text{se } m \\neq 1.
\\end{cases}$$</p>`
          },
          {
            subtitle: "Denominatori quadratici con discriminante negativo",
            content: `<p>Quando il denominatore è un polinomio di secondo grado irriducibile $x^2 + px + q$ privo di radici reali ($\\Delta = p^2 - 4q \\lt 0$), si utilizza la tecnica del <strong>completamento del quadrato</strong> per ricondurre l'integrale alla derivata dell'arcotangente:</p>
<p>$$\\int \\frac{1}{y^2+1}\\,dy = \\arctan(y) + c.$$</p>`
          }
        ],
        formulas: [
          { label: "Potenza lineare, $m=1$", latex: "\\int \\frac{1}{ax+b}\\,dx = \\frac{1}{a}\\ln|ax+b| + c" },
          { label: "Arcotangente", latex: "\\int \\frac{1}{y^2+1}\\,dy = \\arctan(y) + c" }
        ]
      },

      {
        id: "s39-es-quadratico-irriducibile",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrazione con denominatore quadratico irriducibile",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int \\frac{1}{x^2+x+1}\\,dx.$$</p>`,
        steps: [
          `<p><strong>1. Verifica del discriminante e completamento del quadrato.</strong> Il polinomio a denominatore ha discriminante $\\Delta = 1^2 - 4(1)(1) = -3 \\lt 0$, dunque è privo di radici reali. I primi due termini $x^2+x$ possono essere visti come parte dello sviluppo del quadrato di un binomio:</p>
<p>$$\\left(x + \\frac{1}{2}\\right)^2 = x^2 + x + \\frac{1}{4} \\;\\Rightarrow\\; x^2 + x = \\left(x + \\frac{1}{2}\\right)^2 - \\frac{1}{4}.$$</p>
<p>Pertanto il denominatore si riscrive come</p>
<p>$$x^2 + x + 1 = \\left(x + \\frac{1}{2}\\right)^2 - \\frac{1}{4} + 1 = \\left(x + \\frac{1}{2}\\right)^2 + \\frac{3}{4}.$$</p>`,
          `<p><strong>2. Normalizzazione alla forma $y^2+1$.</strong> Raccogliamo la costante $\\frac{3}{4}$:</p>
<p>$$\\left(x + \\frac{1}{2}\\right)^2 + \\frac{3}{4} = \\frac{3}{4}\\left[\\frac{4}{3}\\left(x + \\frac{1}{2}\\right)^2 + 1\\right] = \\frac{3}{4}\\left[\\left(\\frac{2}{\\sqrt{3}}\\left(x + \\frac{1}{2}\\right)\\right)^2 + 1\\right].$$</p>`,
          `<p><strong>3. Sostituzione.</strong> Poniamo</p>
<p>$$y = \\frac{2}{\\sqrt{3}}\\left(x + \\frac{1}{2}\\right) \\;\\Rightarrow\\; dy = \\frac{2}{\\sqrt{3}}\\,dx \\iff dx = \\frac{\\sqrt{3}}{2}\\,dy.$$</p>`,
          `<p><strong>4. Calcolo dell'integrale.</strong></p>
<p>$$\\begin{aligned}
\\int \\frac{1}{x^2+x+1}\\,dx &= \\int \\frac{1}{\\frac{3}{4}\\left(y^2+1\\right)} \\cdot \\frac{\\sqrt{3}}{2}\\,dy \\\\
&= \\frac{4}{3}\\cdot\\frac{\\sqrt{3}}{2} \\int \\frac{1}{y^2+1}\\,dy \\\\
&= \\frac{2\\sqrt{3}}{3} \\arctan(y) + c \\\\
&= \\frac{2\\sqrt{3}}{3} \\arctan\\left(\\frac{2}{\\sqrt{3}}\\left(x + \\frac{1}{2}\\right)\\right) + c.
\\end{aligned}$$</p>`
        ]
      },

      {
        id: "s39-forma-equivalente",
        type: "note_box",
        title: "Forma equivalente dell'argomento dell'arcotangente",
        icon: "📝",
        content: `<p>Nel seguito useremo indifferentemente le due scritture</p>
<p>$$\\frac{2}{\\sqrt{3}}\\left(x+\\frac{1}{2}\\right) = \\frac{2x+1}{\\sqrt{3}}, \\qquad \\frac{2\\sqrt{3}}{3} = \\frac{2}{\\sqrt{3}},$$</p>
<p>che sono identiche: la seconda forma, con il numeratore $2x+1$ (cioè la <strong>derivata del denominatore</strong>) e il denominatore $\\sqrt{3} = \\sqrt{-\\Delta}$, è in genere la più comoda nei conti. Si tenga inoltre presente la relazione, usata più volte in seguito,</p>
<p>$$y = \\frac{2x+1}{\\sqrt{3}} \\;\\Rightarrow\\; y^2 + 1 = \\frac{(2x+1)^2 + 3}{3} = \\frac{4x^2+4x+4}{3} = \\frac{4}{3}\\left(x^2+x+1\\right).$$</p>`
      },

      {
        id: "s39-es-numeratore-lineare",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Numeratore lineare e denominatore quadratico irriducibile",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int \\frac{x}{x^2+x+1}\\,dx.$$</p>
<p>L'idea fondamentale consiste nello <strong>spezzare il numeratore per isolare la derivata del denominatore</strong>.</p>`,
        steps: [
          `<p><strong>1. Decomposizione del numeratore.</strong> La derivata del denominatore è $\\frac{d}{dx}(x^2+x+1) = 2x+1$. Facciamo comparire tale quantità al numeratore moltiplicando e dividendo per $2$:</p>
<p>$$x = \\frac{1}{2}(2x) = \\frac{1}{2}(2x + 1 - 1) = \\frac{1}{2}(2x+1) - \\frac{1}{2}.$$</p>
<p>L'integrale si scinde quindi in due parti distinte:</p>
<p>$$\\int \\frac{x}{x^2+x+1}\\,dx = \\frac{1}{2}\\int \\frac{2x+1}{x^2+x+1}\\,dx - \\frac{1}{2}\\int \\frac{1}{x^2+x+1}\\,dx.$$</p>`,
          `<p><strong>2. Primo integrale (forma logaritmica).</strong> Ponendo $u = x^2+x+1$, si ha $du = (2x+1)\\,dx$:</p>
<p>$$\\frac{1}{2}\\int \\frac{2x+1}{x^2+x+1}\\,dx = \\frac{1}{2}\\int \\frac{1}{u}\\,du = \\frac{1}{2}\\ln(x^2+x+1) + c_1,$$</p>
<p>dove non è necessario il valore assoluto poiché $x^2+x+1 \\gt 0$ per ogni $x \\in \\mathbb{R}$.</p>`,
          `<p><strong>3. Secondo integrale (forma arcotangente).</strong> È esattamente quello già risolto nell'esercizio precedente:</p>
<p>$$-\\frac{1}{2}\\int \\frac{1}{x^2+x+1}\\,dx = -\\frac{1}{2}\\left(\\frac{2\\sqrt{3}}{3} \\arctan\\left(\\frac{2x+1}{\\sqrt{3}}\\right)\\right) = -\\frac{\\sqrt{3}}{3} \\arctan\\left(\\frac{2x+1}{\\sqrt{3}}\\right).$$</p>`,
          `<p><strong>4. Conclusione.</strong></p>
<p>$$\\int \\frac{x}{x^2+x+1}\\,dx = \\frac{1}{2}\\ln(x^2+x+1) - \\frac{\\sqrt{3}}{3}\\arctan\\left(\\frac{2x+1}{\\sqrt{3}}\\right) + c.$$</p>`
        ]
      },

      {
        id: "s39-divisione-polinomiale",
        type: "section",
        title: "Grado del numeratore maggiore o uguale a quello del denominatore",
        icon: "✂️",
        content: `<p><strong>Divisione polinomiale preventiva.</strong> Se $\\deg P \\ge \\deg Q$, si effettua la divisione euclidea tra polinomi determinando il quoziente $A(x)$ e il resto $R(x)$ tali che</p>
<p>$$P(x) = A(x)Q(x) + R(x), \\qquad \\deg R \\lt \\deg Q.$$</p>
<p>Dividendo ambo i membri per $Q(x)$ si ottiene</p>
<p>$$\\frac{P(x)}{Q(x)} = A(x) + \\frac{R(x)}{Q(x)}.$$</p>
<p>L'integrale di $A(x)$ è immediato (essendo un polinomio), mentre la frazione $\\frac{R(x)}{Q(x)}$ ha ora il numeratore di grado <strong>strettamente minore</strong> rispetto al denominatore.</p>`,
        formulas: [
          { label: "Divisione euclidea", latex: "\\frac{P(x)}{Q(x)} = A(x) + \\frac{R(x)}{Q(x)}, \\qquad \\deg R \\lt \\deg Q" }
        ]
      },

      {
        id: "s39-es-divisione",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Divisione polinomiale ed integrazione",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale</p>
<p>$$\\int \\frac{x^2+2x+3}{x+2}\\,dx.$$</p>`,
        steps: [
          `<p><strong>1. Divisione tra polinomi.</strong> Poiché $\\deg(x^2+2x+3) = 2 \\ge \\deg(x+2) = 1$, eseguiamo la divisione: il quoziente è $x$ con resto $3$, poiché</p>
<p>$$(x^2+2x+3) - x(x+2) = (x^2+2x+3) - (x^2+2x) = 3.$$</p>
<p>Dunque</p>
<p>$$\\frac{x^2+2x+3}{x+2} = x + \\frac{3}{x+2}.$$</p>`,
          `<p><strong>2. Integrazione.</strong> Spezzando l'integrale:</p>
<p>$$\\int \\frac{x^2+2x+3}{x+2}\\,dx = \\int x\\,dx + \\int \\frac{3}{x+2}\\,dx = \\frac{x^2}{2} + 3\\ln|x+2| + c.$$</p>`
        ]
      },

      {
        id: "s39-fratti-semplici",
        type: "section",
        title: "Scomposizione in fratti semplici",
        icon: "🧩",
        content: `<p>Quando $\\deg P \\lt \\deg Q$, il metodo generale consiste nello scomporre il denominatore $Q(x)$ in fattori irriducibili su $\\mathbb{R}$ e successivamente decomporre la frazione nella somma di frazioni elementari dette <strong>fratti semplici</strong>.</p>`,
        subsections: [
          {
            subtitle: "Teorema di scomposizione in fratti semplici",
            content: `<p>Siano $P(x), Q(x) \\in \\mathbb{R}[x]$ con $\\deg P \\lt \\deg Q$. Sia la decomposizione in fattori irriducibili di $Q(x)$ su $\\mathbb{R}$ data da</p>
<p>$$Q(x) = a_n (x-b_1)^{h_1}(x-b_2)^{h_2}\\cdots(x-b_s)^{h_s}(x^2+c_1 x+d_1)^{m_1}\\cdots(x^2+c_k x+d_k)^{m_k},$$</p>
<p>dove $b_1, \\dots, b_s$ sono le radici reali distinte con molteplicità $h_1, \\dots, h_s$, e $x^2+c_i x+d_i$ sono polinomi quadratici a due a due distinti con $\\Delta_i = c_i^2 - 4d_i \\lt 0$ aventi molteplicità $m_i$. Allora <strong>esistono e sono univocamente determinati</strong> dei coefficienti reali tali che</p>
<p>$$\\begin{aligned}
\\frac{P(x)}{Q(x)} &= \\sum_{j=1}^s \\left( \\frac{A_{j1}}{x-b_j} + \\frac{A_{j2}}{(x-b_j)^2} + \\dots + \\frac{A_{jh_j}}{(x-b_j)^{h_j}} \\right) \\\\
&\\quad + \\sum_{i=1}^k \\left( \\frac{C_{i1}(2x+c_i) + D_{i1}}{x^2+c_i x+d_i} + \\dots + \\frac{C_{im_i}(2x+c_i) + D_{im_i}}{(x^2+c_i x+d_i)^{m_i}} \\right).
\\end{aligned}$$</p>
<p>La <strong>dimostrazione è omessa</strong>: esistenza e unicità dei coefficienti verranno presentate nelle lezioni successive. In questa sede se ne utilizza soltanto l'enunciato come strumento di calcolo.</p>`
          },
          {
            subtitle: "Perché scrivere il numeratore come $C(2x+c) + D$",
            content: `<p>Scrivere il numeratore del termine quadratico nella forma $C(2x+c) + D$ (anziché nella forma classica $Mx + N$) presenta il vantaggio immediato di <strong>isolare la derivata del denominatore</strong>. Posto $q(x) = x^2 + cx + d$ monico con $\\Delta = c^2 - 4d \\lt 0$ (dunque $q(x) \\gt 0$ per ogni $x \\in \\mathbb{R}$), si ha $q'(x) = 2x + c$ e il generico addendo si spezza in</p>
<p>$$\\frac{C\\,q'(x)}{q(x)^r} + \\frac{D}{q(x)^r}.$$</p>
<p>Il primo pezzo, proporzionale alla derivata del denominatore, è sempre immediato, ma <strong>non</strong> produce un logaritmo in tutti i casi:</p>
<p>$$\\int \\frac{C\\,q'(x)}{q(x)^r}\\,dx =
\\begin{cases}
C \\ln q(x) + k & \\text{se } r = 1, \\\\[2ex]
C \\dfrac{q(x)^{1-r}}{1-r} + k & \\text{se } r \\gt 1.
\\end{cases}$$</p>
<p>Dunque la «parte logaritmica» compare <strong>solo per la potenza $r = 1$</strong>; per le potenze superiori il contributo è una funzione razionale. Il secondo pezzo, privo del fattore $q'(x)$, va invece trattato con il completamento del quadrato (per $r = 1$ dà un'arcotangente) e, per $r \\gt 1$, con la formula di ricorrenza.</p>`
          }
        ]
      },

      {
        id: "s39-es-radici-distinte",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Radici reali distinte a denominatore",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int \\frac{1}{x^3-2x^2-5x+6}\\,dx.$$</p>`,
        steps: [
          `<p><strong>1. Fattorizzazione del denominatore.</strong> Cerchiamo una radice intera di $Q(x) = x^3-2x^2-5x+6$ tra i divisori del termine noto $\\{\\pm 1, \\pm 2, \\pm 3, \\pm 6\\}$:</p>
<p>$$Q(1) = 1 - 2 - 5 + 6 = 0.$$</p>
<p>Dunque $x=1$ è una radice. Dividendo per $(x-1)$ con la regola di Ruffini:</p>
<p>$$x^3-2x^2-5x+6 = (x-1)(x^2-x-6) = (x-1)(x-3)(x+2),$$</p>
<p>dove il trinomio si scompone notando che la somma delle radici è $1$ e il prodotto è $-6$.</p>`,
          `<p><strong>2. Impostazione della scomposizione.</strong> Poiché le tre radici sono reali e distinte (molteplicità $1$), cerchiamo tre costanti $A, B, C \\in \\mathbb{R}$ tali che, per ogni $x \\notin \\{1, -2, 3\\}$,</p>
<p>$$\\frac{1}{(x-1)(x+2)(x-3)} = \\frac{A}{x-1} + \\frac{B}{x+2} + \\frac{C}{x-3}.$$</p>
<p>Moltiplicando ambo i membri per il denominatore comune:</p>
<p>$$1 = A(x+2)(x-3) + B(x-1)(x-3) + C(x-1)(x+2).$$</p>`,
          `<p><strong>3. Perché si può valutare nelle radici del denominatore.</strong> L'uguaglianza appena scritta è un'uguaglianza tra due <strong>polinomi</strong>, dedotta per tutti gli $x$ diversi dai poli $1, -2, 3$. Due polinomi che coincidono su infiniti punti (qui su tutto $\\mathbb{R}$ privato di tre punti) hanno gli stessi coefficienti, dunque coincidono <em>identicamente</em> su $\\mathbb{R}$: la relazione vale per continuità anche in $x = 1$, $x = -2$ e $x = 3$, benché tali valori fossero esclusi dal dominio della frazione di partenza. È quindi lecito sostituirli per ricavare rapidamente i coefficienti.</p>`,
          `<p><strong>4. Calcolo dei coefficienti.</strong> Valutiamo l'identità polinomiale nelle radici:</p>
<p>$$\\begin{aligned}
x = 1:\\quad & 1 = A(3)(-2) = -6A &&\\Rightarrow\\; A = -\\tfrac{1}{6},\\\\
x = -2:\\quad & 1 = B(-3)(-5) = 15B &&\\Rightarrow\\; B = \\tfrac{1}{15},\\\\
x = 3:\\quad & 1 = C(2)(5) = 10C &&\\Rightarrow\\; C = \\tfrac{1}{10}.
\\end{aligned}$$</p>
<p>Verifica rapida: il numeratore non ha termini di grado $2$, dunque deve valere $A+B+C = 0$, e infatti $-\\frac{1}{6} + \\frac{1}{15} + \\frac{1}{10} = \\frac{-5+2+3}{30} = 0$.</p>`,
          `<p><strong>5. Integrazione.</strong> Integrando termine a termine su un qualunque intervallo contenuto nel dominio:</p>
<p>$$\\begin{aligned}
\\int \\frac{dx}{x^3-2x^2-5x+6} &= -\\frac{1}{6}\\int \\frac{dx}{x-1} + \\frac{1}{15}\\int \\frac{dx}{x+2} + \\frac{1}{10}\\int \\frac{dx}{x-3} \\\\
&= -\\frac{1}{6}\\ln|x-1| + \\frac{1}{15}\\ln|x+2| + \\frac{1}{10}\\ln|x-3| + k.
\\end{aligned}$$</p>`
        ]
      },

      {
        id: "s39-polo-multiplo",
        type: "note_box",
        title: "Come si estraggono i coefficienti relativi a un polo multiplo",
        icon: "🔍",
        content: `<p>Il trucco di «valutare nella radice» funziona senza modifiche <strong>solo per i poli semplici</strong>. Se $b$ è una radice di $Q$ di molteplicità $h \\ge 2$, la scomposizione ha la forma</p>
<p>$$\\frac{P(x)}{Q(x)} = \\frac{A_1}{x-b} + \\frac{A_2}{(x-b)^2} + \\dots + \\frac{A_h}{(x-b)^h} + S(x),$$</p>
<p>dove $S(x)$ raccoglie tutti gli altri fratti semplici ed è una funzione <strong>regolare in un intorno di $b$</strong> (i suoi denominatori non si annullano in $b$). Moltiplicando per $(x-b)^h$ si ottiene</p>
<p>$$\\varphi(x) := (x-b)^h\\,\\frac{P(x)}{Q(x)} = A_h + A_{h-1}(x-b) + \\dots + A_1 (x-b)^{h-1} + (x-b)^h S(x),$$</p>
<p>e il membro destro si estende a una funzione di classe $C^\\infty$ in un intorno di $b$: è dunque lo sviluppo di Taylor di $\\varphi$ in $b$ a meno di termini di ordine $\\ge h$. Derivando $k$ volte e valutando in $x = b$, tutti gli addendi contenenti $(x-b)^{k+1}$ si annullano e sopravvive solo il coefficiente cercato:</p>
<p>$$A_{h-k} = \\frac{\\varphi^{(k)}(b)}{k!}, \\qquad k = 0, 1, \\dots, h-1.$$</p>
<p>In particolare $A_h = \\varphi(b)$ e $A_{h-1} = \\varphi'(b)$: è questo il motivo per cui, nei conti, si <em>valuta e si deriva</em> la funzione $\\varphi$ nel punto $b$. In alternativa si può sempre ridurre tutto a denominatore comune e risolvere il sistema lineare nei coefficienti: i due metodi danno ovviamente lo stesso risultato, garantito unico dal teorema.</p>`
      },

      {
        id: "s39-es-molteplicita-alta",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Fattore lineare con molteplicità elevata",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int \\frac{2x+1}{(x+1)^4}\\,dx.$$</p>`,
        steps: [
          `<p><strong>1. Scomposizione teorica.</strong> Secondo il teorema generale la frazione si decompone come</p>
<p>$$\\frac{2x+1}{(x+1)^4} = \\frac{A}{x+1} + \\frac{B}{(x+1)^2} + \\frac{C}{(x+1)^3} + \\frac{D}{(x+1)^4},$$</p>
<p>cioè, a denominatore comune, $2x+1 = A(x+1)^3 + B(x+1)^2 + C(x+1) + D$.</p>`,
          `<p><strong>2. Calcolo rapido dei coefficienti.</strong> In alternativa all'espansione polinomiale, poniamo $u = x+1$, da cui $x = u-1$ e $2x+1 = 2u - 1$:</p>
<p>$$\\frac{2x+1}{(x+1)^4} = \\frac{2u-1}{u^4} = \\frac{2}{u^3} - \\frac{1}{u^4} = \\frac{2}{(x+1)^3} - \\frac{1}{(x+1)^4}.$$</p>
<p>Confrontando con la forma generale: $A = 0$, $B = 0$, $C = 2$, $D = -1$. Si noti che questo è esattamente il metodo descritto sopra: la traslazione $u = x+1$ non fa altro che scrivere lo sviluppo di Taylor del numeratore $\\varphi(x) = 2x+1$ centrato nel polo $x = -1$.</p>`,
          `<p><strong>3. Integrazione.</strong></p>
<p>$$\\begin{aligned}
\\int \\frac{2x+1}{(x+1)^4}\\,dx &= 2\\int (x+1)^{-3}\\,dx - \\int (x+1)^{-4}\\,dx \\\\
&= 2\\,\\frac{(x+1)^{-2}}{-2} - \\frac{(x+1)^{-3}}{-3} + k \\\\
&= -\\frac{1}{(x+1)^2} + \\frac{1}{3(x+1)^3} + k.
\\end{aligned}$$</p>`
        ]
      },

      {
        id: "s39-es-misto-lineare",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Fattore lineare semplice e fattore lineare multiplo",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale</p>
<p>$$\\int \\frac{1}{x^3-2x^2+x}\\,dx.$$</p>`,
        steps: [
          `<p><strong>1. Fattorizzazione.</strong> Raccogliendo $x$ a fattor comune:</p>
<p>$$x^3-2x^2+x = x(x^2-2x+1) = x(x-1)^2.$$</p>`,
          `<p><strong>2. Scomposizione in fratti semplici.</strong></p>
<p>$$\\frac{1}{x(x-1)^2} = \\frac{A}{x} + \\frac{B}{x-1} + \\frac{C}{(x-1)^2}.$$</p>
<p>Riduciamo a denominatore comune, ottenendo di nuovo un'identità fra polinomi valida per ogni $x \\in \\mathbb{R}$:</p>
<p>$$\\begin{aligned}
1 &= A(x-1)^2 + Bx(x-1) + Cx \\\\
&= A(x^2 - 2x + 1) + B(x^2 - x) + Cx \\\\
&= x^2(A+B) + x(-2A - B + C) + A.
\\end{aligned}$$</p>`,
          `<p><strong>3. Sistema lineare.</strong> Uguagliando i coefficienti dei termini di ugual grado:</p>
<p>$$\\begin{cases} A + B = 0 \\\\ -2A - B + C = 0 \\\\ A = 1 \\end{cases}
\\;\\Rightarrow\\;
\\begin{cases} A = 1 \\\\ B = -1 \\\\ C = 2A + B = 1. \\end{cases}$$</p>
<p>In alternativa, con il metodo del polo multiplo: $A = \\left.\\frac{1}{(x-1)^2}\\right|_{x=0} = 1$, $C = \\left.\\frac{1}{x}\\right|_{x=1} = 1$ e $B = \\left.\\frac{d}{dx}\\left(\\frac{1}{x}\\right)\\right|_{x=1} = -1$.</p>`,
          `<p><strong>4. Integrazione.</strong></p>
<p>$$\\begin{aligned}
\\int \\frac{dx}{x^3-2x^2+x} &= \\int \\frac{dx}{x} - \\int \\frac{dx}{x-1} + \\int \\frac{dx}{(x-1)^2} \\\\
&= \\ln|x| - \\ln|x-1| - \\frac{1}{x-1} + c.
\\end{aligned}$$</p>`
        ]
      },

      {
        id: "s39-es-quadratico-irr-fratti",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Fattore lineare e fattore quadratico irriducibile",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale</p>
<p>$$\\int \\frac{1}{(x+1)(x^2+x+1)}\\,dx.$$</p>`,
        steps: [
          `<p><strong>1. Scomposizione.</strong> Poiché $x^2+x+1$ ha $\\Delta = -3 \\lt 0$, è irriducibile. La scomposizione assume la forma</p>
<p>$$\\frac{1}{(x+1)(x^2+x+1)} = \\frac{A}{x+1} + \\frac{B(2x+1) + C}{x^2+x+1}.$$</p>
<p>Moltiplicando ambo i membri per il denominatore comune:</p>
<p>$$\\begin{aligned}
1 &= A(x^2+x+1) + [B(2x+1)+C](x+1) \\\\
&= Ax^2 + Ax + A + B(2x^2 + 3x + 1) + C(x+1) \\\\
&= x^2(A + 2B) + x(A + 3B + C) + (A + B + C).
\\end{aligned}$$</p>`,
          `<p><strong>2. Risoluzione del sistema.</strong></p>
<p>$$\\begin{cases} A + 2B = 0 \\\\ A + 3B + C = 0 \\\\ A + B + C = 1 \\end{cases}
\\;\\Rightarrow\\;
\\begin{cases} A = -2B \\\\ C = -B \\\\ -2B = 1 \\end{cases}$$</p>
<p>da cui</p>
<p>$$A = 1, \\qquad B = -\\frac{1}{2}, \\qquad C = \\frac{1}{2}.$$</p>`,
          `<p><strong>3. Integrazione.</strong> La decomposizione dà</p>
<p>$$\\int \\frac{dx}{(x+1)(x^2+x+1)} = \\int \\frac{dx}{x+1} - \\frac{1}{2}\\int \\frac{2x+1}{x^2+x+1}\\,dx + \\frac{1}{2}\\int \\frac{dx}{x^2+x+1}.$$</p>
<p>Qui il fattore quadratico compare con potenza $r = 1$: la parte proporzionale alla derivata del denominatore produce effettivamente un logaritmo. Utilizzando i calcoli già svolti:</p>
<p>$$\\begin{aligned}
&= \\ln|x+1| - \\frac{1}{2}\\ln(x^2+x+1) + \\frac{1}{2}\\left(\\frac{2\\sqrt{3}}{3}\\arctan\\left(\\frac{2x+1}{\\sqrt{3}}\\right)\\right) + c \\\\
&= \\ln|x+1| - \\frac{1}{2}\\ln(x^2+x+1) + \\frac{\\sqrt{3}}{3}\\arctan\\left(\\frac{2x+1}{\\sqrt{3}}\\right) + c.
\\end{aligned}$$</p>`
        ]
      },

      {
        id: "s39-es-potenza-quadratica",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Calcolo di $\\int \\frac{1}{(x^2+1)^2}\\,dx$ per parti",
        icon: "✎",
        source: "docente",
        content: `<p>Quando compaiono fattori quadratici elevati a potenza $m \\ge 2$, l'integrazione della componente priva del termine derivata si ottiene <strong>integrando per parti</strong>. Calcoliamo</p>
<p>$$\\int \\frac{1}{(x^2+1)^2}\\,dx.$$</p>`,
        steps: [
          `<p><strong>1. Artificio algebrico al numeratore.</strong> Sommiamo e sottraiamo $x^2$:</p>
<p>$$\\begin{aligned}
\\int \\frac{dx}{(x^2+1)^2} &= \\int \\frac{1+x^2-x^2}{(x^2+1)^2}\\,dx \\\\
&= \\int \\frac{1+x^2}{(x^2+1)^2}\\,dx - \\int \\frac{x^2}{(x^2+1)^2}\\,dx \\\\
&= \\int \\frac{dx}{x^2+1} - \\int x \\cdot \\frac{x}{(x^2+1)^2}\\,dx.
\\end{aligned}$$</p>`,
          `<p><strong>2. Integrazione per parti.</strong> Nel secondo integrale scegliamo:</p>
<p>fattore finito $f(x) = x \\Rightarrow f'(x) = 1$; fattore differenziale $g'(x) = \\frac{x}{(x^2+1)^2} = \\frac{1}{2}\\frac{2x}{(x^2+1)^2} \\Rightarrow g(x) = -\\frac{1}{2}\\frac{1}{x^2+1}$.</p>
<p>$$\\begin{aligned}
\\int x \\frac{x}{(x^2+1)^2}\\,dx &= x \\left(-\\frac{1}{2}\\frac{1}{x^2+1}\\right) - \\int 1 \\cdot \\left(-\\frac{1}{2}\\frac{1}{x^2+1}\\right)\\,dx \\\\
&= -\\frac{1}{2}\\frac{x}{x^2+1} + \\frac{1}{2}\\int \\frac{dx}{x^2+1} \\\\
&= -\\frac{1}{2}\\frac{x}{x^2+1} + \\frac{1}{2}\\arctan(x).
\\end{aligned}$$</p>`,
          `<p><strong>3. Conclusione.</strong></p>
<p>$$\\begin{aligned}
\\int \\frac{dx}{(x^2+1)^2} &= \\arctan(x) - \\left(-\\frac{1}{2}\\frac{x}{x^2+1} + \\frac{1}{2}\\arctan(x)\\right) + c \\\\
&= \\frac{1}{2}\\arctan(x) + \\frac{1}{2}\\frac{x}{x^2+1} + c.
\\end{aligned}$$</p>`
        ]
      },

      {
        id: "s39-ricorrenza",
        type: "section",
        title: "Formula di ricorrenza per le potenze di $(x^2+1)$",
        icon: "🔁",
        content: `<p><strong>Proposizione.</strong> Sia $I_m = \\int \\frac{1}{(x^2+1)^m}\\,dx$ con $m \\ge 2$. Allora vale la formula ricorsiva</p>
<p>$$I_m = \\frac{x}{2(m-1)(x^2+1)^{m-1}} + \\frac{2m-3}{2m-2}\\, I_{m-1},$$</p>
<p>con condizione base $I_1 = \\int \\frac{1}{x^2+1}\\,dx = \\arctan(x) + c$.</p>`,
        subsections: [
          {
            subtitle: "Dimostrazione",
            content: `<p>La dimostrazione segue lo stesso schema per parti mostrato nel caso $m=2$:</p>
<p>$$I_m = \\int \\frac{1+x^2-x^2}{(x^2+1)^m}\\,dx = I_{m-1} - \\int x \\frac{x}{(x^2+1)^m}\\,dx.$$</p>
<p>Integrando per parti con $f(x)=x$ e $g'(x) = \\frac{x}{(x^2+1)^m} \\Rightarrow g(x) = -\\frac{1}{2(m-1)(x^2+1)^{m-1}}$ si ottiene</p>
<p>$$\\int x \\frac{x}{(x^2+1)^m}\\,dx = -\\frac{x}{2(m-1)(x^2+1)^{m-1}} + \\frac{1}{2(m-1)} I_{m-1}.$$</p>
<p>Sostituendo e raccogliendo $I_{m-1}$:</p>
<p>$$I_m = \\frac{x}{2(m-1)(x^2+1)^{m-1}} + \\left(1 - \\frac{1}{2(m-1)}\\right) I_{m-1} = \\frac{x}{2(m-1)(x^2+1)^{m-1}} + \\frac{2m-3}{2m-2} I_{m-1}. \\;\\blacksquare$$</p>`
          },
          {
            subtitle: "Esempio: $\\int \\frac{1}{(x^2+x+1)^2}\\,dx$",
            content: `<p>Si completa prima il quadrato al denominatore:</p>
<p>$$x^2+x+1 = \\frac{3}{4}\\left[ \\left(\\frac{2}{\\sqrt{3}}\\left(x+\\frac{1}{2}\\right)\\right)^2 + 1 \\right] \\;\\Rightarrow\\; (x^2+x+1)^2 = \\frac{9}{16} \\left[ \\left(\\frac{2}{\\sqrt{3}}\\left(x+\\frac{1}{2}\\right)\\right)^2 + 1 \\right]^2.$$</p>
<p>Ponendo $y = \\frac{2x+1}{\\sqrt{3}}$, da cui $dx = \\frac{\\sqrt{3}}{2}\\,dy$, l'integrale diventa</p>
<p>$$\\int \\frac{dx}{(x^2+x+1)^2} = \\frac{16}{9} \\cdot \\frac{\\sqrt{3}}{2} \\int \\frac{dy}{(y^2+1)^2} = \\frac{8\\sqrt{3}}{9}\\, I_2(y), \\qquad I_2(y) = \\frac{1}{2}\\arctan(y) + \\frac{1}{2}\\,\\frac{y}{y^2+1}.$$</p>
<p>Torniamo alla variabile $x$ trattando separatamente i due addendi, ricordando che $y = \\frac{2x+1}{\\sqrt{3}}$ e $\\frac{1}{y^2+1} = \\frac{3}{4(x^2+x+1)}$:</p>
<p>$$\\frac{8\\sqrt{3}}{9}\\cdot\\frac{1}{2}\\arctan(y) = \\frac{4\\sqrt{3}}{9}\\arctan\\left(\\frac{2x+1}{\\sqrt{3}}\\right),$$</p>
<p>$$\\frac{8\\sqrt{3}}{9}\\cdot\\frac{y}{2(y^2+1)} = \\frac{4\\sqrt{3}}{9}\\cdot\\frac{2x+1}{\\sqrt{3}}\\cdot\\frac{3}{4(x^2+x+1)} = \\frac{2x+1}{3(x^2+x+1)}.$$</p>
<p>In conclusione</p>
<p>$$\\int \\frac{dx}{(x^2+x+1)^2} = \\frac{4\\sqrt{3}}{9}\\arctan\\left(\\frac{2x+1}{\\sqrt{3}}\\right) + \\frac{2x+1}{3(x^2+x+1)} + c.$$</p>`
          },
          {
            subtitle: "Verifica del risultato per derivazione",
            content: `<p>È sempre opportuno controllare il risultato derivando la primitiva trovata. Posto</p>
<p>$$F(x) = \\frac{4\\sqrt{3}}{9}\\arctan\\left(\\frac{2x+1}{\\sqrt{3}}\\right) + \\frac{2x+1}{3(x^2+x+1)},$$</p>
<p>per il primo addendo si ha</p>
<p>$$\\frac{4\\sqrt{3}}{9}\\cdot\\frac{2/\\sqrt{3}}{1+\\frac{(2x+1)^2}{3}} = \\frac{8}{9}\\cdot\\frac{3}{3+(2x+1)^2} = \\frac{8}{9}\\cdot\\frac{3}{4(x^2+x+1)} = \\frac{2}{3(x^2+x+1)},$$</p>
<p>e per il secondo</p>
<p>$$\\frac{2\\cdot 3(x^2+x+1) - (2x+1)\\cdot 3(2x+1)}{9(x^2+x+1)^2} = \\frac{6x^2+6x+6-3(4x^2+4x+1)}{9(x^2+x+1)^2} = \\frac{-2x^2-2x+1}{3(x^2+x+1)^2}.$$</p>
<p>Sommando con denominatore comune $3(x^2+x+1)^2$:</p>
<p>$$F'(x) = \\frac{2(x^2+x+1) + (-2x^2-2x+1)}{3(x^2+x+1)^2} = \\frac{3}{3(x^2+x+1)^2} = \\frac{1}{(x^2+x+1)^2},$$</p>
<p>che è esattamente la funzione integranda.</p>`
          }
        ],
        formulas: [
          { label: "Ricorrenza $I_m$", latex: "I_m = \\frac{x}{2(m-1)(x^2+1)^{m-1}} + \\frac{2m-3}{2m-2}\\, I_{m-1}" },
          { label: "Base", latex: "I_1 = \\arctan(x) + c" },
          { label: "Caso $m=2$", latex: "I_2 = \\frac{1}{2}\\arctan(x) + \\frac{1}{2}\\frac{x}{x^2+1} + c" }
        ]
      },

      {
        id: "s39-x4-piu-16",
        type: "note_box",
        title: "Fattorizzazione di binomi del tipo $x^4+a^4$",
        icon: "🧮",
        content: `<p>Consideriamo l'integrale $\\int \\frac{1}{x^4+16}\\,dx$. Il polinomio $x^4+16$ non ha radici reali, ma per il teorema fondamentale dell'algebra deve potersi scomporre nel prodotto di due polinomi di secondo grado a coefficienti reali con $\\Delta \\lt 0$. Per determinarli, <strong>aggiungiamo e sottraiamo il doppio prodotto</strong>:</p>
<p>$$x^4+16 = (x^2+4)^2 - 8x^2 = (x^2+4)^2 - (2\\sqrt{2}x)^2 = (x^2 - 2\\sqrt{2}x + 4)(x^2 + 2\\sqrt{2}x + 4).$$</p>
<p>Entrambi i fattori quadratici hanno $\\Delta = (2\\sqrt{2})^2 - 4(4) = 8 - 16 = -8 \\lt 0$. La scomposizione teorica si imposta dunque come</p>
<p>$$\\frac{1}{x^4+16} = \\frac{A(2x+2\\sqrt{2}) + B}{x^2+2\\sqrt{2}x+4} + \\frac{C(2x-2\\sqrt{2}) + D}{x^2-2\\sqrt{2}x+4}.$$</p>`
      },

      {
        id: "s39-primitive-elementari",
        type: "alert_box",
        title: "Non tutte le primitive sono elementari — ma quelle razionali sì",
        icon: "⚠️",
        content: `<p>Non tutte le funzioni continue ammettono primitive esprimibili in termini di funzioni elementari (polinomi, razionali, esponenziali, logaritmi, funzioni trigonometriche e iperboliche con relative inverse). Ad esempio, integrali notevoli quali</p>
<p>$$\\int e^{-x^2}\\,dx, \\qquad \\int \\frac{\\sin x}{x}\\,dx, \\qquad \\int \\frac{1}{\\ln x}\\,dx$$</p>
<p>non sono esprimibili tramite funzioni elementari. Al contrario, per le <strong>funzioni razionali fratte</strong> il teorema di scomposizione in fratti semplici assicura che la primitiva è <strong>sempre</strong> esprimibile mediante una combinazione di funzioni razionali, logaritmi e arcotangenti.</p>`
      },

      {
        id: "s39-radici-fratte",
        type: "section",
        title: "Sostituzioni notevoli: radici di funzioni fratte",
        icon: "🔄",
        content: `<p>Consideriamo integrali in cui la variabile $x$ compare all'interno di una radice ennesima di un rapporto di funzioni affini:</p>
<p>$$\\int R\\left(x, \\sqrt[n]{\\frac{ax+b}{cx+d}}\\right)\\,dx,$$</p>
<p>dove $R$ indica una funzione razionale nelle due variabili indicate.</p>`,
        subsections: [
          {
            subtitle: "Sostituzione razionalizzante: ipotesi e meccanismo",
            content: `<p>Supponiamo $ad - bc \\neq 0$ (condizione <strong>essenziale</strong>: se $ad - bc = 0$ il rapporto $\\frac{ax+b}{cx+d}$ è costante dove definito, la radice è una costante e la posizione $t = \\sqrt[n]{\\frac{ax+b}{cx+d}}$ non è un cambio di variabile ammissibile). Lavoriamo inoltre su un intervallo $I$ contenuto nel dominio reale della radice, cioè su cui $\\frac{ax+b}{cx+d} \\ge 0$ se $n$ è pari (e $cx+d \\neq 0$ in ogni caso). Posto</p>
<p>$$t = \\sqrt[n]{\\frac{ax+b}{cx+d}} \\iff t^n = \\frac{ax+b}{cx+d},$$</p>
<p>si ricava esplicitamente, risolvendo $t^n(cx+d) = ax+b$ rispetto a $x$:</p>
<p>$$x = \\frac{b - d\\,t^n}{c\\,t^n - a}, \\qquad dx = \\frac{n\\,(ad-bc)\\,t^{n-1}}{(c\\,t^n-a)^2}\\,dt.$$</p>
<p>Poiché sia $x$ sia $dx$ si esprimono come funzioni razionali di $t$, e la radice stessa coincide con $t$, l'integrando si trasforma in una funzione razionale della sola variabile $t$: ecco perché la sostituzione è detta <strong>razionalizzante</strong>. L'ipotesi $ad - bc \\neq 0$ garantisce anche $dx \\neq 0$ per $t \\neq 0$, dunque la monotonia stretta del cambio di variabile su ciascun intervallo.</p>`
          }
        ],
        formulas: [
          { label: "Sostituzione razionalizzante", latex: "t = \\sqrt[n]{\\frac{ax+b}{cx+d}}, \\qquad x = \\frac{b - d\\,t^n}{c\\,t^n - a}, \\qquad ad-bc \\neq 0" }
        ]
      },

      {
        id: "s39-es-radice-semplice",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Sostituzione con radice quadrata semplice",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int \\frac{1}{(x+6)\\sqrt{x+2}}\\,dx.$$</p>`,
        steps: [
          `<p><strong>1. Cambiamento di variabile.</strong> L'integrando è definito per $x \\gt -2$. Poniamo</p>
<p>$$t = \\sqrt{x+2} \\;\\Rightarrow\\; t^2 = x+2 \\;\\Rightarrow\\; x = t^2 - 2, \\qquad t \\gt 0, \\qquad dx = 2t\\,dt.$$</p>`,
          `<p><strong>2. Trasformazione dell'integrale.</strong></p>
<p>$$\\begin{aligned}
\\int \\frac{dx}{(x+6)\\sqrt{x+2}} &= \\int \\frac{1}{(t^2-2+6)t} \\cdot 2t\\,dt \\\\
&= \\int \\frac{2t}{(t^2+4)t}\\,dt = \\int \\frac{2}{t^2+4}\\,dt.
\\end{aligned}$$</p>`,
          `<p><strong>3. Calcolo della primitiva.</strong> Raccogliendo $4$ al denominatore:</p>
<p>$$\\int \\frac{2}{t^2+4}\\,dt = 2 \\int \\frac{dt}{4\\left(\\frac{t^2}{4}+1\\right)} = \\frac{1}{2} \\int \\frac{dt}{\\left(\\frac{t}{2}\\right)^2+1}.$$</p>
<p>Ponendo $u = \\frac{t}{2}$, da cui $dt = 2\\,du$:</p>
<p>$$\\frac{1}{2} \\int \\frac{2\\,du}{u^2+1} = \\arctan(u) + c = \\arctan\\left(\\frac{t}{2}\\right) + c.$$</p>`,
          `<p><strong>4. Ritorno alla variabile originale.</strong> Sostituendo $t = \\sqrt{x+2}$:</p>
<p>$$\\int \\frac{1}{(x+6)\\sqrt{x+2}}\\,dx = \\arctan\\left(\\frac{\\sqrt{x+2}}{2}\\right) + c.$$</p>`
        ]
      },

      {
        id: "s39-es-radice-rapporto",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Radice di un rapporto frazionario",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p>
<p>$$\\int \\sqrt{\\frac{2x+1}{x-1}}\\,dx.$$</p>`,
        steps: [
          `<p><strong>1. Dominio e intervalli di lavoro.</strong> Qui $a = 2$, $b = 1$, $c = 1$, $d = -1$, dunque $ad - bc = -2 - 1 = -3 \\neq 0$: la sostituzione razionalizzante è legittima. L'integranda è definita dove $\\frac{2x+1}{x-1} \\ge 0$ e $x \\neq 1$, cioè su</p>
<p>$$D = \\left(-\\infty, -\\tfrac{1}{2}\\right] \\cup (1, +\\infty).$$</p>
<p>Si lavorerà separatamente sui due intervalli: sul ramo $x \\gt 1$ si ha $t \\gt \\sqrt{2}$, mentre sul ramo $x \\le -\\frac12$ si ha $0 \\le t \\lt \\sqrt{2}$. In entrambi i casi la corrispondenza $x \\leftrightarrow t$ è strettamente monotona (decrescente), come conferma il segno di $dx/dt$.</p>`,
          `<p><strong>2. Sostituzione razionalizzante.</strong> Poniamo $t = \\sqrt{\\frac{2x+1}{x-1}}$ con $t \\ge 0$, cioè $t^2 = \\frac{2x+1}{x-1}$. Esplicitiamo $x$:</p>
<p>$$\\begin{aligned}
t^2(x-1) = 2x+1 &\\Rightarrow t^2 x - t^2 = 2x+1 \\\\
&\\Rightarrow x(t^2-2) = t^2+1 \\\\
&\\Rightarrow x = \\frac{t^2+1}{t^2-2}.
\\end{aligned}$$</p>`,
          `<p><strong>3. Calcolo del differenziale.</strong></p>
<p>$$\\begin{aligned}
dx &= \\frac{2t(t^2-2) - (t^2+1)(2t)}{(t^2-2)^2}\\,dt \\\\
&= \\frac{2t^3 - 4t - 2t - 2t^3}{(t^2-2)^2}\\,dt = \\frac{-6t}{(t^2-2)^2}\\,dt.
\\end{aligned}$$</p>
<p>Coerentemente con la formula generale, $-6t = n(ad-bc)t^{n-1}$ con $n = 2$ e $ad-bc = -3$.</p>`,
          `<p><strong>4. Formulazione dell'integrale razionale.</strong></p>
<p>$$\\int \\sqrt{\\frac{2x+1}{x-1}}\\,dx = \\int t \\cdot \\frac{-6t}{(t^2-2)^2}\\,dt = \\int \\frac{-6t^2}{(t^2-2)^2}\\,dt.$$</p>
<p>Poiché $t^2-2 = (t-\\sqrt{2})(t+\\sqrt{2})$, il denominatore è $(t-\\sqrt{2})^2(t+\\sqrt{2})^2$.</p>`,
          `<p><strong>5. Scomposizione in fratti semplici.</strong></p>
<p>$$\\frac{-6t^2}{(t-\\sqrt{2})^2(t+\\sqrt{2})^2} = \\frac{A}{t-\\sqrt{2}} + \\frac{B}{(t-\\sqrt{2})^2} + \\frac{C}{t+\\sqrt{2}} + \\frac{D}{(t+\\sqrt{2})^2}.$$</p>
<p>Posto $r = \\sqrt{2}$, moltiplichiamo entrambi i membri per $(t-r)^2$:</p>
<p>$$\\frac{-6t^2}{(t+r)^2} = B + A(t-r) + (t-r)^2\\left[\\frac{C}{t+r} + \\frac{D}{(t+r)^2}\\right].$$</p>
<p>Si osservi che qui <strong>non</strong> si sta valutando un'identità fra polinomi: moltiplicando solo per $(t-r)^2$ restano al denominatore i fattori $t+r$. L'uguaglianza vale per ogni $t \\neq \\pm r$, ma entrambi i membri si estendono a funzioni di classe $C^\\infty$ in un intorno di $t = r$, perché in $t = r = \\sqrt{2}$ il denominatore residuo vale $t+r = 2\\sqrt{2} \\neq 0$. È dunque lecito valutare e derivare in $t = r$.</p>`,
          `<p><strong>6. Determinazione dei coefficienti.</strong> <em>Valutazione in $t = r$</em>: tutti i termini che contengono il fattore $(t-r)$ si annullano e resta il solo $B$:</p>
<p>$$B = \\left.\\frac{-6t^2}{(t+\\sqrt{2})^2}\\right|_{t=\\sqrt{2}} = \\frac{-12}{8} = -\\frac{3}{2}.$$</p>
<p><em>Derivazione e valutazione in $t = r$</em>: la derivata di $B$ è nulla, quella di $A(t-r)$ vale $A$, mentre la derivata del terzo addendo è</p>
<p>$$2(t-r)\\left[\\frac{C}{t+r}+\\frac{D}{(t+r)^2}\\right] + (t-r)^2\\frac{d}{dt}\\left[\\frac{C}{t+r}+\\frac{D}{(t+r)^2}\\right],$$</p>
<p>somma di due termini che contengono entrambi il fattore $(t-r)$ e che quindi si annullano in $t=r$. Derivando il membro sinistro,</p>
<p>$$\\frac{d}{dt}\\left(\\frac{-6t^2}{(t+r)^2}\\right) = \\frac{-12t(t+r)^2 + 12t^2(t+r)}{(t+r)^4} = \\frac{-12rt}{(t+r)^3},$$</p>
<p>e valutando in $t = r = \\sqrt{2}$:</p>
<p>$$A = \\frac{-24}{16\\sqrt{2}} = -\\frac{3}{2\\sqrt{2}} = -\\frac{3\\sqrt{2}}{4}.$$</p>
<p>Poiché la funzione $\\frac{-6t^2}{(t^2-2)^2}$ è <strong>pari</strong>, scambiando $t \\mapsto -t$ si ottiene immediatamente $D = B = -\\frac{3}{2}$ e $C = -A = \\frac{3\\sqrt{2}}{4}$.</p>`,
          `<p><strong>7. Integrazione nella variabile $t$.</strong></p>
<p>$$\\begin{aligned}
\\int \\frac{-6t^2}{(t^2-2)^2}\\,dt &= A\\ln|t-\\sqrt{2}| - \\frac{B}{t-\\sqrt{2}} + C\\ln|t+\\sqrt{2}| - \\frac{D}{t+\\sqrt{2}} + k \\\\
&= -\\frac{3\\sqrt{2}}{4}\\ln|t-\\sqrt{2}| + \\frac{3}{2(t-\\sqrt{2})} + \\frac{3\\sqrt{2}}{4}\\ln|t+\\sqrt{2}| + \\frac{3}{2(t+\\sqrt{2})} + k \\\\
&= \\frac{3\\sqrt{2}}{4}\\ln\\left|\\frac{t+\\sqrt{2}}{t-\\sqrt{2}}\\right| + \\frac{3}{2}\\cdot\\frac{(t+\\sqrt{2})+(t-\\sqrt{2})}{t^2-2} + k \\\\
&= \\frac{3\\sqrt{2}}{4}\\ln\\left|\\frac{t+\\sqrt{2}}{t-\\sqrt{2}}\\right| + \\frac{3t}{t^2-2} + k.
\\end{aligned}$$</p>`,
          `<p><strong>8. Ritorno alla variabile $x$.</strong> Osserviamo che</p>
<p>$$t^2 - 2 = \\frac{2x+1}{x-1} - 2 = \\frac{(2x+1) - 2(x-1)}{x-1} = \\frac{3}{x-1},$$</p>
<p>da cui $\\frac{3t}{t^2-2} = t(x-1)$. Sostituendo $t = \\sqrt{\\frac{2x+1}{x-1}}$ si ottiene, su ciascuno dei due intervalli del dominio,</p>
<p>$$\\int \\sqrt{\\frac{2x+1}{x-1}}\\,dx = (x-1)\\sqrt{\\frac{2x+1}{x-1}} + \\frac{3\\sqrt{2}}{4}\\,\\ln\\left|\\frac{\\sqrt{\\frac{2x+1}{x-1}}+\\sqrt{2}}{\\sqrt{\\frac{2x+1}{x-1}}-\\sqrt{2}}\\right| + k.$$</p>
<p>Per $x \\gt 1$ il primo addendo si riscrive come $\\sqrt{(x-1)(2x+1)}$, mentre per $x \\lt -\\frac12$ vale $-\\sqrt{(x-1)(2x+1)}$.</p>`,
          `<p><strong>9. Verifica.</strong> Posto $F(x) = (x-1)t$ con $t = t(x)$, da $2tt' = -\\frac{3}{(x-1)^2}$ segue $t' = -\\frac{3}{2t(x-1)^2}$, quindi</p>
<p>$$F'(x) = t + (x-1)t' = t - \\frac{3}{2t(x-1)}, \\qquad \\frac{d}{dx}\\left[\\frac{3\\sqrt{2}}{4}\\ln\\left|\\frac{t+\\sqrt{2}}{t-\\sqrt{2}}\\right|\\right] = -\\frac{3t'}{t^2-2} = \\frac{3}{2t(x-1)},$$</p>
<p>la cui somma è esattamente $t = \\sqrt{\\frac{2x+1}{x-1}}$, come richiesto.</p>`
        ]
      },

      {
        id: "s39-trig-iperboliche",
        type: "section",
        title: "Radici quadrate di polinomi di secondo grado",
        icon: "📐",
        content: `<p>Per integrali contenenti espressioni del tipo $\\sqrt{1-x^2}$, $\\sqrt{1+x^2}$, $\\sqrt{x^2-1}$, le sostituzioni ideali sfruttano le identità trigonometriche ed iperboliche fondamentali:</p>
<p>$$\\cos^2 t + \\sin^2 t = 1 \\;\\Rightarrow\\; 1 - \\sin^2 t = \\cos^2 t;$$</p>
<p>$$\\cosh^2 t - \\sinh^2 t = 1 \\;\\Rightarrow\\; 1 + \\sinh^2 t = \\cosh^2 t \\quad \\text{e} \\quad \\cosh^2 t - 1 = \\sinh^2 t.$$</p>`,
        subsections: [
          {
            subtitle: "Condizioni sulle tre sostituzioni",
            content: `<p>Per poter semplificare la radice <strong>senza valori assoluti</strong> occorre scegliere l'intervallo in cui la nuova variabile varia, in modo che la funzione sostituita sia strettamente monotona e che la quantità sotto radice abbia segno controllato.</p>
<ul>
<li><p>$\\sqrt{1-x^2}$, definita per $-1 \\le x \\le 1$: si pone $x = \\sin t$ con $t \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, dove $\\cos t \\ge 0$ e quindi $\\sqrt{1-\\sin^2 t} = \\cos t$.</p></li>
<li><p>$\\sqrt{1+x^2}$, definita per ogni $x \\in \\mathbb{R}$: si pone $x = \\sinh t$ con $t \\in \\mathbb{R}$ ($\\sinh$ è una biiezione crescente di $\\mathbb{R}$ in $\\mathbb{R}$) e, essendo $\\cosh t \\gt 0$, vale $\\sqrt{1+\\sinh^2 t} = \\cosh t$.</p></li>
<li><p>$\\sqrt{x^2-1}$, definita per $|x| \\ge 1$: il dominio è unione di <strong>due</strong> intervalli. Sul ramo $x \\ge 1$ si pone $x = \\cosh t$ con $t \\ge 0$ (dove $\\sinh t \\ge 0$, dunque $\\sqrt{\\cosh^2 t - 1} = \\sinh t$); sul ramo $x \\le -1$ si pone invece $x = -\\cosh t$ con $t \\ge 0$, da cui $dx = -\\sinh t\\,dt$ e ancora $\\sqrt{x^2-1} = \\sinh t$.</p></li>
</ul>
<p>In tutti i casi la primitiva va determinata <strong>separatamente su ciascun intervallo del dominio</strong>.</p>`
          }
        ]
      },

      {
        id: "s39-es-radice-1-meno-x2",
        type: "esercizio_svolto",
        title: "Esercizio svolto — $\\int \\sqrt{1-x^2}\\,dx$",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare $\\int \\sqrt{1-x^2}\\,dx$, definito per $1-x^2 \\ge 0 \\iff -1 \\le x \\le 1$.</p>`,
        steps: [
          `<p><strong>1. Sostituzione.</strong></p>
<p>$$x = \\sin t, \\quad t \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\;\\Rightarrow\\; dx = \\cos t\\,dt.$$</p>
<p>Poiché per $t \\in [-\\pi/2, \\pi/2]$ si ha $\\cos t \\ge 0$, si ottiene $\\sqrt{1-\\sin^2 t} = \\sqrt{\\cos^2 t} = \\cos t$.</p>`,
          `<p><strong>2. Integrale trasformato.</strong></p>
<p>$$\\int \\sqrt{1-x^2}\\,dx = \\int \\cos t \\cdot \\cos t\\,dt = \\int \\cos^2 t\\,dt.$$</p>`,
          `<p><strong>3. Calcolo con le formule di bisezione.</strong> Usando $\\cos^2 t = \\frac{1+\\cos(2t)}{2}$ e $\\sin(2t) = 2\\sin t\\cos t$:</p>
<p>$$\\int \\cos^2 t\\,dt = \\frac{1}{2}\\int 1\\,dt + \\frac{1}{2}\\int \\cos(2t)\\,dt = \\frac{t}{2} + \\frac{\\sin(2t)}{4} + c = \\frac{t}{2} + \\frac{\\sin t \\cos t}{2} + c.$$</p>`,
          `<p><strong>4. Ritorno alla variabile $x$.</strong> Essendo $t = \\arcsin x$, $\\sin t = x$ e $\\cos t = \\sqrt{1-x^2}$:</p>
<p>$$\\int \\sqrt{1-x^2}\\,dx = \\frac{1}{2}\\arcsin x + \\frac{1}{2}x\\sqrt{1-x^2} + c, \\qquad x \\in [-1,1].$$</p>`
        ]
      },

      {
        id: "s39-es-radice-1-piu-x2",
        type: "esercizio_svolto",
        title: "Esercizio svolto — $\\int \\sqrt{1+x^2}\\,dx$",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare $\\int \\sqrt{1+x^2}\\,dx$, definito per ogni $x \\in \\mathbb{R}$.</p>`,
        steps: [
          `<p><strong>1. Sostituzione iperbolica.</strong></p>
<p>$$x = \\sinh t, \\quad t \\in \\mathbb{R} \\;\\Rightarrow\\; dx = \\cosh t\\,dt.$$</p>
<p>Poiché $\\cosh t \\gt 0$ per ogni $t \\in \\mathbb{R}$, si ha $\\sqrt{1+\\sinh^2 t} = \\cosh t$ e dunque $\\int \\sqrt{1+x^2}\\,dx = \\int \\cosh^2 t\\,dt$.</p>`,
          `<p><strong>2. Calcolo mediante la definizione esponenziale.</strong> Con $\\cosh t = \\frac{e^t + e^{-t}}{2}$:</p>
<p>$$\\begin{aligned}
\\int \\cosh^2 t\\,dt &= \\int \\frac{e^{2t} + e^{-2t} + 2}{4}\\,dt \\\\
&= \\frac{1}{4}\\int e^{2t}\\,dt + \\frac{1}{4}\\int e^{-2t}\\,dt + \\frac{1}{2}\\int 1\\,dt \\\\
&= \\frac{1}{8}e^{2t} - \\frac{1}{8}e^{-2t} + \\frac{1}{2}t + c.
\\end{aligned}$$</p>
<p>Riconoscendo che $\\frac{1}{8}(e^{2t} - e^{-2t}) = \\frac{1}{4}\\sinh(2t) = \\frac{1}{2}\\sinh t \\cosh t$, si ottiene la forma compatta</p>
<p>$$\\int \\cosh^2 t\\,dt = \\frac{1}{2}\\sinh t \\cosh t + \\frac{t}{2} + c.$$</p>`,
          `<p><strong>3. Ritorno alla variabile $x$.</strong> Si usa la funzione settore seno iperbolico, inversa di $\\sinh$ su tutto $\\mathbb{R}$:</p>
<p>$$t = \\operatorname{settsinh}(x) = \\ln\\left(x + \\sqrt{x^2+1}\\right),$$</p>
<p>con $\\sinh t = x$ e $\\cosh t = \\sqrt{1+x^2}$. Pertanto</p>
<p>$$\\int \\sqrt{1+x^2}\\,dx = \\frac{1}{2}x\\sqrt{1+x^2} + \\frac{1}{2}\\ln\\left(x + \\sqrt{x^2+1}\\right) + c, \\qquad x \\in \\mathbb{R}.$$</p>`
        ]
      },

      {
        id: "s39-es-radice-x2-meno-1",
        type: "esercizio_svolto",
        title: "Esercizio svolto — $\\int \\sqrt{x^2-1}\\,dx$ (due rami)",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare $\\int \\sqrt{x^2-1}\\,dx$, definito per $|x| \\ge 1$, cioè sui due intervalli $(-\\infty,-1]$ e $[1,+\\infty)$.</p>`,
        steps: [
          `<p><strong>1. Ramo $x \\ge 1$.</strong> Poniamo</p>
<p>$$x = \\cosh t, \\quad t \\ge 0 \\;\\Rightarrow\\; dx = \\sinh t\\,dt, \\qquad \\sqrt{\\cosh^2 t - 1} = \\sinh t \\ge 0.$$</p>
<p>L'integrale diventa $\\int \\sinh^2 t\\,dt$, calcolabile come nel caso precedente usando $\\sinh t = \\frac{e^t-e^{-t}}{2}$:</p>
<p>$$\\begin{aligned}
\\int \\sinh^2 t\\,dt &= \\int \\frac{e^{2t}+e^{-2t}-2}{4}\\,dt = \\frac{1}{8}e^{2t} - \\frac{1}{8}e^{-2t} - \\frac{t}{2} + c \\\\
&= \\frac{1}{2}\\sinh t \\cosh t - \\frac{t}{2} + c.
\\end{aligned}$$</p>
<p>Poiché su $t \\ge 0$ l'inversa è $t = \\operatorname{settcosh}(x) = \\ln\\left(x+\\sqrt{x^2-1}\\right)$, con $\\cosh t = x$ e $\\sinh t = \\sqrt{x^2-1}$:</p>
<p>$$\\int \\sqrt{x^2-1}\\,dx = \\frac{1}{2}x\\sqrt{x^2-1} - \\frac{1}{2}\\ln\\left(x+\\sqrt{x^2-1}\\right) + c, \\qquad x \\ge 1.$$</p>`,
          `<p><strong>2. Ramo $x \\le -1$.</strong> Qui la sostituzione $x = \\cosh t$ non è utilizzabile (il coseno iperbolico è sempre positivo); si pone invece</p>
<p>$$x = -\\cosh t, \\quad t \\ge 0 \\;\\Rightarrow\\; dx = -\\sinh t\\,dt, \\qquad \\sqrt{x^2-1} = \\sinh t.$$</p>
<p>Dunque</p>
<p>$$\\int \\sqrt{x^2-1}\\,dx = \\int \\sinh t \\,(-\\sinh t)\\,dt = -\\int \\sinh^2 t\\,dt = -\\frac{1}{2}\\sinh t \\cosh t + \\frac{t}{2} + c.$$</p>
<p>Essendo $\\cosh t = -x$, $\\sinh t = \\sqrt{x^2-1}$ e, grazie all'identità $\\left(\\sqrt{x^2-1}-x\\right)\\left(\\sqrt{x^2-1}+x\\right) = -1$,</p>
<p>$$t = \\ln\\left(-x+\\sqrt{x^2-1}\\right) = -\\ln\\left|x+\\sqrt{x^2-1}\\right|,$$</p>
<p>si ottiene</p>
<p>$$\\int \\sqrt{x^2-1}\\,dx = \\frac{1}{2}x\\sqrt{x^2-1} - \\frac{1}{2}\\ln\\left|x+\\sqrt{x^2-1}\\right| + c, \\qquad x \\le -1.$$</p>`,
          `<p><strong>3. Formula unificata.</strong> Le due espressioni si scrivono in modo unico su ciascun intervallo del dominio come</p>
<p>$$\\int \\sqrt{x^2-1}\\,dx = \\frac{1}{2}x\\sqrt{x^2-1} - \\frac{1}{2}\\ln\\left|x+\\sqrt{x^2-1}\\right| + c, \\qquad |x| \\ge 1.$$</p>`
        ]
      },

      {
        id: "s39-eulero",
        type: "note_box",
        title: "Sostituzioni razionalizzanti di Eulero",
        icon: "💡",
        content: `<p>In alternativa alle funzioni iperboliche, per calcolare $\\int \\sqrt{x^2+1}\\,dx$ è possibile usare la prima sostituzione di Eulero:</p>
<p>$$t = -x + \\sqrt{x^2+1} \\iff \\sqrt{x^2+1} = x + t.$$</p>
<p>Elevando al quadrato ambo i membri:</p>
<p>$$x^2+1 = x^2 + 2xt + t^2 \\;\\Rightarrow\\; 1 = 2xt + t^2 \\;\\Rightarrow\\; x = \\frac{1-t^2}{2t},$$</p>
<p>che riconduce immediatamente l'integrale a quello di una funzione razionale.</p>`
      },

      {
        id: "s39-formule-parametriche",
        type: "section",
        title: "Formule parametriche per integrali trigonometrici",
        icon: "🌀",
        content: `<p>Le formule parametriche permettono di trasformare qualunque funzione razionale in seno e coseno in una funzione razionale polinomiale nella nuova variabile $t$.</p>
<p><strong>Proposizione.</strong> Ponendo $t = \\tan\\left(\\frac{x}{2}\\right)$ per $x \\in (-\\pi, \\pi)$, si ha</p>
<p>$$\\sin x = \\frac{2t}{1+t^2}, \\qquad \\cos x = \\frac{1-t^2}{1+t^2}, \\qquad dx = \\frac{2}{1+t^2}\\,dt.$$</p>`,
        subsections: [
          {
            subtitle: "Dimostrazione",
            content: `<p>Ricordando le formule di duplicazione e l'identità $\\cos^2\\left(\\frac{x}{2}\\right) = \\frac{1}{1+\\tan^2\\left(\\frac{x}{2}\\right)}$:</p>
<p>$$\\sin x = 2\\sin\\left(\\frac{x}{2}\\right)\\cos\\left(\\frac{x}{2}\\right) = 2 \\frac{\\sin\\left(\\frac{x}{2}\\right)}{\\cos\\left(\\frac{x}{2}\\right)} \\cos^2\\left(\\frac{x}{2}\\right) = 2\\tan\\left(\\frac{x}{2}\\right) \\frac{1}{1+\\tan^2\\left(\\frac{x}{2}\\right)} = \\frac{2t}{1+t^2}.$$</p>
<p>Analogamente</p>
<p>$$\\cos x = \\cos^2\\left(\\frac{x}{2}\\right) - \\sin^2\\left(\\frac{x}{2}\\right) = \\cos^2\\left(\\frac{x}{2}\\right)\\left(1 - \\tan^2\\left(\\frac{x}{2}\\right)\\right) = \\frac{1-t^2}{1+t^2}.$$</p>
<p>Infine, invertendo la sostituzione si ha $x = 2\\arctan(t)$, da cui derivando $dx = \\frac{2}{1+t^2}\\,dt$. $\\blacksquare$</p>`
          }
        ],
        formulas: [
          { label: "Formule parametriche", latex: "t = \\tan\\left(\\frac{x}{2}\\right): \\quad \\sin x = \\frac{2t}{1+t^2}, \\quad \\cos x = \\frac{1-t^2}{1+t^2}, \\quad dx = \\frac{2}{1+t^2}\\,dt" }
        ]
      },

      {
        id: "s39-es-cosecante",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale della cosecante",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale</p>
<p>$$\\int \\frac{1}{\\sin x}\\,dx.$$</p>`,
        steps: [
          `<p><strong>1. Applicazione delle formule parametriche.</strong> Lavorando su un intervallo in cui $\\sin x \\neq 0$ e $x \\in (-\\pi,\\pi)$, poniamo $t = \\tan\\left(\\frac{x}{2}\\right)$ e sostituiamo $\\sin x = \\frac{2t}{1+t^2}$, $dx = \\frac{2}{1+t^2}\\,dt$:</p>
<p>$$\\int \\frac{dx}{\\sin x} = \\int \\frac{1+t^2}{2t} \\cdot \\frac{2}{1+t^2}\\,dt = \\int \\frac{1}{t}\\,dt.$$</p>`,
          `<p><strong>2. Integrazione e risostituzione.</strong></p>
<p>$$\\int \\frac{1}{t}\\,dt = \\ln|t| + c = \\ln\\left|\\tan\\left(\\frac{x}{2}\\right)\\right| + c.$$</p>`
        ]
      },

      {
        id: "s39-tan-x",
        type: "section",
        title: "Sostituzione $y = \\tan x$ per funzioni pari in seno e coseno",
        icon: "📈",
        content: `<p>Quando l'integrando contiene solo <strong>potenze pari</strong> di seno e coseno oppure la tangente, la sostituzione $t = \\tan(x/2)$ risulta spesso inutilmente pesante. Risulta invece molto più vantaggiosa la sostituzione, valida su ogni intervallo del tipo $\\left(-\\frac{\\pi}{2}+k\\pi, \\frac{\\pi}{2}+k\\pi\\right)$:</p>
<p>$$y = \\tan x \\;\\Rightarrow\\; dx = \\frac{1}{1+y^2}\\,dy,$$</p>
<p>in quanto</p>
<p>$$\\cos^2 x = \\frac{1}{1+y^2}, \\qquad \\sin^2 x = \\frac{y^2}{1+y^2}.$$</p>`,
        formulas: [
          { label: "Sostituzione tangente", latex: "y = \\tan x: \\quad \\cos^2 x = \\frac{1}{1+y^2}, \\quad \\sin^2 x = \\frac{y^2}{1+y^2}, \\quad dx = \\frac{dy}{1+y^2}" }
        ]
      },

      {
        id: "s39-es-tangente",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Sostituzione con la tangente",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale</p>
<p>$$\\int \\frac{\\tan x}{1+\\sin^2 x}\\,dx.$$</p>`,
        steps: [
          `<p><strong>1. Cambiamento di variabile.</strong> Poniamo $y = \\tan x$, con $x \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$. Dunque</p>
<p>$$\\sin^2 x = \\frac{y^2}{1+y^2}, \\qquad dx = \\frac{dy}{1+y^2}.$$</p>`,
          `<p><strong>2. Sostituzione nell'integrale.</strong></p>
<p>$$\\begin{aligned}
\\int \\frac{\\tan x}{1+\\sin^2 x}\\,dx &= \\int \\frac{y}{1 + \\frac{y^2}{1+y^2}} \\cdot \\frac{dy}{1+y^2} \\\\
&= \\int \\frac{y}{\\frac{1+y^2+y^2}{1+y^2}} \\cdot \\frac{dy}{1+y^2} \\\\
&= \\int \\frac{y}{1+2y^2}\\,dy.
\\end{aligned}$$</p>`,
          `<p><strong>3. Calcolo dell'integrale razionale.</strong> La derivata del denominatore è $\\frac{d}{dy}(1+2y^2) = 4y$. Moltiplicando e dividendo per $4$:</p>
<p>$$\\int \\frac{y}{1+2y^2}\\,dy = \\frac{1}{4} \\int \\frac{4y}{1+2y^2}\\,dy = \\frac{1}{4}\\ln(1+2y^2) + c,$$</p>
<p>dove il valore assoluto non serve perché $1+2y^2 \\gt 0$.</p>`,
          `<p><strong>4. Risostituzione.</strong> Con $y = \\tan x$:</p>
<p>$$\\int \\frac{\\tan x}{1+\\sin^2 x}\\,dx = \\frac{1}{4}\\ln(1+2\\tan^2 x) + c.$$</p>`
        ]
      },

      {
        id: "s39-cambio-definiti",
        type: "section",
        title: "Cambiamento di variabile negli integrali definiti",
        icon: "🎯",
        content: `<p>Sia $f$ una funzione <strong>continua</strong> su $[a,b]$ e sia $g$ una funzione di classe $C^1$ (cioè derivabile con derivata continua) e <strong>strettamente monotona</strong> su un intervallo $J$, tale che $g(J) = [a,b]$. Si noti la distinzione fra l'intervallo $J$ di definizione di $g$ (dove varia la nuova variabile $t$) e la sua immagine $[a,b]$ (dove varia la variabile originaria $x = g(t)$). Posto</p>
<p>$$\\alpha = g^{-1}(a), \\qquad \\beta = g^{-1}(b),$$</p>
<p>vale la formula del cambio di variabile:</p>
<p>$$\\int_a^b f(x)\\,dx = \\int_{\\alpha}^{\\beta} f(g(t))\\, g'(t)\\,dt.$$</p>`,
        subsections: [
          {
            subtitle: "Sul ruolo dell'orientamento",
            content: `<p>Se $g$ è strettamente crescente si ha $\\alpha \\lt \\beta$ e $g' \\ge 0$; se invece $g$ è strettamente decrescente si ha $\\alpha \\gt \\beta$ e $g' \\le 0$. In quest'ultimo caso gli estremi dell'integrale trasformato risultano «invertiti», ma il segno negativo di $g'$ compensa esattamente l'inversione dell'orientamento, cosicché la formula resta valida senza modifiche. Questo consente di calcolare direttamente il valore dell'integrale definito modificando gli estremi di integrazione, <strong>senza dover risostituire la variabile originaria $x$ nella primitiva</strong>.</p>`
          },
          {
            subtitle: "Esempio illustrativo",
            content: `<p>Calcoliamo $\\int_0^1 \\sqrt{1-x^2}\\,dx$ con la sostituzione $x = g(t) = \\sin t$. Qui $f(x) = \\sqrt{1-x^2}$ è continua su $[0,1]$ e $g$ è di classe $C^1$ e strettamente crescente su $J = \\left[0, \\frac{\\pi}{2}\\right]$, con $g(J) = [0,1]$. Gli estremi trasformati sono</p>
<p>$$\\alpha = g^{-1}(0) = 0, \\qquad \\beta = g^{-1}(1) = \\frac{\\pi}{2},$$</p>
<p>e dunque</p>
<p>$$\\int_0^1 \\sqrt{1-x^2}\\,dx = \\int_0^{\\pi/2} \\cos t \\cdot \\cos t\\,dt = \\left[\\frac{t}{2} + \\frac{\\sin t \\cos t}{2}\\right]_0^{\\pi/2} = \\frac{\\pi}{4},$$</p>
<p>in accordo con l'interpretazione geometrica (un quarto del cerchio di raggio $1$).</p>`
          }
        ],
        formulas: [
          { label: "Cambio di variabile (definiti)", latex: "\\int_a^b f(x)\\,dx = \\int_{\\alpha}^{\\beta} f(g(t))\\, g'(t)\\,dt, \\qquad \\alpha = g^{-1}(a),\\; \\beta = g^{-1}(b)" }
        ]
      },

      {
        id: "s39-esercizi-proposti-box",
        type: "integrazione_box",
        title: "Integrazione — non detto dal docente",
        icon: "📚",
        content: `<p>Esercizi sui contenuti di questa lezione, generati dal verificatore e non svolti dal docente. Le soluzioni sono nel box sotto ogni traccia.</p>`
      },

      {
        id: "s39-ex-teoria-1",
        type: "esercizio",
        title: "Teoria 1",
        kind: "teoria",
        source: "integrazione",
        icon: "🧠",
        content: `<p>Sia $f(x)=\\frac{P(x)}{Q(x)}$ con $P,Q\\in\\mathbb{R}[x]$ e $\\deg P\\ge\\deg Q$. Qual è il primo passo da compiere per calcolare $\\int f(x)\\,dx$? Enunciare il risultato su cui si basa e applicarlo a $f(x)=\\frac{x^2+2x+3}{x+2}$.</p>`,
        solution: `<p><strong>Passo 1 — Divisione euclidea.</strong> Il primo passo è la divisione euclidea di $P$ per $Q$: esistono (e sono unici) $A,R\\in\\mathbb{R}[x]$ tali che</p>
<p>$$P(x)=A(x)Q(x)+R(x), \\qquad \\deg R \\lt \\deg Q.$$</p>
<p><strong>Passo 2 — Riscrittura della frazione.</strong> Dividendo per $Q(x)$ si ottiene, per ogni $x$ con $Q(x)\\neq 0$,</p>
<p>$$\\frac{P(x)}{Q(x)}=A(x)+\\frac{R(x)}{Q(x)}.$$</p>
<p>L'integrale di $A$ è immediato perché $A$ è un polinomio; la frazione residua $\\frac{R}{Q}$ ha ora numeratore di grado strettamente minore del denominatore e può quindi essere trattata con la scomposizione in fratti semplici.</p>
<p><strong>Passo 3 — Applicazione.</strong> Nel caso proposto $(x^2+2x+3)-x(x+2)=3$, dunque $A(x)=x$, $R(x)=3$ e</p>
<p>$$\\frac{x^2+2x+3}{x+2}=x+\\frac{3}{x+2}.$$</p>
<p><strong>Passo 4 — Integrazione.</strong> Su ogni intervallo contenuto in $\\mathbb{R}\\setminus\\{-2\\}$,</p>
<p>$$\\int\\frac{x^2+2x+3}{x+2}\\,dx=\\frac{x^2}{2}+3\\ln|x+2|+k.$$</p>`
      },

      {
        id: "s39-ex-teoria-2",
        type: "esercizio",
        title: "Teoria 2",
        kind: "teoria",
        source: "integrazione",
        icon: "🧠",
        content: `<p>Sia $q(x)=x^2+cx+d$ con $\\Delta=c^2-4d \\lt 0$. Spiegare perché nei fratti semplici conviene scrivere il numeratore relativo al fattore $q(x)^r$ nella forma $C\\,q'(x)+D$ anziché nella forma $Mx+N$, e dire che tipo di funzioni si ottengono integrando i due addendi, distinguendo i casi $r=1$ e $r \\gt 1$.</p>`,
        solution: `<p><strong>Passo 1 — Le due forme sono equivalenti.</strong> Poiché $q'(x)=2x+c$, ogni polinomio di primo grado si scrive in modo unico come $C(2x+c)+D$: dato $Mx+N$ basta porre</p>
<p>$$C=\\frac{M}{2}, \\qquad D=N-\\frac{Mc}{2}.$$</p>
<p><strong>Passo 2 — Il vantaggio.</strong> Il generico addendo si spezza in</p>
<p>$$\\frac{C\\,q'(x)}{q(x)^r}+\\frac{D}{q(x)^r},$$</p>
<p>e il primo pezzo è immediato con la sostituzione $u=q(x)$, $du=q'(x)\\,dx$.</p>
<p><strong>Passo 3 — Primo addendo: logaritmo solo se $r=1$.</strong></p>
<p>$$\\int \\frac{C\\,q'(x)}{q(x)^r}\\,dx =
\\begin{cases}
C \\ln q(x) + k & \\text{se } r = 1, \\\\[2ex]
C \\dfrac{q(x)^{1-r}}{1-r} + k & \\text{se } r \\gt 1.
\\end{cases}$$</p>
<p>Il valore assoluto non serve perché $\\Delta \\lt 0$ implica $q(x) \\gt 0$ per ogni $x\\in\\mathbb{R}$. Per $r \\gt 1$ il contributo è una funzione <strong>razionale</strong>, non un logaritmo.</p>
<p><strong>Passo 4 — Secondo addendo: completamento del quadrato.</strong></p>
<p>$$q(x)=\\left(x+\\frac{c}{2}\\right)^2+\\frac{-\\Delta}{4}=\\frac{-\\Delta}{4}\\left[\\left(\\frac{2x+c}{\\sqrt{-\\Delta}}\\right)^2+1\\right],$$</p>
<p>da cui, con $y=\\frac{2x+c}{\\sqrt{-\\Delta}}$, ci si riconduce a $\\int\\frac{dy}{(y^2+1)^r}$: per $r=1$ si ottiene un'<strong>arcotangente</strong>, per $r \\gt 1$ si applica la formula di ricorrenza per $I_r$.</p>`
      },

      {
        id: "s39-ex-teoria-3",
        type: "esercizio",
        title: "Teoria 3",
        kind: "teoria",
        source: "integrazione",
        icon: "🧠",
        content: `<p>Posto $I_m=\\int\\frac{1}{(x^2+1)^m}\\,dx$, dimostrare che per ogni $m\\ge 2$ vale</p>
<p>$$I_m=\\frac{x}{2(m-1)(x^2+1)^{m-1}}+\\frac{2m-3}{2m-2}\\,I_{m-1}$$</p>
<p>e usarla per calcolare $I_3$.</p>`,
        solution: `<p><strong>Passo 1 — Artificio algebrico.</strong> Si somma e sottrae $x^2$ al numeratore:</p>
<p>$$\\begin{aligned}
I_m &= \\int\\frac{1+x^2-x^2}{(x^2+1)^m}\\,dx \\\\
&= \\int\\frac{dx}{(x^2+1)^{m-1}}-\\int x\\cdot\\frac{x}{(x^2+1)^m}\\,dx \\\\
&= I_{m-1}-\\int x\\cdot\\frac{x}{(x^2+1)^m}\\,dx.
\\end{aligned}$$</p>
<p><strong>Passo 2 — Integrazione per parti.</strong> Nel secondo integrale si prende come fattore finito $f(x)=x$, $f'(x)=1$, e come fattore differenziale $g'(x)=\\frac{x}{(x^2+1)^m}$, la cui primitiva è</p>
<p>$$g(x)=-\\frac{1}{2(m-1)(x^2+1)^{m-1}},$$</p>
<p>come si verifica derivando: $\\frac{d}{dx}\\left[-\\frac{1}{2(m-1)}(x^2+1)^{1-m}\\right]=\\frac{x}{(x^2+1)^m}$. Si ottiene</p>
<p>$$\\int x\\cdot\\frac{x}{(x^2+1)^m}\\,dx=-\\frac{x}{2(m-1)(x^2+1)^{m-1}}+\\frac{1}{2(m-1)}I_{m-1}.$$</p>
<p><strong>Passo 3 — Ricorrenza.</strong> Sostituendo nel Passo 1 e raccogliendo $I_{m-1}$:</p>
<p>$$\\begin{aligned}
I_m &= I_{m-1}+\\frac{x}{2(m-1)(x^2+1)^{m-1}}-\\frac{1}{2(m-1)}I_{m-1} \\\\
&= \\frac{x}{2(m-1)(x^2+1)^{m-1}}+\\left(1-\\frac{1}{2(m-1)}\\right)I_{m-1},
\\end{aligned}$$</p>
<p>e poiché $1-\\frac{1}{2(m-1)}=\\frac{2m-3}{2m-2}$ si ottiene la tesi.</p>
<p><strong>Passo 4 — Applicazione a $I_3$.</strong> Per $m=2$:</p>
<p>$$I_2=\\frac{x}{2(x^2+1)}+\\frac{1}{2}\\arctan x.$$</p>
<p>Per $m=3$:</p>
<p>$$\\begin{aligned}
I_3 &= \\frac{x}{4(x^2+1)^2}+\\frac{3}{4}I_2 \\\\
&= \\frac{x}{4(x^2+1)^2}+\\frac{3x}{8(x^2+1)}+\\frac{3}{8}\\arctan x+k.
\\end{aligned}$$</p>`
      },

      {
        id: "s39-ex-scritto-1",
        type: "esercizio",
        title: "Scritto 1",
        kind: "scritto",
        source: "integrazione",
        icon: "✏️",
        content: `<p>Calcolare $\\int \\frac{5x-4}{x^2-x-2}\\,dx$.</p>`,
        solution: `<p><strong>Passo 1 — Fattorizzazione.</strong> Il denominatore ha $\\Delta=1+8=9 \\gt 0$ e radici $2$ e $-1$, dunque</p>
<p>$$x^2-x-2=(x-2)(x+1).$$</p>
<p><strong>Passo 2 — Impostazione.</strong> Poiché il grado del numeratore ($1$) è minore di quello del denominatore ($2$) e le radici sono reali e semplici, si cerca</p>
<p>$$\\frac{5x-4}{(x-2)(x+1)}=\\frac{A}{x-2}+\\frac{B}{x+1} \\iff 5x-4=A(x+1)+B(x-2)$$</p>
<p>per ogni $x\\in\\mathbb{R}$ (identità fra polinomi, lecita anche nei poli).</p>
<p><strong>Passo 3 — Coefficienti.</strong></p>
<p>$$\\begin{aligned}
x = 2:\\quad & 6=3A &&\\Rightarrow\\; A=2,\\\\
x = -1:\\quad & -9=-3B &&\\Rightarrow\\; B=3.
\\end{aligned}$$</p>
<p>Verifica sul coefficiente di $x$: $A+B=5$, corretto.</p>
<p><strong>Passo 4 — Integrazione.</strong> Su ogni intervallo contenuto in $\\mathbb{R}\\setminus\\{-1,2\\}$,</p>
<p>$$\\int \\frac{5x-4}{x^2-x-2}\\,dx=2\\int\\frac{dx}{x-2}+3\\int\\frac{dx}{x+1}=2\\ln|x-2|+3\\ln|x+1|+k.$$</p>`
      },

      {
        id: "s39-ex-scritto-2",
        type: "esercizio",
        title: "Scritto 2",
        kind: "scritto",
        source: "integrazione",
        icon: "✏️",
        content: `<p>Calcolare $\\int \\frac{3x+2}{x^2+4x+13}\\,dx$.</p>`,
        solution: `<p><strong>Passo 1 — Dominio.</strong> Il denominatore ha $\\Delta=16-52=-36 \\lt 0$, dunque è irriducibile e strettamente positivo su $\\mathbb{R}$: l'integranda è definita su tutto $\\mathbb{R}$.</p>
<p><strong>Passo 2 — Decomposizione del numeratore.</strong> La derivata del denominatore è $2x+4$; isolandola:</p>
<p>$$3x+2=\\frac{3}{2}(2x+4)-6+2=\\frac{3}{2}(2x+4)-4,$$</p>
<p>da cui</p>
<p>$$\\int \\frac{3x+2}{x^2+4x+13}\\,dx=\\frac{3}{2}\\int\\frac{2x+4}{x^2+4x+13}\\,dx-4\\int\\frac{dx}{x^2+4x+13}.$$</p>
<p><strong>Passo 3 — Parte logaritmica.</strong> Con $u=x^2+4x+13$ si ottiene $\\frac{3}{2}\\ln(x^2+4x+13)$ (niente valore assoluto perché $u \\gt 0$).</p>
<p><strong>Passo 4 — Parte arcotangente.</strong> Completando il quadrato:</p>
<p>$$x^2+4x+13=(x+2)^2+9=9\\left[\\left(\\frac{x+2}{3}\\right)^2+1\\right];$$</p>
<p>con $y=\\frac{x+2}{3}$, $dx=3\\,dy$,</p>
<p>$$\\int\\frac{dx}{x^2+4x+13}=\\frac{1}{9}\\cdot 3\\int\\frac{dy}{y^2+1}=\\frac{1}{3}\\arctan\\left(\\frac{x+2}{3}\\right).$$</p>
<p><strong>Passo 5 — Conclusione.</strong></p>
<p>$$\\int \\frac{3x+2}{x^2+4x+13}\\,dx=\\frac{3}{2}\\ln(x^2+4x+13)-\\frac{4}{3}\\arctan\\left(\\frac{x+2}{3}\\right)+k.$$</p>
<p><strong>Passo 6 — Verifica.</strong> Derivando:</p>
<p>$$\\begin{aligned}
\\frac{3}{2}\\cdot\\frac{2x+4}{x^2+4x+13}-\\frac{4}{3}\\cdot\\frac{1/3}{1+\\frac{(x+2)^2}{9}}
&= \\frac{3x+6}{x^2+4x+13}-\\frac{4}{(x+2)^2+9} \\\\
&= \\frac{3x+6-4}{x^2+4x+13}=\\frac{3x+2}{x^2+4x+13}.
\\end{aligned}$$</p>`
      },

      {
        id: "s39-ex-scritto-3",
        type: "esercizio",
        title: "Scritto 3",
        kind: "scritto",
        source: "integrazione",
        icon: "✏️",
        content: `<p>Calcolare $\\int \\frac{1}{1+\\sqrt[3]{x+1}}\\,dx$.</p>`,
        solution: `<p><strong>Passo 1 — Sostituzione razionalizzante e dominio.</strong> Si pone $t=\\sqrt[3]{x+1}$. Qui $n=3$ è dispari, quindi non vi sono vincoli di segno sul radicando e $t\\mapsto t^3-1$ è una biiezione crescente di classe $C^1$ di $\\mathbb{R}$ in $\\mathbb{R}$. L'integranda è definita per $1+\\sqrt[3]{x+1}\\neq 0$, cioè $t\\neq -1$, ossia $x\\neq -2$: si lavora su ciascun intervallo contenuto in $\\mathbb{R}\\setminus\\{-2\\}$.</p>
<p><strong>Passo 2 — Trasformazione dell'integrale.</strong> Da $t^3=x+1$ segue $x=t^3-1$ e $dx=3t^2\\,dt$, dunque</p>
<p>$$\\int \\frac{dx}{1+\\sqrt[3]{x+1}}=\\int\\frac{3t^2}{1+t}\\,dt,$$</p>
<p>integrale di una funzione razionale con $\\deg$ numeratore $\\ge \\deg$ denominatore.</p>
<p><strong>Passo 3 — Divisione euclidea.</strong> Da $t^2=(t+1)(t-1)+1$ segue $\\frac{t^2}{t+1}=t-1+\\frac{1}{t+1}$, quindi</p>
<p>$$3\\int\\left(t-1+\\frac{1}{t+1}\\right)dt=3\\left(\\frac{t^2}{2}-t+\\ln|t+1|\\right)+k.$$</p>
<p><strong>Passo 4 — Ritorno alla variabile $x$.</strong> Con $t=\\sqrt[3]{x+1}$:</p>
<p>$$\\int \\frac{1}{1+\\sqrt[3]{x+1}}\\,dx=\\frac{3}{2}(x+1)^{2/3}-3(x+1)^{1/3}+3\\ln\\left|1+\\sqrt[3]{x+1}\\right|+k.$$</p>
<p><strong>Passo 5 — Verifica per $x\\neq -1$ (cioè $t\\neq 0$).</strong> Posto $t=(x+1)^{1/3}$, la derivata vale</p>
<p>$$\\begin{aligned}
(x+1)^{-1/3}-(x+1)^{-2/3}+\\frac{(x+1)^{-2/3}}{1+(x+1)^{1/3}}
&= \\frac{1}{t}-\\frac{1}{t^2}+\\frac{1}{t^2(1+t)} \\\\
&= \\frac{t(1+t)-(1+t)+1}{t^2(1+t)} \\\\
&= \\frac{t^2}{t^2(1+t)}=\\frac{1}{1+t},
\\end{aligned}$$</p>
<p>cioè l'integranda. <strong>Attenzione:</strong> questa catena di uguaglianze ha senso solo per $t\\neq 0$, cioè $x\\neq -1$: nel punto $x=-1$ (che <em>appartiene</em> al dominio dell'integranda) i singoli addendi non sono derivabili separatamente, anche se la loro somma lo è.</p>
<p><strong>Passo 6 — Controllo diretto in $x=-1$.</strong> Posto $F(x)=\\frac{3}{2}t^2-3t+3\\ln|1+t|$ con $t=(x+1)^{1/3}$, si ha $F(-1)=0$. Usando lo sviluppo $\\ln(1+t)=t-\\frac{t^2}{2}+\\frac{t^3}{3}+o(t^3)$ per $t\\to 0$:</p>
<p>$$\\begin{aligned}
F(x)-F(-1) &= \\frac{3}{2}t^2-3t+3\\left(t-\\frac{t^2}{2}+\\frac{t^3}{3}+o(t^3)\\right) \\\\
&= \\frac{3}{2}t^2-3t+3t-\\frac{3}{2}t^2+t^3+o(t^3) \\\\
&= t^3+o(t^3).
\\end{aligned}$$</p>
<p>Poiché $x+1=t^3$, segue $F(x)-F(-1)=(x+1)+o(x+1)$, cioè $F'(-1)=1$, che coincide con il valore dell'integranda $\\frac{1}{1+t}$ per $t=0$. La primitiva è dunque corretta su tutto il dominio.</p>`
      }
    ],

    oral_cards: [
      {
        type: "definizione",
        front: "Che cos'è una funzione razionale e qual è il suo dominio?",
        back: "È il rapporto di due polinomi a coefficienti reali, $f(x) = \\frac{P(x)}{Q(x)}$ con $P, Q \\in \\mathbb{R}[x]$ e $Q \\neq 0$. Il dominio è $\\mathrm{dom}(f) = \\{x \\in \\mathbb{R} : Q(x) \\neq 0\\}$."
      },
      {
        type: "domanda",
        front: "Qual è il primo passo per integrare $\\frac{P(x)}{Q(x)}$ quando $\\deg P \\ge \\deg Q$?",
        back: "La divisione euclidea: si determinano $A$ e $R$ con $P = AQ + R$ e $\\deg R \\lt \\deg Q$, da cui $\\frac{P}{Q} = A(x) + \\frac{R(x)}{Q(x)}$. L'integrale di $A$ è immediato (è un polinomio), mentre $\\frac{R}{Q}$ ha ora numeratore di grado strettamente minore e si tratta con i fratti semplici."
      },
      {
        type: "dimostrazione",
        front: "Come si calcola $\\int \\frac{1}{x^2+x+1}\\,dx$?",
        back: "Il discriminante è $\\Delta = -3 \\lt 0$. Si completa il quadrato: $x^2+x+1 = \\left(x+\\frac12\\right)^2 + \\frac34 = \\frac34\\left[\\left(\\frac{2x+1}{\\sqrt{3}}\\right)^2 + 1\\right]$. Con $y = \\frac{2x+1}{\\sqrt{3}}$, $dx = \\frac{\\sqrt{3}}{2}dy$, si ottiene $\\frac{4}{3}\\cdot\\frac{\\sqrt{3}}{2}\\int\\frac{dy}{y^2+1} = \\frac{2\\sqrt{3}}{3}\\arctan\\left(\\frac{2x+1}{\\sqrt{3}}\\right) + c$."
      },
      {
        type: "domanda",
        front: "Perché nei fratti semplici il numeratore del fattore quadratico si scrive come $C(2x+c)+D$ invece che $Mx+N$?",
        back: "Perché $2x+c = q'(x)$ è la derivata del denominatore: il termine $\\frac{C q'(x)}{q(x)^r}$ si integra subito con $u = q(x)$, mentre il termine $\\frac{D}{q(x)^r}$ si tratta con il completamento del quadrato. Le due forme sono equivalenti: dato $Mx+N$ basta porre $C = \\frac{M}{2}$ e $D = N - \\frac{Mc}{2}$."
      },
      {
        type: "tranello",
        front: "Il termine proporzionale alla derivata del denominatore dà sempre un logaritmo?",
        back: "No. $\\int \\frac{C q'(x)}{q(x)^r}dx = C\\ln q(x) + k$ solo se $r = 1$; per $r \\gt 1$ si ottiene $C\\frac{q(x)^{1-r}}{1-r} + k$, cioè una <strong>funzione razionale</strong>. La parte logaritmica compare esclusivamente per la potenza $r = 1$."
      },
      {
        type: "tranello",
        front: "Perché è lecito valutare l'identità dei fratti semplici proprio nei poli, che sono esclusi dal dominio?",
        back: "Dopo aver moltiplicato per il denominatore comune si ottiene un'uguaglianza fra <em>polinomi</em>, valida per tutti gli $x$ diversi dai poli, cioè su infiniti punti: due polinomi che coincidono su infiniti punti hanno gli stessi coefficienti e coincidono identicamente su $\\mathbb{R}$. La relazione vale quindi per continuità anche nei poli."
      },
      {
        type: "domanda",
        front: "Come si estraggono i coefficienti relativi a un polo di molteplicità $h \\ge 2$?",
        back: "Si pone $\\varphi(x) = (x-b)^h \\frac{P(x)}{Q(x)}$, che si estende a una funzione $C^\\infty$ in un intorno di $b$. Allora $A_{h-k} = \\frac{\\varphi^{(k)}(b)}{k!}$ per $k = 0,\\dots,h-1$; in particolare $A_h = \\varphi(b)$ e $A_{h-1} = \\varphi'(b)$. Si valuta <strong>e si deriva</strong> $\\varphi$ nel polo. In alternativa si risolve il sistema lineare a denominatore comune."
      },
      {
        type: "formula",
        front: "Enuncia la formula di ricorrenza per $I_m = \\int \\frac{1}{(x^2+1)^m}dx$, $m \\ge 2$.",
        back: "$$I_m = \\frac{x}{2(m-1)(x^2+1)^{m-1}} + \\frac{2m-3}{2m-2} I_{m-1}, \\qquad I_1 = \\arctan(x) + c.$$ Si dimostra sommando e sottraendo $x^2$ al numeratore e integrando per parti con $f(x)=x$, $g'(x)=\\frac{x}{(x^2+1)^m}$."
      },
      {
        type: "domanda",
        front: "Come si fattorizza $x^4+16$ su $\\mathbb{R}$?",
        back: "Aggiungendo e sottraendo il doppio prodotto: $x^4+16 = (x^2+4)^2 - 8x^2 = (x^2+4)^2 - (2\\sqrt{2}x)^2 = (x^2-2\\sqrt{2}x+4)(x^2+2\\sqrt{2}x+4)$. Entrambi i fattori hanno $\\Delta = 8-16 = -8 \\lt 0$, dunque sono irriducibili."
      },
      {
        type: "domanda",
        front: "Perché la sostituzione $t = \\sqrt[n]{\\frac{ax+b}{cx+d}}$ è detta razionalizzante, e quale ipotesi è essenziale?",
        back: "Perché sia $x = \\frac{b - d t^n}{c t^n - a}$ sia $dx = \\frac{n(ad-bc)t^{n-1}}{(ct^n-a)^2}dt$ sono funzioni razionali di $t$, e la radice coincide con $t$: l'integrando diventa razionale in $t$. L'ipotesi essenziale è $ad - bc \\neq 0$: altrimenti il rapporto è costante, la radice è una costante e non si ha un cambio di variabile ammissibile."
      },
      {
        type: "tranello",
        front: "Perché per $\\int \\sqrt{x^2-1}\\,dx$ non basta la sostituzione $x = \\cosh t$?",
        back: "Perché il dominio $|x|\\ge 1$ è unione di <strong>due</strong> intervalli e $\\cosh t \\gt 0$ sempre: sul ramo $x \\le -1$ occorre porre $x = -\\cosh t$ con $t \\ge 0$, da cui $dx = -\\sinh t\\,dt$. La primitiva va determinata separatamente su ciascun intervallo; la forma finale unificata è $\\frac{1}{2}x\\sqrt{x^2-1} - \\frac{1}{2}\\ln\\left|x+\\sqrt{x^2-1}\\right| + c$."
      },
      {
        type: "formula",
        front: "Scrivi le formule parametriche con $t = \\tan(x/2)$ e usale per calcolare $\\int \\frac{dx}{\\sin x}$.",
        back: "Per $x \\in (-\\pi,\\pi)$: $\\sin x = \\frac{2t}{1+t^2}$, $\\cos x = \\frac{1-t^2}{1+t^2}$, $dx = \\frac{2}{1+t^2}dt$. Quindi $\\int \\frac{dx}{\\sin x} = \\int \\frac{1+t^2}{2t}\\cdot\\frac{2}{1+t^2}dt = \\int\\frac{dt}{t} = \\ln\\left|\\tan\\left(\\frac{x}{2}\\right)\\right| + c$."
      },
      {
        type: "domanda",
        front: "Quando conviene usare $y = \\tan x$ al posto di $t = \\tan(x/2)$?",
        back: "Quando l'integrando contiene solo potenze <strong>pari</strong> di seno e coseno oppure la tangente: in tal caso $t=\\tan(x/2)$ è inutilmente pesante. Si usa $y = \\tan x$ su ogni intervallo $\\left(-\\frac{\\pi}{2}+k\\pi, \\frac{\\pi}{2}+k\\pi\\right)$, con $\\cos^2 x = \\frac{1}{1+y^2}$, $\\sin^2 x = \\frac{y^2}{1+y^2}$, $dx = \\frac{dy}{1+y^2}$."
      },
      {
        type: "definizione",
        front: "Enuncia la formula di cambio di variabile per gli integrali definiti e il ruolo dell'orientamento.",
        back: "Se $f$ è continua su $[a,b]$ e $g \\in C^1$ è strettamente monotona su $J$ con $g(J)=[a,b]$, posti $\\alpha = g^{-1}(a)$ e $\\beta = g^{-1}(b)$, vale $\\int_a^b f(x)dx = \\int_\\alpha^\\beta f(g(t))g'(t)dt$. Se $g$ è decrescente si ha $\\alpha \\gt \\beta$ e $g' \\le 0$: il segno negativo di $g'$ compensa esattamente l'inversione degli estremi, quindi la formula resta valida senza modifiche."
      },
      {
        type: "tranello",
        front: "È vero che ogni funzione continua ammette primitiva esprimibile con funzioni elementari?",
        back: "No: $\\int e^{-x^2}dx$, $\\int \\frac{\\sin x}{x}dx$, $\\int \\frac{1}{\\ln x}dx$ non sono esprimibili tramite funzioni elementari. Per le <strong>funzioni razionali fratte</strong>, invece, il teorema di scomposizione in fratti semplici garantisce che la primitiva è sempre combinazione di funzioni razionali, logaritmi e arcotangenti."
      }
    ]
};

