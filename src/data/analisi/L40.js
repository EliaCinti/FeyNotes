const LESSON = {
    id: "L40", date: "Lezione 43 — 14 Dic 2026",
    title: "Formule ricorsive, integrali con radici e primi integrali impropri",
    abstract: "Potenze di funzioni trigonometriche (esponente pari e dispari), formule di riduzione, integrazione iterata per parti, integrali con radici di trinomi di secondo grado (sostituzioni iperboliche, trigonometriche e di Eulero, completamento del quadrato) e introduzione agli integrali impropri con le funzioni campione $1/x^\\alpha$.",

    sections: [
      {
        id: "s43-potenze-trig",
        type: "section",
        title: "Integrazione di potenze di funzioni trigonometriche",
        icon: "🌊",
        content: `<p>Riprendiamo il calcolo degli integrali indefiniti di potenze delle funzioni trigonometriche, distinguendo il caso in cui l'esponente sia dispari da quello in cui sia pari. La distinzione non è un dettaglio formale: <strong>per esponenti interi positivi dispari conviene isolare un fattore di primo grado e sostituire</strong>, mentre <strong>per quelli pari possiamo usare le formule di bisezione oppure costruire una formula di riduzione per parti</strong>.</p>
        <p>Il motivo è semplice: nel caso dispari avanza sempre un fattore $\\sin(x)$ oppure $\\cos(x)$ da accoppiare al differenziale $dx$, mentre nel caso pari questo fattore non c'è.</p>`
      },

      {
        id: "s43-es-cos5",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale di una potenza dispari del coseno",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare il seguente integrale indefinito:</p><p>$$\\int \\cos^5(x)\\,dx$$</p>`,
        steps: [
          `<p>Poiché l'esponente è dispari, isoliamo un fattore $\\cos(x)$ da associare al differenziale $dx$ e riscriviamo la parte rimanente in funzione del seno con l'identità fondamentale $\\cos^2(x) = 1 - \\sin^2(x)$:</p><p>$$\\cos^5(x) = \\cos^4(x)\\cos(x) = \\left( \\cos^2(x) \\right)^2 \\cos(x) = \\left( 1 - \\sin^2(x) \\right)^2 \\cos(x)$$</p><p>L'integrale diventa quindi</p><p>$$\\int \\cos^5(x)\\,dx = \\int \\left( 1 - \\sin^2(x) \\right)^2 \\cos(x)\\,dx$$</p>`,
          `<p>Effettuiamo la sostituzione immediata</p><p>$$t = \\sin(x) \\Rightarrow dt = \\cos(x)\\,dx$$</p><p>ottenendo l'integrale di un polinomio:</p><p>$$\\int (1 - t^2)^2\\,dt = \\int (1 - 2t^2 + t^4)\\,dt$$</p>`,
          `<p>Integriamo termine a termine per linearità:</p><p>$$\\int (1 - 2t^2 + t^4)\\,dt = t - \\frac{2}{3}t^3 + \\frac{1}{5}t^5 + c$$</p>`,
          `<p>Ripristinando la variabile originaria $t = \\sin(x)$:</p><p>$$\\int \\cos^5(x)\\,dx = \\sin(x) - \\frac{2}{3}\\sin^3(x) + \\frac{1}{5}\\sin^5(x) + c$$</p>`
        ]
      },

      {
        id: "s43-nota-dispari",
        type: "note_box",
        title: "Osservazione — la strategia vale per ogni potenza dispari",
        icon: "💡",
        content: `<p>La strategia adottata per $\\cos^5(x)$ funziona per <strong>qualunque potenza dispari</strong> di seno o coseno: isolando un fattore di primo grado, la potenza rimanente è pari e si può trasformare nell'altra funzione trigonometrica usando $\\sin^2(x) + \\cos^2(x) = 1$, per poi procedere per sostituzione.</p>
        <p>Nel caso di potenza pari questa sostituzione immediata non è più applicabile, perché non avanza alcun termine di primo grado da accoppiare al differenziale. Si ricorre allora all'integrazione per parti per ricavare una formula di riduzione ricorsiva (oppure alle formule di bisezione, che abbassano anch'esse il grado).</p>`
      },

      {
        id: "s43-es-cos6",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Potenza pari: calcolo completo di $\\int \\cos^6(x)\\,dx$",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p><p>$$\\int \\cos^6(x)\\,dx$$</p><p><strong>Fase 1</strong>: costruzione della relazione di riduzione. <strong>Fase 2</strong>: discesa fino all'integrale elementare.</p>`,
        steps: [
          `<p><strong>Fase 1 — passo 1.</strong> Spezziamo l'integrando nel prodotto $\\cos^5(x)\\cdot\\cos(x)$ e procediamo per parti:</p><p>$$\\int \\cos^6(x)\\,dx = \\int \\cos^5(x)\\cos(x)\\,dx$$</p><p>Scegliamo</p><p>$$\\begin{cases} f'(x) = \\cos(x) \\Rightarrow f(x) = \\sin(x) \\\\ g(x) = \\cos^5(x) \\Rightarrow g'(x) = -5\\sin(x)\\cos^4(x) \\end{cases}$$</p>`,
          `<p><strong>Passo 2.</strong> Applicando $\\int f'g = fg - \\int fg'$:</p><p>$$\\int \\cos^6(x)\\,dx = \\sin(x)\\cos^5(x) - \\int \\sin(x)\\left( -5\\sin(x)\\cos^4(x) \\right)dx = \\sin(x)\\cos^5(x) + 5\\int \\sin^2(x)\\cos^4(x)\\,dx$$</p>`,
          `<p><strong>Passo 3.</strong> Sostituiamo $\\sin^2(x) = 1 - \\cos^2(x)$ nell'integrale a secondo membro:</p><p>$$\\int \\cos^6(x)\\,dx = \\sin(x)\\cos^5(x) + 5\\int \\cos^4(x)\\,dx - 5\\int \\cos^6(x)\\,dx$$</p>`,
          `<p><strong>Passo 4.</strong> L'integrale incognito compare a entrambi i membri. Portando $-5\\int\\cos^6(x)\\,dx$ al primo membro:</p><p>$$6\\int \\cos^6(x)\\,dx = \\sin(x)\\cos^5(x) + 5\\int \\cos^4(x)\\,dx$$</p>`,
          `<p><strong>Passo 5.</strong> Dividendo per $6$ si ottiene la relazione di riduzione:</p><p>$$\\int \\cos^6(x)\\,dx = \\frac{1}{6}\\sin(x)\\cos^5(x) + \\frac{5}{6}\\int \\cos^4(x)\\,dx$$</p>`,
          `<p><strong>Fase 2 — passo 6.</strong> La relazione non è ancora una risposta: va applicata di nuovo, abbassando ogni volta l'esponente di due unità. Con $n = 4$, cioè scrivendo $\\cos^4(x) = \\cos^3(x)\\cos(x)$:</p><p>$$\\int \\cos^4(x)\\,dx = \\frac{1}{4}\\sin(x)\\cos^3(x) + \\frac{3}{4}\\int \\cos^2(x)\\,dx$$</p>`,
          `<p><strong>Passo 7.</strong> Con $n = 2$, cioè $\\cos^2(x) = \\cos(x)\\cos(x)$:</p><p>$$\\int \\cos^2(x)\\,dx = \\frac{1}{2}\\sin(x)\\cos(x) + \\frac{1}{2}\\int 1\\,dx = \\frac{1}{2}\\sin(x)\\cos(x) + \\frac{x}{2}$$</p>`,
          `<p><strong>Passo 8.</strong> Risaliamo la catena. Sostituendo nel passo con $n = 4$:</p><p>$$\\int \\cos^4(x)\\,dx = \\frac{1}{4}\\sin(x)\\cos^3(x) + \\frac{3}{8}\\sin(x)\\cos(x) + \\frac{3}{8}x$$</p>`,
          `<p><strong>Passo 9.</strong> Infine, sostituendo nel passo con $n = 6$:</p><p>$$\\int \\cos^6(x)\\,dx = \\frac{1}{6}\\sin(x)\\cos^5(x) + \\frac{5}{6}\\left( \\frac{1}{4}\\sin(x)\\cos^3(x) + \\frac{3}{8}\\sin(x)\\cos(x) + \\frac{3}{8}x \\right) + c$$</p><p>$$= \\frac{1}{6}\\sin(x)\\cos^5(x) + \\frac{5}{24}\\sin(x)\\cos^3(x) + \\frac{5}{16}\\sin(x)\\cos(x) + \\frac{5}{16}x + c$$</p><p>Questa è la primitiva cercata, completa della costante additiva $c$.</p>`
        ]
      },

      {
        id: "s43-formula-riduzione",
        type: "note_box",
        title: "Osservazione — la formula di riduzione generale",
        icon: "🔁",
        content: `<p>Il meccanismo appena visto si generalizza: sui libri di testo si trovano le formule di riduzione per $\\int \\cos^n(x)\\,dx$ e $\\int \\sin^n(x)\\,dx$, che consentono di abbassare l'esponente di due unità a ogni iterazione.</p>
        <p>La ricorsione termina su $\\int \\cos(x)\\,dx = \\sin(x)$ se $n$ è dispari, oppure su $\\int 1\\,dx = x$ se $n$ è pari: <strong>nel secondo caso nella primitiva compare sempre un termine lineare in $x$</strong>, come si vede dal calcolo precedente.</p>`,
        formulas: [
          { label: "Riduzione per il coseno", latex: "\\int \\cos^n(x)\\,dx = \\frac{1}{n}\\sin(x)\\cos^{n-1}(x) + \\frac{n-1}{n}\\int \\cos^{n-2}(x)\\,dx" },
          { label: "Riduzione per il seno", latex: "\\int \\sin^n(x)\\,dx = -\\frac{1}{n}\\cos(x)\\sin^{n-1}(x) + \\frac{n-1}{n}\\int \\sin^{n-2}(x)\\,dx" }
        ]
      },

      {
        id: "s43-per-parti-iterata",
        type: "section",
        title: "Integrazione iterata per parti",
        icon: "♾️",
        content: `<p>L'idea di iterare il procedimento per parti fino a ricondursi a integrali elementari è molto comune anche per i <strong>prodotti tra polinomi ed esponenziali</strong>: a ogni passaggio si integra l'esponenziale e si deriva il polinomio, abbassandone il grado di una unità.</p>`
      },

      {
        id: "s43-es-x3ex",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale iterato per parti",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p><p>$$\\int x^3 e^x\\,dx$$</p><p>e successivamente determinare il valore dell'integrale definito esteso a $[0,1]$:</p><p>$$\\int_0^1 x^3 e^x\\,dx$$</p>`,
        steps: [
          `<p><strong>Primo passaggio per parti</strong>: integriamo l'esponenziale e deriviamo il polinomio.</p><p>$$\\begin{cases} f'(x) = e^x \\Rightarrow f(x) = e^x \\\\ g(x) = x^3 \\Rightarrow g'(x) = 3x^2 \\end{cases}$$</p><p>$$\\int x^3 e^x\\,dx = x^3 e^x - 3\\int x^2 e^x\\,dx$$</p>`,
          `<p><strong>Secondo passaggio per parti</strong> applicato a $\\int x^2 e^x\\,dx$, con $f'(x)=e^x$ e $g(x)=x^2$:</p><p>$$\\int x^2 e^x\\,dx = x^2 e^x - 2\\int x e^x\\,dx$$</p><p>Sostituendo nell'espressione precedente:</p><p>$$\\int x^3 e^x\\,dx = x^3 e^x - 3x^2 e^x + 6\\int x e^x\\,dx$$</p>`,
          `<p><strong>Terzo passaggio per parti</strong>, con $f'(x)=e^x$ e $g(x)=x$:</p><p>$$\\int x e^x\\,dx = x e^x - \\int 1\\cdot e^x\\,dx = x e^x - e^x$$</p>`,
          `<p>Raccogliendo tutti i termini, la primitiva generale è</p><p>$$\\int x^3 e^x\\,dx = x^3 e^x - 3x^2 e^x + 6(x e^x - e^x) + c = e^x\\left( x^3 - 3x^2 + 6x - 6 \\right) + c$$</p>`,
          `<p><strong>Integrale definito</strong>: per il teorema fondamentale del calcolo integrale calcoliamo la variazione della primitiva $F(x) = e^x(x^3 - 3x^2 + 6x - 6)$ fra $0$ e $1$:</p><p>$$F(1) = e(1 - 3 + 6 - 6) = -2e, \\qquad F(0) = 1\\cdot(-6) = -6$$</p><p>$$\\int_0^1 x^3 e^x\\,dx = F(1) - F(0) = -2e + 6 = 6 - 2e$$</p>`
        ]
      },

      {
        id: "s43-nota-numero-passaggi",
        type: "note_box",
        title: "Osservazione — quante integrazioni per parti servono?",
        icon: "🔢",
        content: `<p>Il numero di integrazioni per parti necessarie <strong>coincide con il grado del polinomio</strong>: ogni passaggio abbassa il grado di una unità, finché non resta soltanto $\\int e^x\\,dx$. Per $\\int x^n e^x\\,dx$ servono quindi esattamente $n$ passaggi, e la primitiva ha sempre la forma $e^x P_n(x)$ con $P_n$ polinomio di grado $n$.</p>`
      },

      {
        id: "s43-nota-calendario",
        type: "note_box",
        title: "Nota del Prof. — organizzazione delle lezioni",
        icon: "📅",
        content: `<p>Il docente ricorda che, secondo il calendario accademico ufficiale, le lezioni proseguirebbero fino al 23 dicembre. Tuttavia, vista la chiusura anticipata di altri corsi, propone di anticipare le ultime ore per concludere l'attività didattica prima delle vacanze natalizie, entro il 21 dicembre.</p>`
      },

      {
        id: "s43-radici-trinomi",
        type: "section",
        title: "Integrali con radici di polinomi di secondo grado",
        icon: "√",
        content: `<p>Affrontiamo ora gli integrali che contengono radici quadrate di polinomi di secondo grado, della forma $\\sqrt{ax^2 + bx + c}$. La domanda guida è sempre la stessa: <strong>come si elimina la radice?</strong></p>`,
        subsections: [
          {
            subtitle: "Criterio della sostituzione immediata",
            content: `<p>Prima di ricorrere a tecniche elaborate, conviene controllare se la funzione integranda presenta <strong>a fattore la derivata dell'argomento della radice</strong> (o un suo multiplo). In tal caso l'integrale è immediato e si risolve con la sostituzione $t = (\\text{argomento della radice})$, senza bisogno di alcuna identità trigonometrica o iperbolica.</p>`
          },
          {
            subtitle: "Esempio — quando la derivata compare a fattore",
            content: `<p>Calcoliamo</p><p>$$\\int \\frac{x}{\\sqrt{x^2 - 1}}\\,dx$$</p>
            <p>L'argomento della radice è $x^2 - 1$, la cui derivata è $2x$: a numeratore compare proprio $x$, cioè metà della derivata. Siamo dunque nel caso del criterio precedente.</p>
            <p>Ponendo $t = x^2 - 1$ si ha $dt = 2x\\,dx$, cioè $x\\,dx = \\frac{dt}{2}$, e l'integrale diventa</p>
            <p>$$\\int \\frac{1}{\\sqrt{t}}\\frac{dt}{2} = \\frac{1}{2}\\int t^{-1/2}\\,dt = \\frac{1}{2}\\cdot\\frac{t^{1/2}}{1/2} + c = \\sqrt{t} + c = \\sqrt{x^2 - 1} + c$$</p>`
          },
          {
            subtitle: "Le tre forme notevoli e la scelta del ramo",
            content: `<p>Quando però la derivata non è presente a fattore, dobbiamo eliminare la radice sfruttando le identità trigonometriche o iperboliche. In ciascun caso la sostituzione va accompagnata dalla <strong>scelta di un intervallo per la nuova variabile</strong>, in modo da poter togliere i valori assoluti che nascono dall'identità $\\sqrt{u^2} = |u|$.</p>
            <p><strong>1) Espressioni del tipo $\\sqrt{1 - x^2}$</strong> (con $|x| \\le 1$): si usa $\\cos^2(t) + \\sin^2(t) = 1$. Vi sono due alternative, che conducono a calcoli diversi ma alla <em>stessa</em> primitiva, a meno di una costante additiva:</p>
            <p>ponendo $x = \\sin(t)$ si ha $1 - x^2 = \\cos^2(t)$, quindi</p>
            <p>$$\\sqrt{1 - x^2} = |\\cos(t)| = \\cos(t) \\qquad \\text{se } t \\in \\left[ -\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2} \\right]$$</p>
            <p>intervallo sul quale $\\cos(t) \\ge 0$ e su cui il seno è invertibile; ponendo invece $x = \\cos(t)$ si ha $1 - x^2 = \\sin^2(t)$, quindi</p>
            <p>$$\\sqrt{1 - x^2} = |\\sin(t)| = \\sin(t) \\qquad \\text{se } t \\in [0, \\pi]$$</p>
            <p>intervallo sul quale $\\sin(t) \\ge 0$ e su cui il coseno è invertibile.</p>
            <p><strong>2) Espressioni del tipo $\\sqrt{x^2 - 1}$</strong> (con $|x| \\ge 1$): si usa l'identità iperbolica $\\cosh^2(t) - \\sinh^2(t) = 1$, ovvero $\\cosh^2(t) - 1 = \\sinh^2(t)$. Ponendo $x = \\cosh(t)$:</p>
            <p>$$\\sqrt{x^2 - 1} = |\\sinh(t)| = \\sinh(t) \\qquad \\text{se } t \\ge 0$$</p>
            <p>La restrizione $t \\ge 0$ corrisponde al ramo $x \\ge 1$, sul quale il coseno iperbolico è invertibile.</p>
            <p><strong>3) Espressioni del tipo $\\sqrt{1 + x^2}$</strong> (per ogni $x \\in \\mathbb{R}$): si usa $1 + \\sinh^2(t) = \\cosh^2(t)$. Ponendo $x = \\sinh(t)$:</p>
            <p>$$\\sqrt{1 + x^2} = |\\cosh(t)| = \\cosh(t)$$</p>
            <p>senza ulteriori restrizioni, poiché $\\cosh(t) \\ge 1 \\gt 0$ per ogni $t$ e il seno iperbolico è invertibile su tutto $\\mathbb{R}$.</p>`
          },
          {
            subtitle: "Definizione — settore coseno iperbolico",
            content: `<p>La funzione $\\cosh : [0, +\\infty) \\to [1, +\\infty)$ è strettamente crescente e dunque invertibile. La sua inversa si denota con $\\operatorname{settcosh} : [1, +\\infty) \\to [0, +\\infty)$ ed è caratterizzata da</p>
            <p>$$\\operatorname{settcosh}(x) = t \\iff \\cosh(t) = x \\ \\text{ e } \\ t \\ge 0$$</p>
            <p>Esplicitamente, risolvendo $\\frac{e^t + e^{-t}}{2} = x$ rispetto a $e^t$ si ottiene</p>
            <p>$$\\operatorname{settcosh}(x) = \\log\\!\\left( x + \\sqrt{x^2 - 1} \\right), \\qquad x \\ge 1$$</p>`
          }
        ],
        formulas: [
          { label: "Identità iperbolica fondamentale", latex: "\\cosh^2(t) - \\sinh^2(t) = 1" },
          { label: "Settore coseno iperbolico", latex: "\\operatorname{settcosh}(x) = \\log\\!\\left( x + \\sqrt{x^2 - 1} \\right), \\quad x \\ge 1" }
        ]
      },

      {
        id: "s43-es-iperbolica",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale con radice: primo metodo (sostituzione iperbolica)",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p><p>$$\\int \\frac{\\sqrt{x^2 - 1}}{x + 1}\\,dx$$</p><p>sul ramo $x \\ge 1$. Si noti che qui la derivata $2x$ dell'argomento della radice <strong>non</strong> compare a fattore, quindi il criterio della sostituzione immediata non è applicabile.</p>`,
        steps: [
          `<p><strong>Sostituzione iperbolica.</strong> Poiché compare il termine $x^2 - 1$, poniamo</p><p>$$x = \\cosh(t), \\qquad t \\ge 0 \\Rightarrow dx = \\sinh(t)\\,dt$$</p><p>Con la restrizione $t \\ge 0$ si ha $\\sinh(t) \\ge 0$ e dunque</p><p>$$\\sqrt{x^2 - 1} = \\sqrt{\\cosh^2(t) - 1} = \\sqrt{\\sinh^2(t)} = |\\sinh(t)| = \\sinh(t)$$</p><p>Sostituendo:</p><p>$$\\int \\frac{\\sqrt{x^2 - 1}}{x + 1}\\,dx = \\int \\frac{\\sinh(t)}{\\cosh(t) + 1}\\sinh(t)\\,dt = \\int \\frac{\\sinh^2(t)}{\\cosh(t) + 1}\\,dt$$</p>`,
          `<p><strong>Passaggio agli esponenziali.</strong> Le funzioni iperboliche sono combinazioni di esponenziali: $\\sinh(t) = \\frac{e^t - e^{-t}}{2}$, $\\cosh(t) = \\frac{e^t + e^{-t}}{2}$. Quindi</p><p>$$\\sinh^2(t) = \\frac{e^{2t} + e^{-2t} - 2}{4}, \\qquad \\cosh(t) + 1 = \\frac{e^t + e^{-t} + 2}{2}$$</p><p>e l'integrale diventa</p><p>$$\\frac{1}{2}\\int \\frac{e^{2t} + e^{-2t} - 2}{e^t + e^{-t} + 2}\\,dt$$</p>`,
          `<p><strong>Cambio di variabile esponenziale.</strong> Si effettua il classico cambio</p><p>$$s = e^t \\Rightarrow ds = e^t\\,dt \\Rightarrow dt = \\frac{ds}{s}$$</p><p>Poiché $t \\ge 0$, la nuova variabile varia in $s \\ge 1$; in particolare $s \\gt 0$ e <strong>tutti i valori assoluti nei logaritmi potranno essere omessi</strong>. Inoltre</p><p>$$e^{2t} + e^{-2t} - 2 = \\frac{s^4 - 2s^2 + 1}{s^2}, \\qquad e^t + e^{-t} + 2 = \\frac{(s+1)^2}{s}$$</p><p>da cui</p><p>$$\\frac{1}{2}\\int \\frac{s^4 - 2s^2 + 1}{s^2}\\cdot\\frac{s}{(s+1)^2}\\cdot\\frac{1}{s}\\,ds = \\frac{1}{2}\\int \\frac{s^4 - 2s^2 + 1}{s^2 (s+1)^2}\\,ds$$</p>`,
          `<p><strong>Semplificazione preliminare.</strong> Ci siamo ricondotti a una funzione razionale fratta con numeratore e denominatore entrambi di grado $4$. Prima di impostare divisione polinomiale e fratti semplici conviene <em>fattorizzare il numeratore</em>: è un quadrato perfetto in $s^2$,</p><p>$$s^4 - 2s^2 + 1 = (s^2 - 1)^2 = (s-1)^2(s+1)^2$$</p><p>Il fattore $(s+1)^2$ si cancella con quello a denominatore:</p><p>$$\\frac{1}{2}\\int \\frac{(s-1)^2}{s^2}\\,ds = \\frac{1}{2}\\int \\left( 1 - \\frac{2}{s} + \\frac{1}{s^2} \\right)ds$$</p><p>Non serve dunque alcuna decomposizione in fratti semplici: la cancellazione ha già fatto tutto il lavoro.</p>`,
          `<p><strong>Integrazione</strong> (ricordando che $s \\ge 1 \\gt 0$):</p><p>$$\\frac{1}{2}\\int \\left( 1 - \\frac{2}{s} + \\frac{1}{s^2} \\right)ds = \\frac{1}{2}\\left( s - 2\\log(s) - \\frac{1}{s} \\right) + c$$</p>`,
          `<p><strong>Ritorno alla variabile $t$.</strong> Con $s = e^t$ e $\\log(s) = t$:</p><p>$$\\frac{1}{2}\\left( e^t - 2t - e^{-t} \\right) + c = \\frac{e^t - e^{-t}}{2} - t + c = \\sinh(t) - t + c$$</p>`,
          `<p><strong>Ritorno alla variabile $x$.</strong> Infine $t = \\operatorname{settcosh}(x) = \\log\\!\\left( x + \\sqrt{x^2-1} \\right)$ e $\\sinh(t) = \\sqrt{x^2 - 1}$, da cui la primitiva cercata:</p><p>$$\\int \\frac{\\sqrt{x^2 - 1}}{x + 1}\\,dx = \\sqrt{x^2 - 1} - \\log\\!\\left( x + \\sqrt{x^2 - 1} \\right) + c$$</p>`
        ]
      },

      {
        id: "s43-verifica-derivando",
        type: "note_box",
        title: "Verifica del risultato — controllare sempre derivando",
        icon: "✅",
        content: `<p>È sempre opportuno controllare derivando. Posto $F(x) = \\sqrt{x^2-1} - \\log\\!\\left(x + \\sqrt{x^2-1}\\right)$, lavoriamo sull'<strong>intervallo aperto di derivabilità</strong> $x \\gt 1$ (in $x = 1$ la primitiva è solo continua, perché la radice ha tangente verticale):</p>
        <p>$$\\frac{d}{dx}\\sqrt{x^2-1} = \\frac{x}{\\sqrt{x^2-1}}, \\qquad \\frac{d}{dx}\\log\\!\\left(x + \\sqrt{x^2-1}\\right) = \\frac{1 + \\frac{x}{\\sqrt{x^2-1}}}{x + \\sqrt{x^2-1}} = \\frac{1}{\\sqrt{x^2-1}}$$</p>
        <p>Dunque, per $x \\gt 1$,</p>
        <p>$$F'(x) = \\frac{x - 1}{\\sqrt{x^2-1}} = \\frac{x-1}{\\sqrt{(x-1)(x+1)}} = \\frac{\\sqrt{x-1}}{\\sqrt{x+1}} = \\frac{\\sqrt{x^2-1}}{x+1}$$</p>
        <p>che è esattamente la funzione integranda. Nell'estremo $x = 1$ l'integranda vale $0$ e la primitiva si estende per continuità.</p>`
      },

      {
        id: "s43-es-eulero1",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Lo stesso integrale con la sostituzione $\\sqrt{x^2-1} = t - x$",
        icon: "✎",
        source: "docente",
        content: `<p>Il docente osserva che esiste una via alternativa, standard per questa classe di integrali con radici: porre</p><p>$$\\sqrt{x^2 - 1} = t - x$$</p><p>in modo da eliminare la radice quadrata ricavando direttamente $x$ in funzione di $t$. Il vantaggio è che si passa subito a una funzione razionale, senza transitare per le funzioni iperboliche.</p>`,
        steps: [
          `<p><strong>Vincoli della sostituzione.</strong> Lavoriamo ancora sul ramo $x \\ge 1$. Poiché il primo membro è $\\ge 0$, deve essere $t \\ge x \\ge 1$; in particolare $t \\gt 0$. Inoltre la relazione equivale a $t = x + \\sqrt{x^2-1}$, funzione strettamente crescente di $x$: la sostituzione è dunque invertibile.</p>`,
          `<p><strong>Ricavare $x$.</strong> Elevando al quadrato entrambi i membri:</p><p>$$x^2 - 1 = t^2 - 2tx + x^2 \\Rightarrow -1 = t^2 - 2tx \\Rightarrow 2tx = t^2 + 1$$</p><p>e quindi, essendo $t \\gt 0$,</p><p>$$x = \\frac{t^2 + 1}{2t}$$</p><p>Il termine di secondo grado si è semplificato: è esattamente questo il motivo per cui la sostituzione funziona.</p>`,
          `<p><strong>Trasformare il differenziale.</strong> Derivando rispetto a $t$:</p><p>$$dx = \\frac{(2t)(2t) - (t^2+1)\\cdot 2}{(2t)^2}\\,dt = \\frac{t^2 - 1}{2t^2}\\,dt$$</p>`,
          `<p><strong>Trasformare radice e denominatore.</strong></p><p>$$\\sqrt{x^2 - 1} = t - x = t - \\frac{t^2+1}{2t} = \\frac{t^2 - 1}{2t}, \\qquad x + 1 = \\frac{t^2 + 2t + 1}{2t} = \\frac{(t+1)^2}{2t}$$</p>`,
          `<p><strong>Integrale trasformato.</strong> Mettendo insieme i tre pezzi:</p><p>$$\\int \\frac{\\sqrt{x^2-1}}{x+1}\\,dx = \\int \\frac{t^2 - 1}{(t+1)^2}\\cdot\\frac{t^2 - 1}{2t^2}\\,dt = \\frac{1}{2}\\int \\frac{(t-1)^2(t+1)^2}{t^2(t+1)^2}\\,dt = \\frac{1}{2}\\int \\frac{(t-1)^2}{t^2}\\,dt$$</p><p>Ritroviamo esattamente lo stesso integrale razionale del primo metodo: non è un caso, perché $t = x + \\sqrt{x^2-1} = e^{\\operatorname{settcosh}(x)} = s$.</p>`,
          `<p><strong>Integrazione e ritorno alla variabile $x$.</strong> Come prima:</p><p>$$\\frac{1}{2}\\int \\left( 1 - \\frac{2}{t} + \\frac{1}{t^2} \\right)dt = \\frac{1}{2}\\left( t - 2\\log(t) - \\frac{1}{t} \\right) + c$$</p><p>Osservando che</p><p>$$\\frac{1}{t} = \\frac{1}{x + \\sqrt{x^2-1}} = x - \\sqrt{x^2 - 1} \\qquad \\Longrightarrow \\qquad t - \\frac{1}{t} = 2\\sqrt{x^2 - 1}$$</p><p>si conclude</p><p>$$\\int \\frac{\\sqrt{x^2 - 1}}{x + 1}\\,dx = \\sqrt{x^2 - 1} - \\log\\!\\left( x + \\sqrt{x^2 - 1} \\right) + c$$</p><p>in perfetto accordo con il risultato del primo metodo.</p>`
        ]
      },

      {
        id: "s43-nota-eulero",
        type: "note_box",
        title: "Osservazione — le sostituzioni di Eulero",
        icon: "🧭",
        content: `<p>La sostituzione $\\sqrt{x^2 - 1} = t - x$ è un caso particolare delle cosiddette <em>sostituzioni di Eulero</em>, che razionalizzano gli integrali contenenti $\\sqrt{ax^2+bx+c}$.</p>
        <p>L'idea generale è la stessa vista qui, <strong>purché il coefficiente di $x^2$ sia positivo</strong>: ponendo $\\sqrt{ax^2+bx+c} = t - \\sqrt{a}\\,x$ ed elevando al quadrato, i termini in $x^2$ si cancellano e $x$ si esprime come funzione razionale di $t$. Se invece $a \\lt 0$ serve un'altra sostituzione di Eulero, ad esempio $\\sqrt{ax^2+bx+c} = (x-x_0)t$ con $x_0$ radice del trinomio.</p>
        <p>In ogni caso l'integrale di partenza si riduce all'integrale di una funzione razionale fratta, che si sa sempre risolvere con la decomposizione in fratti semplici. La trattazione sistematica di queste sostituzioni e ulteriori esempi saranno ripresi nelle lezioni successive.</p>`
      },

      {
        id: "s43-eulero-approfondimento",
        type: "section",
        title: "Approfondimento sulla sostituzione di Eulero",
        icon: "🔍",
        content: `<p>Riprendiamo e chiariamo nel dettaglio i passaggi algebrici relativi alla sostituzione razionalizzante, questa volta <strong>su tutto il dominio dell'integranda</strong> e non solo sul ramo $x \\ge 1$. Il calcolo è interamente svolto nell'esercizio che segue.</p>`
      },

      {
        id: "s43-es-eulero-completo",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Sostituzione di Eulero: svolgimento completo",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare</p><p>$$\\int \\frac{\\sqrt{x^2 - 1}}{x + 1}\\,dx$$</p>`,
        steps: [
          `<p><strong>Dominio dell'integranda.</strong> Prima di sostituire è indispensabile stabilire dove la funzione è definita: serve $x^2 - 1 \\ge 0$ e $x + 1 \\neq 0$, quindi</p><p>$$x \\lt -1 \\qquad \\text{oppure} \\qquad x \\ge 1$$</p><p>Lavoreremo separatamente sui due rami, perché <strong>le primitive si determinano su intervalli</strong>.</p>`,
          `<p><strong>La sostituzione e il suo intervallo di variazione.</strong> Poniamo</p><p>$$t - x = \\sqrt{x^2 - 1} \\qquad \\Longleftrightarrow \\qquad t = x + \\sqrt{x^2 - 1}$$</p><p>Sul ramo $x \\ge 1$ la funzione $x \\mapsto x + \\sqrt{x^2-1}$ è crescente, vale $1$ in $x = 1$ e tende a $+\\infty$: dunque $t \\ge 1$. Sul ramo $x \\lt -1$ si ha $\\sqrt{x^2-1} \\lt |x| = -x$, quindi $t \\lt 0$; inoltre $t \\to -1$ per $x \\to -1^-$ e $t \\to 0^-$ per $x \\to -\\infty$: dunque $-1 \\lt t \\lt 0$.</p><p>In entrambi i casi $t \\neq 0$ e $t + 1 \\gt 0$: sono proprio queste condizioni a rendere lecite le divisioni per $t$ e per $t+1$ che compariranno fra poco.</p>`,
          `<p><strong>Inversione della sostituzione.</strong> Elevando al quadrato:</p><p>$$(t - x)^2 = x^2 - 1 \\Rightarrow t^2 - 2tx + x^2 = x^2 - 1$$</p><p>I termini quadratici $x^2$ si cancellano a vicenda: questo è l'aspetto cruciale del metodo, poiché rende l'equazione <strong>lineare</strong> in $x$. Quindi</p><p>$$t^2 - 2tx = -1 \\Rightarrow 2tx = t^2 + 1 \\Rightarrow x = \\frac{t^2 + 1}{2t} = \\frac{t}{2} + \\frac{1}{2t}$$</p>`,
          `<p><strong>Differenziale e riscrittura dei fattori.</strong></p><p>$$dx = \\left( \\frac{1}{2} - \\frac{1}{2t^2} \\right)dt = \\frac{t^2 - 1}{2t^2}\\,dt$$</p><p>$$\\sqrt{x^2 - 1} = t - x = \\frac{t^2 - 1}{2t}, \\qquad x + 1 = \\frac{t^2 + 2t + 1}{2t} = \\frac{(t + 1)^2}{2t}$$</p>`,
          `<p><strong>Integrale razionale in $t$.</strong></p><p>$$\\int \\frac{\\sqrt{x^2 - 1}}{x + 1}\\,dx = \\int \\frac{\\frac{t^2 - 1}{2t}}{\\frac{(t + 1)^2}{2t}}\\cdot\\frac{t^2 - 1}{2t^2}\\,dt = \\int \\frac{t - 1}{t + 1}\\cdot\\frac{t^2 - 1}{2t^2}\\,dt$$</p><p>L'integrale con il radicale è stato interamente ricondotto all'integrale di una funzione razionale fratta in $t$.</p>`,
          `<p><strong>Semplificazione e primitiva.</strong> Non serve nemmeno la decomposizione in fratti semplici: basta semplificare, ricordando che $t^2 - 1 = (t-1)(t+1)$ e che $t + 1 \\gt 0$,</p><p>$$\\frac{t - 1}{t + 1}\\cdot\\frac{t^2 - 1}{2t^2} = \\frac{(t-1)^2}{2t^2} = \\frac{1}{2} - \\frac{1}{t} + \\frac{1}{2t^2}$$</p><p>Ora ogni addendo è immediato:</p><p>$$\\int \\left( \\frac{1}{2} - \\frac{1}{t} + \\frac{1}{2t^2} \\right)dt = \\frac{t}{2} - \\log|t| - \\frac{1}{2t} + c$$</p>`,
          `<p><strong>Ritorno alla variabile $x$.</strong> Poiché $\\left(x + \\sqrt{x^2-1}\\right)\\left(x - \\sqrt{x^2-1}\\right) = x^2 - (x^2-1) = 1$, vale l'identità utilissima</p><p>$$\\frac{1}{t} = x - \\sqrt{x^2 - 1}$$</p><p>da cui</p><p>$$\\frac{t}{2} - \\frac{1}{2t} = \\frac{\\left(x + \\sqrt{x^2-1}\\right) - \\left(x - \\sqrt{x^2-1}\\right)}{2} = \\sqrt{x^2 - 1}$$</p><p>In conclusione, su ciascuno dei due rami del dominio,</p><p>$$\\int \\frac{\\sqrt{x^2 - 1}}{x + 1}\\,dx = \\sqrt{x^2 - 1} - \\log\\!\\left| x + \\sqrt{x^2 - 1} \\right| + c$$</p>`,
          `<p><strong>Verifica.</strong> Conviene sempre controllare derivando, sugli intervalli aperti $(-\\infty,-1)$ e $(1,+\\infty)$:</p><p>$$\\frac{d}{dx}\\sqrt{x^2-1} = \\frac{x}{\\sqrt{x^2-1}}, \\qquad \\frac{d}{dx}\\log\\!\\left| x + \\sqrt{x^2-1} \\right| = \\frac{1 + \\frac{x}{\\sqrt{x^2-1}}}{x + \\sqrt{x^2-1}} = \\frac{1}{\\sqrt{x^2-1}}$$</p><p>quindi la derivata della primitiva vale $\\dfrac{x-1}{\\sqrt{x^2-1}}$, che coincide con l'integranda: infatti</p><p>$$\\frac{\\sqrt{x^2-1}}{x+1} = \\frac{x^2 - 1}{(x+1)\\sqrt{x^2-1}} = \\frac{x-1}{\\sqrt{x^2-1}}$$</p>`
        ]
      },

      {
        id: "s43-perche-eulero",
        type: "oral_box",
        title: "Nota del Prof. — Perché funziona questa sostituzione?",
        icon: "🎙️",
        quote: { text: "Perché poniamo proprio $t - x = \\sqrt{x^2 - 1}$?", src: "Domanda di uno studente, riportata dal docente" },
        content: `<p>La motivazione è duplice.</p>
        <p><strong>1) Legame con le funzioni iperboliche inverse.</strong> La funzione inversa del coseno iperbolico è data proprio da</p>
        <p>$$\\operatorname{settcosh}(x) = \\log\\!\\left( x + \\sqrt{x^2 - 1} \\right), \\qquad x \\ge 1$$</p>
        <p>Ponendo $t = x + \\sqrt{x^2 - 1}$, <em>sul solo ramo $x \\ge 1$</em> stiamo essenzialmente ponendo $t = e^{\\operatorname{settcosh}(x)}$, cioè la parametrizzazione esponenziale naturale associata alle funzioni iperboliche. <strong>Attenzione</strong>: l'integranda è definita anche per $x \\lt -1$, dove $\\operatorname{settcosh}(x)$ non ha senso come numero reale (infatti lì $t \\lt 0$ e $\\log t$ non esiste); la sostituzione di Eulero, invece, continua a funzionare benissimo anche su quel ramo, perché è una pura manipolazione algebrica.</p>
        <p><strong>2) Meccanismo algebrico.</strong> La scelta del binomio $t - x$ garantisce che, elevando al quadrato, il termine $x^2$ generato dallo sviluppo si elida con il termine $x^2$ presente sotto radice, lasciando una relazione di primo grado in $x$, che permette di esplicitare $x$ come rapporto di polinomi in $t$.</p>
        <p>In sede d'esame potete scegliere liberamente se usare le sostituzioni con le funzioni iperboliche oppure questa sostituzione di Eulero: entrambe portano allo stesso risultato e i passaggi algebrici sono del tutto meccanici. <strong>L'unica accortezza, in entrambi i casi, è dichiarare il ramo del dominio su cui si sta lavorando.</strong></p>`
      },

      {
        id: "s43-quattro-tecniche",
        type: "alert_box",
        title: "Nota del Prof. — Le quattro tecniche fondamentali di integrazione",
        icon: "⚠️",
        content: `<p>Per il calcolo degli integrali indefiniti dovete padroneggiare queste quattro tecniche essenziali:</p>
        <p><strong>1.</strong> Decomposizione e integrali immediati;<br>
        <strong>2.</strong> Integrazione per parti;<br>
        <strong>3.</strong> Integrazione per sostituzione standard;<br>
        <strong>4.</strong> Sostituzioni notevoli e razionalizzanti (fratti semplici, integrali con radici di trinomi di secondo grado, funzioni trigonometriche o iperboliche).</p>`
      },

      {
        id: "s43-completamento-quadrato",
        type: "section",
        title: "Integrali con radici di trinomi e completamento del quadrato",
        icon: "⬛",
        content: `<p>Quando ci troviamo di fronte a un integrale contenente $\\sqrt{ax^2 + bx + c}$, non sempre l'espressione si presenta direttamente nella forma comoda $x^2 - 1$, $x^2 + 1$ oppure $1 - x^2$. Lo schema operativo da tenere a mente è il seguente.</p>`,
        subsections: [
          {
            subtitle: "Schema operativo — completamento del quadrato e tre forme notevoli",
            content: `<p>L'idea generale consiste nel <strong>completare il quadrato</strong>, cioè scrivere</p>
            <p>$$a x^2 + bx + c = a\\left( x + \\frac{b}{2a} \\right)^2 + \\left( c - \\frac{b^2}{4a} \\right)$$</p>
            <p>e poi porre $s = x + \\frac{b}{2a}$ (con $ds = dx$) e raccogliere $\\sqrt{|a|}$ fuori dalla radice (passaggio superfluo solo se $|a| = 1$), per ricondursi, a meno del fattore costante $\\sqrt{|a|}$ e a seconda dei segni di $a$ e del discriminante $\\Delta = b^2 - 4ac$, a una delle tre forme notevoli (qui $k \\gt 0$):</p>
            <p>$\\sqrt{s^2 - k^2} \\longrightarrow$ sostituzione con $\\cosh$ oppure sostituzione di Eulero;<br>
            $\\sqrt{s^2 + k^2} \\longrightarrow$ sostituzione con $\\sinh$ oppure sostituzione di Eulero;<br>
            $\\sqrt{k^2 - s^2} \\longrightarrow$ sostituzione trigonometrica con $\\sin$ o $\\cos$.</p>
            <p>Un ulteriore riscalamento $t = s/k$ normalizza la costante a $1$. <strong>Precisazione importante</strong>: le tre forme e il riscalamento si riferiscono ai <strong>casi non degeneri, cioè con $k \\gt 0$</strong>. Se il discriminante è nullo si ha $k = 0$, il riscalamento è impossibile e la radice si riduce a $\\sqrt{|a|}\\,|s|$: si tratta allora direttamente il valore assoluto, senza alcuna sostituzione trigonometrica o iperbolica. Se infine $a \\lt 0$ e il discriminante è tale da rendere il radicando sempre negativo, la funzione non è definita in alcun punto.</p>
            <p>In tutti i casi, <strong>prima di sostituire va individuato il dominio del radicando e scelto il ramo su cui si lavora</strong>: è lì che si decide il <em>segno</em> con cui si estrae la radice.</p>`
          }
        ],
        formulas: [
          { label: "Completamento del quadrato", latex: "a x^2 + bx + c = a\\left( x + \\frac{b}{2a} \\right)^2 + \\left( c - \\frac{b^2}{4a} \\right)" }
        ],
        extra_content: `<p>Vediamo come operare in concreto attraverso due esempi svolti alla lavagna.</p>`
      },

      {
        id: "s43-es-quad-negativo",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale con termine quadratico negativo",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p><p>$$\\int \\sqrt{x - x^2}\\,dx$$</p>`,
        steps: [
          `<p><strong>Dominio.</strong> Si richiede $x - x^2 = x(1-x) \\ge 0$, cioè $x \\in [0,1]$. Tutto il calcolo che segue è svolto su questo intervallo.</p>`,
          `<p><strong>Completamento del quadrato.</strong> Il coefficiente di $x^2$ è negativo ($-1$): questo ci suggerisce immediatamente che dovremo ricondurci alla forma $k^2 - s^2$, che richiama la derivata dell'arcoseno o la sostituzione trigonometrica standard. Raccogliamo il segno meno:</p><p>$$x - x^2 = -\\left( x^2 - x \\right)$$</p><p>All'interno della parentesi, $x^2$ è il quadrato del primo termine e $-x = 2\\cdot x\\cdot\\left(-\\frac{1}{2}\\right)$ è il doppio prodotto: manca il quadrato di $\\frac{1}{2}$, cioè $\\frac{1}{4}$. Aggiungendo e sottraendo $\\frac{1}{4}$:</p><p>$$x - x^2 = \\frac{1}{4} - \\left( x^2 - x + \\frac{1}{4} \\right) = \\frac{1}{4} - \\left( x - \\frac{1}{2} \\right)^2$$</p>`,
          `<p><strong>Riscrittura e prima sostituzione.</strong></p><p>$$\\int \\sqrt{x - x^2}\\,dx = \\int \\sqrt{\\frac{1}{4} - \\left( x - \\frac{1}{2} \\right)^2}\\,dx$$</p><p>Poniamo $s = x - \\frac{1}{2}$, da cui $ds = dx$ e $s \\in \\left[ -\\frac{1}{2}, \\frac{1}{2} \\right]$:</p><p>$$\\int \\sqrt{\\frac{1}{4} - s^2}\\,ds$$</p>`,
          `<p><strong>Normalizzazione alla forma $\\sqrt{1 - t^2}$.</strong> Raccogliamo $\\frac{1}{4}$ dentro la radice:</p><p>$$\\sqrt{\\frac{1}{4} - s^2} = \\sqrt{\\frac{1}{4}\\left( 1 - 4s^2 \\right)} = \\frac{1}{2}\\sqrt{1 - (2s)^2}$$</p><p>Con la sostituzione $t = 2s = 2x - 1$, $dt = 2\\,ds$, cioè $ds = \\frac{1}{2}dt$, e $t \\in [-1,1]$:</p><p>$$\\frac{1}{2}\\int \\sqrt{1 - t^2}\\cdot\\frac{1}{2}\\,dt = \\frac{1}{4}\\int \\sqrt{1 - t^2}\\,dt$$</p>`,
          `<p><strong>Sostituzione trigonometrica, con la scelta del ramo.</strong></p><p>$$t = \\sin(u), \\qquad dt = \\cos(u)\\,du, \\qquad u = \\arcsin(t) \\in \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right]$$</p><p>La scelta dell'intervallo è essenziale: in generale $\\sqrt{1 - \\sin^2(u)} = |\\cos(u)|$, ma su $\\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right]$ si ha $\\cos(u) \\ge 0$ e quindi possiamo scrivere senza valore assoluto</p><p>$$\\sqrt{1 - t^2} = \\sqrt{1 - \\sin^2(u)} = \\cos(u)$$</p><p>Poiché $t$ varia in $[-1,1]$, questa scelta copre esattamente tutto il dominio di partenza $x \\in [0,1]$.</p>`,
          `<p><strong>Integrazione di $\\cos^2$ e ritorno alla variabile $x$.</strong> Usando la formula di bisezione $\\cos^2(u) = \\frac{1 + \\cos(2u)}{2}$:</p><p>$$\\int \\sqrt{1 - t^2}\\,dt = \\int \\cos^2(u)\\,du = \\int \\frac{1 + \\cos(2u)}{2}\\,du = \\frac{u}{2} + \\frac{\\sin(2u)}{4} + c$$</p><p>Con $\\sin(2u) = 2\\sin(u)\\cos(u)$, $\\sin u = t$, $\\cos u = \\sqrt{1-t^2}$, $u = \\arcsin t$:</p><p>$$\\int \\sqrt{1 - t^2}\\,dt = \\frac{1}{2}\\left( \\arcsin(t) + t\\sqrt{1 - t^2} \\right) + c$$</p><p>Moltiplicando per $\\frac{1}{4}$ e risostituendo $t = 2x - 1$, con $\\sqrt{1 - (2x-1)^2} = \\sqrt{4x - 4x^2} = 2\\sqrt{x - x^2}$, si conclude</p><p>$$\\int \\sqrt{x - x^2}\\,dx = \\frac{1}{8}\\arcsin(2x - 1) + \\frac{(2x-1)\\sqrt{x - x^2}}{4} + c, \\qquad x \\in [0,1]$$</p>`
        ]
      },

      {
        id: "s43-es-quad-positivo",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale con termine quadratico positivo",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare l'integrale indefinito</p><p>$$\\int \\sqrt{x^2 + 2x}\\,dx$$</p>`,
        steps: [
          `<p><strong>Dominio.</strong> Si richiede $x^2 + 2x = x(x+2) \\ge 0$, cioè</p><p>$$x \\ge 0 \\qquad \\text{oppure} \\qquad x \\le -2$$</p><p>Il dominio è unione di due semirette disgiunte: <strong>le primitive vanno cercate separatamente su ciascuna</strong>.</p>`,
          `<p><strong>Completamento del quadrato.</strong> Qui il coefficiente di $x^2$ è positivo ($+1$). Guardando $x^2 + 2x$ riconosciamo il quadrato del primo termine ($x^2$) e il doppio prodotto ($2x$): manca il termine $+1$. Aggiungiamo e sottraiamo $1$:</p><p>$$x^2 + 2x = x^2 + 2x + 1 - 1 = (x + 1)^2 - 1$$</p>`,
          `<p><strong>Sostituzione lineare.</strong> Ponendo $s = x + 1$, $ds = dx$:</p><p>$$\\int \\sqrt{x^2 + 2x}\\,dx = \\int \\sqrt{(x+1)^2 - 1}\\,dx = \\int \\sqrt{s^2 - 1}\\,ds$$</p><p>con $s \\ge 1$ (ramo $x \\ge 0$) oppure $s \\le -1$ (ramo $x \\le -2$).</p>`,
          `<p><strong>Sostituzione iperbolica, ramo per ramo.</strong> La sostituzione $s = \\cosh(t)$ è lecita <em>solo</em> dove $s \\ge 1$, perché il coseno iperbolico reale assume valori $\\ge 1$. Dobbiamo quindi distinguere.</p><p><em>Ramo $s \\ge 1$ (cioè $x \\ge 0$).</em> Poniamo $s = \\cosh(t)$, $t \\ge 0$, $ds = \\sinh(t)\\,dt$. Per $t \\ge 0$ si ha $\\sinh(t) \\ge 0$, dunque</p><p>$$\\sqrt{s^2 - 1} = \\sqrt{\\cosh^2(t) - 1} = |\\sinh(t)| = \\sinh(t)$$</p><p>e l'integrale diventa $\\int \\sinh^2(t)\\,dt$.</p><p><em>Ramo $s \\le -1$ (cioè $x \\le -2$).</em> Qui $s$ non può essere un coseno iperbolico reale: poniamo allora $s = -\\cosh(t)$, $t \\ge 0$, $ds = -\\sinh(t)\\,dt$, e si ha ancora $\\sqrt{s^2-1} = \\sinh(t) \\ge 0$. L'integrale diventa</p><p>$$\\int \\sinh(t)\\cdot\\left( -\\sinh(t) \\right)dt = -\\int \\sinh^2(t)\\,dt$$</p><p>In alternativa, si può ottenere lo stesso risultato osservando che $\\sqrt{s^2-1}$ è pari e ponendo $\\sigma = -s \\ge 1$, $ds = -d\\sigma$, il che riconduce esattamente al caso precedente.</p>`,
          `<p><strong>Calcolo di $\\int \\sinh^2(t)\\,dt$.</strong> Usando $\\sinh^2(t) = \\frac{\\cosh(2t) - 1}{2}$:</p><p>$$\\int \\sinh^2(t)\\,dt = \\frac{\\sinh(2t)}{4} - \\frac{t}{2} + c = \\frac{\\sinh(t)\\cosh(t)}{2} - \\frac{t}{2} + c$$</p>`,
          `<p><strong>Ritorno a $s$ e poi a $x$.</strong> Sul ramo $s \\ge 1$ si ha $\\cosh(t) = s$, $\\sinh(t) = \\sqrt{s^2-1}$ e $t = \\operatorname{settcosh}(s) = \\log\\left(s + \\sqrt{s^2-1}\\right)$, dunque</p><p>$$\\int \\sqrt{s^2 - 1}\\,ds = \\frac{s\\sqrt{s^2-1}}{2} - \\frac{1}{2}\\log\\left( s + \\sqrt{s^2 - 1} \\right) + c$$</p><p>Sul ramo $s \\le -1$ si ha $\\cosh(t) = -s$, $\\sinh(t) = \\sqrt{s^2-1}$ e $t = \\log\\left( -s + \\sqrt{s^2-1} \\right)$, dunque</p><p>$$\\int \\sqrt{s^2 - 1}\\,ds = \\frac{s\\sqrt{s^2-1}}{2} - \\frac{1}{2}\\log\\left| s + \\sqrt{s^2 - 1} \\right| + c$$</p><p>dove si è usata l'identità $\\left( -s + \\sqrt{s^2-1} \\right)\\left( -s - \\sqrt{s^2-1} \\right) = 1$, da cui $-s+\\sqrt{s^2-1} = \\left| s + \\sqrt{s^2-1} \\right|^{-1}$. Le due espressioni si scrivono quindi con un'unica formula; risostituendo $s = x+1$ e $\\sqrt{s^2-1} = \\sqrt{x^2+2x}$:</p><p>$$\\int \\sqrt{x^2 + 2x}\\,dx = \\frac{(x+1)\\sqrt{x^2 + 2x}}{2} - \\frac{1}{2}\\log\\left| x + 1 + \\sqrt{x^2 + 2x} \\right| + c$$</p><p>valida separatamente su $[0, +\\infty)$ e su $(-\\infty, -2]$, con costanti $c$ in generale diverse sui due rami.</p>`,
          `<p><strong>Strategia alternativa (Eulero).</strong> Sul ramo $s \\ge 1$ si può porre $t = s + \\sqrt{s^2 - 1} \\ge 1$ (sul ramo $s \\le -1$ ci si riporta al caso precedente con $\\sigma = -s$), ottenendo come nel primo esercizio di questa lezione un integrale razionale fratto in $t$. Il risultato, naturalmente, coincide con quello appena trovato.</p>`
        ]
      },

      {
        id: "s43-esame",
        type: "section",
        title: "Risoluzione di un integrale da tema d'esame",
        icon: "📝",
        content: `<p>Affrontiamo ora un esercizio assegnato in una prova d'esame di qualche anno fa. Si trattava originariamente di un integrale improprio, ma <strong>il cuore del calcolo risiede nella determinazione della primitiva</strong>.</p>`
      },

      {
        id: "s43-es-esame",
        type: "esercizio_svolto",
        title: "Esercizio svolto — Integrale d'esame con radice al denominatore",
        icon: "✎",
        source: "docente",
        content: `<p>Calcolare la primitiva della funzione</p><p>$$\\int \\frac{2x - 1}{(2x + 2)^2 \\sqrt{2x - 1}}\\,dx$$</p>`,
        steps: [
          `<p><strong>Dominio e scelta della sostituzione.</strong> L'integranda richiede $2x - 1 \\gt 0$, cioè $x \\gt \\frac{1}{2}$ (su tale insieme $2x+2 \\gt 0$, quindi il denominatore non si annulla). L'elemento che crea difficoltà è il radicale $\\sqrt{2x-1}$; notiamo però che l'espressione sotto radice è un polinomio di primo grado e che al denominatore compare proprio $\\sqrt{2x-1}$, che si sposa perfettamente con il calcolo del differenziale. Poniamo</p><p>$$t = \\sqrt{2x - 1} \\gt 0$$</p><p>$$dt = \\frac{1}{2\\sqrt{2x - 1}}\\cdot 2\\,dx = \\frac{dx}{\\sqrt{2x - 1}} \\qquad \\Longrightarrow \\qquad \\frac{dx}{\\sqrt{2x - 1}} = dt$$</p><p>La quantità $\\frac{dx}{\\sqrt{2x-1}}$ presente nell'integrando viene dunque interamente assorbita da $dt$. La sostituzione è una biiezione crescente fra $\\left( \\frac{1}{2}, +\\infty \\right)$ e $(0, +\\infty)$, quindi non c'è alcuna ambiguità di segno.</p>`,
          `<p><strong>Espressione dei termini rimanenti in funzione di $t$.</strong></p><p>$$t^2 = 2x - 1 \\Rightarrow x = \\frac{t^2 + 1}{2}, \\qquad 2x - 1 = t^2$$</p><p>$$2x + 2 = (2x - 1) + 3 = t^2 + 3 \\Rightarrow (2x+2)^2 = (t^2+3)^2$$</p>`,
          `<p><strong>Sostituzione nell'integrale.</strong></p><p>$$\\int \\frac{t^2}{(t^2 + 3)^2}\\,dt$$</p><p>Abbiamo trasformato l'integrale irrazionale di partenza in un integrale razionale fratto con denominatore a radici complesse di molteplicità due.</p>`,
          `<p><strong>Primo metodo: integrazione per parti.</strong> Scriviamo il numeratore come prodotto $t\\cdot t$:</p><p>$$\\int \\frac{t^2}{(t^2 + 3)^2}\\,dt = \\int t\\cdot\\frac{t}{(t^2 + 3)^2}\\,dt$$</p><p>La decomposizione è efficace perché a numeratore compare $t$, proporzionale alla derivata di $t^2+3$. Scegliamo $f(t) = t \\Rightarrow f'(t) = 1$ e $g'(t) = \\frac{t}{(t^2+3)^2}$. Con la sostituzione $u = t^2 + 3$, $t\\,dt = \\frac{1}{2}du$:</p><p>$$g(t) = \\frac{1}{2}\\int \\frac{du}{u^2} = -\\frac{1}{2(t^2 + 3)}$$</p><p>Applicando $\\int fg' = fg - \\int f'g$:</p><p>$$\\int t\\cdot\\frac{t}{(t^2+3)^2}\\,dt = -\\frac{t}{2(t^2 + 3)} + \\frac{1}{2}\\int \\frac{1}{t^2 + 3}\\,dt$$</p>`,
          `<p><strong>L'arcotangente.</strong> Raccogliendo il $3$ al denominatore:</p><p>$$\\int \\frac{1}{t^2 + 3}\\,dt = \\frac{1}{3}\\int \\frac{1}{\\left( \\frac{t}{\\sqrt{3}} \\right)^2 + 1}\\,dt = \\frac{1}{\\sqrt{3}}\\arctan\\!\\left( \\frac{t}{\\sqrt{3}} \\right)$$</p><p>e quindi</p><p>$$\\int \\frac{t^2}{(t^2 + 3)^2}\\,dt = -\\frac{t}{2(t^2 + 3)} + \\frac{1}{2\\sqrt{3}}\\arctan\\!\\left( \\frac{t}{\\sqrt{3}} \\right) + c$$</p>`,
          `<p><strong>Secondo metodo: decomposizione con artificio $+3-3$.</strong></p><p>$$\\frac{t^2}{(t^2 + 3)^2} = \\frac{(t^2 + 3) - 3}{(t^2 + 3)^2} = \\frac{1}{t^2 + 3} - \\frac{3}{(t^2 + 3)^2}$$</p><p>Posto</p><p>$$I = \\int \\frac{dt}{t^2 + 3}, \\qquad J = \\int \\frac{dt}{(t^2 + 3)^2}$$</p><p>l'integrale cercato è $I - 3J$, e il primo pezzo è l'arcotangente appena calcolata: $I = \\frac{1}{\\sqrt{3}}\\arctan\\!\\left( \\frac{t}{\\sqrt{3}} \\right) + c$.</p>`,
          `<p><strong>La formula ricorsiva per $J$.</strong> Si integra per parti $I$ scrivendo l'integranda come $1\\cdot\\frac{1}{t^2+3}$, con $f(t) = \\frac{1}{t^2+3}$ e $g'(t) = 1$, cioè $g(t) = t$:</p><p>$$I = \\frac{t}{t^2 + 3} + 2\\int \\frac{t^2}{(t^2 + 3)^2}\\,dt$$</p><p>Riconoscendo nell'ultimo integrale proprio $I - 3J$ (per l'artificio $t^2 = (t^2+3)-3$ usato sopra):</p><p>$$I = \\frac{t}{t^2 + 3} + 2(I - 3J) \\qquad \\Longrightarrow \\qquad 6J = \\frac{t}{t^2+3} + I \\qquad \\Longrightarrow \\qquad J = \\frac{t}{6(t^2 + 3)} + \\frac{I}{6}$$</p>`,
          `<p><strong>Conclusione del secondo metodo.</strong> Sostituendo l'espressione di $J$:</p><p>$$I - 3J = \\frac{I}{2} - \\frac{t}{2(t^2+3)} = \\frac{1}{2\\sqrt{3}}\\arctan\\!\\left( \\frac{t}{\\sqrt{3}} \\right) - \\frac{t}{2(t^2 + 3)} + c$$</p><p>che è esattamente il risultato del primo metodo. I due metodi sono le due facce della stessa medaglia e confermano la consistenza di tutto l'impianto delle tecniche di integrazione.</p>`
        ]
      },

      {
        id: "s43-ritorno-x",
        type: "note_box",
        title: "Ritorno alla variabile originale $x$",
        icon: "↩️",
        content: `<p>Per completare l'esercizio d'esame basta risostituire $t = \\sqrt{2x - 1}$ nel risultato ottenuto, ricordando che $t^2 + 3 = 2x + 2$:</p>
        <p>$$\\int \\frac{2x - 1}{(2x + 2)^2 \\sqrt{2x - 1}}\\,dx = -\\frac{\\sqrt{2x - 1}}{2(2x + 2)} + \\frac{1}{2\\sqrt{3}}\\arctan\\!\\left( \\sqrt{\\frac{2x - 1}{3}} \\right) + c$$</p>
        <p>formula valida per $x \\gt \\frac{1}{2}$, cioè sull'intervallo in cui l'integranda è definita.</p>
        <p><em>A questo punto il professore conclude la prima ora di lezione e dichiara una pausa di alcuni minuti prima di riprendere.</em></p>`
      },

      {
        id: "s43-motivazione-impropri",
        type: "section",
        title: "Motivazione: estensione dell'integrale di Riemann",
        icon: "🧩",
        content: `<p>Finora abbiamo introdotto e utilizzato la teoria dell'integrazione secondo Riemann sotto <strong>due ipotesi fondamentali</strong>:</p>
        <p><strong>1.</strong> l'intervallo di integrazione deve essere chiuso e limitato, cioè della forma $[a,b]$ con $a,b \\in \\mathbb{R}$ e $a \\lt b$;<br>
        <strong>2.</strong> la funzione integranda $f\\colon [a,b] \\to \\mathbb{R}$ deve essere limitata sull'intervallo.</p>
        <p>Cosa accade se facciamo cadere una di queste due ipotesi? In particolare: possiamo considerare intervalli non limitati, come $[a,+\\infty)$, $(-\\infty,b]$ oppure tutto l'asse reale? E possiamo considerare funzioni non limitate nell'intervallo, con ad esempio un asintoto verticale in un estremo (o all'interno dell'intervallo)?</p>
        <p>Per comprendere intuitivamente il problema, partiamo da alcuni esempi elementari calcolati su intervalli limitati, spingendo poi l'estremo di integrazione verso l'infinito.</p>`
      },

      {
        id: "s43-esempio-x2",
        type: "note_box",
        title: "Esempio 1 — la parabola $f(x) = x^2$",
        icon: "📐",
        content: `<p>Consideriamo un parametro reale $A \\gt 1$ e calcoliamo l'integrale definito di $f(x) = x^2$ da $1$ fino ad $A$:</p>
        <p>$$\\int_{1}^{A} x^2\\,dx = \\left[ \\frac{x^3}{3} \\right]_{1}^{A} = \\frac{A^3}{3} - \\frac{1}{3}$$</p>
        <p>Questo valore rappresenta l'area sottesa dalla parabola $y = x^2$ al di sopra dell'asse delle ascisse tra $x = 1$ e $x = A$. Se ora "spingiamo" $A$ all'infinito, che fine fa quest'area? L'intuizione geometrica suggerisce che la regione diventa sempre più estesa e che l'area complessiva debba essere infinita. Il calcolo del limite lo conferma:</p>
        <p>$$\\lim_{A \\to +\\infty} \\int_{1}^{A} x^2\\,dx = \\lim_{A \\to +\\infty}\\left( \\frac{A^3}{3} - \\frac{1}{3} \\right) = +\\infty$$</p>
        <p>In effetti la funzione $x^2$ cresce rapidamente a $+\\infty$: non potevamo attenderci un risultato diverso.</p>`
      },

      {
        id: "s43-esempio-1su-x2",
        type: "note_box",
        title: "Esempio 2 — la coda di $f(x) = 1/x^2$: area finita!",
        icon: "📐",
        content: `<p>Consideriamo adesso una funzione che tende a $0$ per $x \\to +\\infty$, cioè $f(x) = \\frac{1}{x^2}$. Questa curva diventa molto sottile all'infinito, schiacciandosi verso l'asse delle $x$. L'area sottesa tra $1$ e $A$ è</p>
        <p>$$\\int_{1}^{A} \\frac{1}{x^2}\\,dx = \\int_{1}^{A} x^{-2}\\,dx = \\left[ -\\frac{1}{x} \\right]_{1}^{A} = 1 - \\frac{1}{A}$$</p>
        <p>Mandando $A \\to +\\infty$:</p>
        <p>$$\\lim_{A \\to +\\infty} \\int_{1}^{A} \\frac{1}{x^2}\\,dx = \\lim_{A \\to +\\infty}\\left( 1 - \\frac{1}{A} \\right) = 1$$</p>
        <p>Il risultato è assai notevole: <strong>pur essendo la regione di piano illimitata lungo l'asse orizzontale, la somma di tutte le porzioni di area al crescere di $A$ si accumula fino a un valore perfettamente finito, pari a $1$.</strong></p>`
      },

      {
        id: "s43-fig-code",
        type: "section",
        title: "Confronto grafico fra le due code",
        icon: "📈",
        content: `<p>Il docente disegna alla lavagna il confronto fra le code di $1/x$ e $1/x^2$ per $x \\ge 1$: le due curve partono entrambe dal punto $(1,1)$ e hanno l'asse delle ascisse come asintoto orizzontale, ma l'area evidenziata sotto $1/x^2$ si accumula fino a un valore finito, mentre quella sotto $1/x$ cresce senza limite.</p>
        <figure class="figura" data-id="analisi1_lez43c_g1"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez43c_g1-figure_1">
  <g id="analisi1_lez43c_g1-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez43c_g1-axes_1">
   <g id="analisi1_lez43c_g1-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez43c_g1-FillBetweenPolyCollection_1">
    <defs>
     <path id="analisi1_lez43c_g1-medb652e744" d="M 44.8 -36 
L 44.8 -319.333333 
L 47.662312 -312.388889 
L 50.524623 -305.776715 
L 53.386935 -299.47352 
L 56.249246 -293.458143 
L 59.111558 -287.71131 
L 61.973869 -282.215429 
L 64.836181 -276.954416 
L 67.698492 -271.913529 
L 70.560804 -267.079235 
L 73.423116 -262.43909 
L 76.285427 -257.981627 
L 79.147739 -253.696268 
L 82.01005 -249.573232 
L 84.872362 -245.60347 
L 87.734673 -241.778589 
L 90.596985 -238.0908 
L 93.459296 -234.532864 
L 96.321608 -231.098039 
L 99.18392 -227.780045 
L 102.046231 -224.573021 
L 104.908543 -221.471491 
L 107.770854 -218.470334 
L 110.633166 -215.564756 
L 113.495477 -212.750261 
L 116.357789 -210.022634 
L 119.220101 -207.377913 
L 122.082412 -204.812375 
L 124.944724 -202.322517 
L 127.807035 -199.905039 
L 130.669347 -197.556829 
L 133.531658 -195.274953 
L 136.39397 -193.056639 
L 139.256281 -190.899267 
L 142.118593 -188.800361 
L 144.980905 -186.757576 
L 147.843216 -184.76869 
L 150.705528 -182.831597 
L 153.567839 -180.944302 
L 156.430151 -179.104907 
L 159.292462 -177.311612 
L 162.154774 -175.562706 
L 165.017085 -173.856561 
L 167.879397 -172.191626 
L 170.741709 -170.566428 
L 173.60402 -168.97956 
L 176.466332 -167.429681 
L 179.328643 -165.915515 
L 182.190955 -164.435839 
L 185.053266 -162.989489 
L 187.915578 -161.575353 
L 190.777889 -160.192364 
L 193.640201 -158.839506 
L 196.502513 -157.515805 
L 199.364824 -156.220327 
L 202.227136 -154.95218 
L 205.089447 -153.710508 
L 207.951759 -152.49449 
L 210.81407 -151.30334 
L 213.676382 -150.136302 
L 216.538693 -148.992652 
L 219.401005 -147.871693 
L 222.263317 -146.772757 
L 225.125628 -145.695201 
L 227.98794 -144.638407 
L 230.850251 -143.601781 
L 233.712563 -142.584751 
L 236.574874 -141.586767 
L 239.437186 -140.607297 
L 242.299497 -139.645833 
L 245.161809 -138.701882 
L 248.024121 -137.77497 
L 250.886432 -136.864639 
L 253.748744 -135.970449 
L 256.611055 -135.091974 
L 259.473367 -134.228804 
L 262.335678 -133.380541 
L 265.19799 -132.546804 
L 268.060302 -131.727221 
L 270.922613 -130.921437 
L 273.784925 -130.129104 
L 276.647236 -129.34989 
L 279.509548 -128.58347 
L 282.371859 -127.829533 
L 285.234171 -127.087776 
L 288.096482 -126.357906 
L 290.958794 -125.63964 
L 293.821106 -124.932702 
L 296.683417 -124.236828 
L 299.545729 -123.55176 
L 302.40804 -122.877247 
L 305.270352 -122.213048 
L 308.132663 -121.558928 
L 310.994975 -120.914659 
L 313.857286 -120.28002 
L 316.719598 -119.654797 
L 319.58191 -119.038783 
L 322.444221 -118.431774 
L 325.306533 -117.833575 
L 328.168844 -117.243996 
L 331.031156 -116.662852 
L 333.893467 -116.089962 
L 336.755779 -115.525153 
L 339.61809 -114.968254 
L 342.480402 -114.419101 
L 345.342714 -113.877532 
L 348.205025 -113.343393 
L 351.067337 -112.81653 
L 353.929648 -112.296797 
L 356.79196 -111.78405 
L 359.654271 -111.278149 
L 362.516583 -110.778957 
L 365.378894 -110.286342 
L 368.241206 -109.800175 
L 371.103518 -109.320329 
L 373.965829 -108.846684 
L 376.828141 -108.379119 
L 379.690452 -107.917517 
L 382.552764 -107.461766 
L 385.415075 -107.011755 
L 388.277387 -106.567376 
L 391.139698 -106.128524 
L 394.00201 -105.695097 
L 396.864322 -105.266994 
L 399.726633 -104.844119 
L 402.588945 -104.426375 
L 405.451256 -104.013671 
L 408.313568 -103.605915 
L 411.175879 -103.203019 
L 414.038191 -102.804897 
L 416.900503 -102.411464 
L 419.762814 -102.022639 
L 422.625126 -101.638339 
L 425.487437 -101.258488 
L 428.349749 -100.883007 
L 431.21206 -100.511823 
L 434.074372 -100.144862 
L 436.936683 -99.782051 
L 439.798995 -99.423322 
L 442.661307 -99.068606 
L 445.523618 -98.717835 
L 448.38593 -98.370944 
L 451.248241 -98.027869 
L 454.110553 -97.688549 
L 456.972864 -97.35292 
L 459.835176 -97.020924 
L 462.697487 -96.692501 
L 465.559799 -96.367595 
L 468.422111 -96.046148 
L 471.284422 -95.728107 
L 474.146734 -95.413418 
L 477.009045 -95.102027 
L 479.871357 -94.793883 
L 482.733668 -94.488935 
L 485.59598 -94.187135 
L 488.458291 -93.888433 
L 491.320603 -93.592782 
L 494.182915 -93.300136 
L 497.045226 -93.010448 
L 499.907538 -92.723675 
L 502.769849 -92.439773 
L 505.632161 -92.158699 
L 508.494472 -91.88041 
L 511.356784 -91.604865 
L 514.219095 -91.332025 
L 517.081407 -91.061849 
L 519.943719 -90.794299 
L 522.80603 -90.529336 
L 525.668342 -90.266923 
L 528.530653 -90.007024 
L 531.392965 -89.749603 
L 534.255276 -89.494624 
L 537.117588 -89.242052 
L 539.979899 -88.991855 
L 542.842211 -88.743998 
L 545.704523 -88.498448 
L 548.566834 -88.255175 
L 551.429146 -88.014145 
L 554.291457 -87.775329 
L 557.153769 -87.538696 
L 560.01608 -87.304216 
L 562.878392 -87.07186 
L 565.740704 -86.841599 
L 568.603015 -86.613405 
L 571.465327 -86.387251 
L 574.327638 -86.163108 
L 577.18995 -85.940951 
L 580.052261 -85.720752 
L 582.914573 -85.502488 
L 585.776884 -85.286131 
L 588.639196 -85.071657 
L 591.501508 -84.859041 
L 594.363819 -84.64826 
L 597.226131 -84.43929 
L 600.088442 -84.232107 
L 602.950754 -84.026689 
L 605.813065 -83.823014 
L 608.675377 -83.621059 
L 611.537688 -83.420802 
L 614.4 -83.222222 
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
    <g clip-path="url(#analisi1_lez43c_g1-p9e3cc11a3d)">
     <use xlink:href="#analisi1_lez43c_g1-medb652e744" x="0" y="400" style="fill: #7c4dff; fill-opacity: 0.15"/>
    </g>
   </g>
   <g id="analisi1_lez43c_g1-matplotlib.axis_1">
    <g id="analisi1_lez43c_g1-xtick_1">
     <g id="analisi1_lez43c_g1-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez43c_g1-p9e3cc11a3d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g1-line2d_2">
      <defs>
       <path id="analisi1_lez43c_g1-m3f1cff0e1d" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez43c_g1-m3f1cff0e1d" x="44.8" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g1-text_1">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(41.300625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez43c_g1-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez43c_g1-xtick_2">
     <g id="analisi1_lez43c_g1-line2d_3">
      <path d="M 158.72 364 
L 158.72 24 
" clip-path="url(#analisi1_lez43c_g1-p9e3cc11a3d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g1-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez43c_g1-m3f1cff0e1d" x="158.72" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g1-text_2">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(155.220625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez43c_g1-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez43c_g1-xtick_3">
     <g id="analisi1_lez43c_g1-line2d_5">
      <path d="M 272.64 364 
L 272.64 24 
" clip-path="url(#analisi1_lez43c_g1-p9e3cc11a3d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g1-line2d_6">
      <g>
       <use xlink:href="#analisi1_lez43c_g1-m3f1cff0e1d" x="272.64" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g1-text_3">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(269.140625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez43c_g1-DejaVuSans-16" d="M 2597 2516 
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
       <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez43c_g1-xtick_4">
     <g id="analisi1_lez43c_g1-line2d_7">
      <path d="M 386.56 364 
L 386.56 24 
" clip-path="url(#analisi1_lez43c_g1-p9e3cc11a3d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g1-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez43c_g1-m3f1cff0e1d" x="386.56" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g1-text_4">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(383.060625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez43c_g1-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-17"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez43c_g1-xtick_5">
     <g id="analisi1_lez43c_g1-line2d_9">
      <path d="M 500.48 364 
L 500.48 24 
" clip-path="url(#analisi1_lez43c_g1-p9e3cc11a3d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g1-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez43c_g1-m3f1cff0e1d" x="500.48" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g1-text_5">
      <!-- 5 -->
      <g style="fill: currentColor" transform="translate(496.980625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez43c_g1-DejaVuSans-18" d="M 691 4666 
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
       <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-18"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez43c_g1-xtick_6">
     <g id="analisi1_lez43c_g1-line2d_11">
      <path d="M 614.4 364 
L 614.4 24 
" clip-path="url(#analisi1_lez43c_g1-p9e3cc11a3d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g1-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez43c_g1-m3f1cff0e1d" x="614.4" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g1-text_6">
      <!-- 6 -->
      <g style="fill: currentColor" transform="translate(610.900625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez43c_g1-DejaVuSans-19" d="M 2113 2584 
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
       <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-19"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez43c_g1-matplotlib.axis_2">
    <g id="analisi1_lez43c_g1-ytick_1">
     <g id="analisi1_lez43c_g1-line2d_13">
      <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez43c_g1-p9e3cc11a3d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g1-line2d_14">
      <defs>
       <path id="analisi1_lez43c_g1-meb169e65a6" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez43c_g1-meb169e65a6" x="44.8" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g1-text_7">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(31.30125 368.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez43c_g1-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez43c_g1-ytick_2">
     <g id="analisi1_lez43c_g1-line2d_15">
      <path d="M 44.8 80.666667 
L 614.4 80.666667 
" clip-path="url(#analisi1_lez43c_g1-p9e3cc11a3d)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g1-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez43c_g1-meb169e65a6" x="44.8" y="80.666667" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g1-text_8">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(31.30125 84.845378) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-14"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez43c_g1-line2d_17">
    <defs>
     <path id="analisi1_lez43c_g1-m514c22b06b" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez43c_g1-m514c22b06b" x="614.4" y="364" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez43c_g1-line2d_18">
    <defs>
     <path id="analisi1_lez43c_g1-mc440692e6b" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez43c_g1-mc440692e6b" x="44.8" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez43c_g1-line2d_19">
    <path d="M 44.8 80.666667 
L 48.6005 89.813828 
L 52.401001 98.388845 
L 56.201501 106.443771 
L 60.002002 114.024528 
L 64.277565 122.036562 
L 68.553128 129.550955 
L 72.828691 136.612673 
L 77.104254 143.261425 
L 81.379817 149.532407 
L 86.130442 156.095063 
L 90.881068 162.268013 
L 95.631693 168.084967 
L 100.382319 173.575859 
L 105.608007 179.270981 
L 110.833695 184.63534 
L 116.059383 189.696939 
L 121.760133 194.902605 
L 127.460884 199.806348 
L 133.161635 204.433693 
L 139.337448 209.161045 
L 145.513261 213.616349 
L 152.164137 218.136253 
L 158.815013 222.392386 
L 165.940951 226.68526 
L 173.066889 230.725513 
L 180.66789 234.781032 
L 188.743953 238.828052 
L 196.820017 242.629272 
L 205.371143 246.410292 
L 214.397331 250.153932 
L 223.898582 253.845439 
L 233.874896 257.472353 
L 244.326272 261.024351 
L 255.252711 264.493068 
L 266.654212 267.871911 
L 278.530776 271.155871 
L 290.882402 274.341339 
L 304.184153 277.536099 
L 317.960967 280.613484 
L 332.687907 283.669741 
L 347.889908 286.598162 
L 364.042035 289.48439 
L 381.144287 292.314694 
L 399.196664 295.077974 
L 418.674229 297.830022 
L 439.101918 300.489687 
L 460.954796 303.107964 
L 484.232861 305.669528 
L 508.936113 308.162284 
L 535.539616 310.619003 
L 564.043369 313.022109 
L 594.447373 315.357866 
L 614.4 316.777778 
L 614.4 316.777778 
" clip-path="url(#analisi1_lez43c_g1-p9e3cc11a3d)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez43c_g1-line2d_20">
    <path d="M 44.8 80.666667 
L 47.650375 94.330226 
L 50.500751 107.028726 
L 53.351126 118.850957 
L 56.676564 131.640696 
L 60.002002 143.455047 
L 63.32744 154.390728 
L 66.652877 164.532759 
L 69.978315 173.956122 
L 73.303753 182.727146 
L 76.629191 190.904683 
L 79.954629 198.541093 
L 83.280067 205.683088 
L 87.080567 213.293352 
L 90.881068 220.367783 
L 94.681568 226.95553 
L 98.482068 233.100232 
L 102.282569 238.840745 
L 106.083069 244.211755 
L 110.358632 249.850997 
L 114.634195 255.101199 
L 118.909758 259.99734 
L 123.185321 264.570554 
L 127.935947 269.306857 
L 132.686572 273.712628 
L 137.437198 277.817923 
L 142.187823 281.649456 
L 147.413511 285.576289 
L 152.639199 289.228803 
L 158.33995 292.929766 
L 164.040701 296.362598 
L 170.216514 299.808178 
L 176.392327 302.997025 
L 183.043203 306.172529 
L 189.694078 309.106385 
L 196.820017 312.008752 
L 204.421018 314.858014 
L 212.497081 317.636134 
L 221.048207 320.328514 
L 230.074395 322.923757 
L 239.575646 325.413391 
L 249.55196 327.791551 
L 260.003336 330.054652 
L 271.404837 332.289723 
L 283.281401 334.391093 
L 296.10809 336.434284 
L 309.884904 338.401886 
L 324.611843 340.280991 
L 340.76397 342.113528 
L 358.341284 343.876475 
L 377.343786 345.553026 
L 398.246539 347.166191 
L 421.049541 348.695999 
L 446.227857 350.154882 
L 473.781485 351.524569 
L 504.66055 352.831214 
L 538.865054 354.052549 
L 577.345121 355.201525 
L 614.4 356.12963 
L 614.4 356.12963 
" clip-path="url(#analisi1_lez43c_g1-p9e3cc11a3d)" style="fill: none; stroke-dasharray: 7.4,3.2; stroke-dashoffset: 0; stroke: #2f9e8f; stroke-width: 2"/>
   </g>
   <g id="analisi1_lez43c_g1-line2d_21">
    <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez43c_g1-p9e3cc11a3d)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez43c_g1-patch_3">
    <path d="M 44.8 364 
L 44.8 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez43c_g1-patch_4">
    <path d="M 44.8 364 
L 614.4 364 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez43c_g1-text_9">
    <!-- (1,1) -->
    <g style="fill: currentColor" transform="translate(50.8 74.666667) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez43c_g1-DejaVuSans-b" d="M 1984 4856 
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
      <path id="analisi1_lez43c_g1-DejaVuSans-f" d="M 750 794 
L 1409 794 
L 1409 256 
L 897 -744 
L 494 -744 
L 750 256 
L 750 794 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez43c_g1-DejaVuSans-c" d="M 513 4856 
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
     <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-b"/>
     <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-14" transform="translate(39.015625 0)"/>
     <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-f" transform="translate(102.640625 0)"/>
     <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-14" transform="translate(134.421875 0)"/>
     <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-c" transform="translate(198.046875 0)"/>
    </g>
   </g>
   <g id="analisi1_lez43c_g1-line2d_22">
    <defs>
     <path id="analisi1_lez43c_g1-m52afdaf5e2" d="M 0 2.75 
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
    <g clip-path="url(#analisi1_lez43c_g1-p9e3cc11a3d)">
     <use xlink:href="#analisi1_lez43c_g1-m52afdaf5e2" x="44.8" y="80.666667" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez43c_g1-legend_1">
    <g id="analisi1_lez43c_g1-line2d_23">
     <path d="M 550.71 38.408281 
L 561.71 38.408281 
L 572.71 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez43c_g1-text_10">
     <!-- 1/x -->
     <g style="fill: currentColor" transform="translate(581.51 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez43c_g1-DejaVuSans-12" d="M 1625 4666 
L 2156 4666 
L 531 -594 
L 0 -594 
L 1625 4666 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez43c_g1-DejaVuSans-5b" d="M 3513 3500 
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
      <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-14"/>
      <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-12" transform="translate(63.625 0)"/>
      <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-5b" transform="translate(97.3125 0)"/>
     </g>
    </g>
    <g id="analisi1_lez43c_g1-line2d_24">
     <path d="M 550.71 56.890859 
L 561.71 56.890859 
L 572.71 56.890859 
" style="fill: none; stroke-dasharray: 7.4,3.2; stroke-dashoffset: 0; stroke: #2f9e8f; stroke-width: 2"/>
    </g>
    <g id="analisi1_lez43c_g1-text_11">
     <g style="fill: currentColor" transform="translate(581.51 60.740859) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez43c_g1-DejaVuSans-Oblique-5b" d="M 3841 3500 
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
      <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-14" transform="translate(0 0.746875)"/>
      <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-12" transform="translate(63.623047 0.746875)"/>
      <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-Oblique-5b" transform="translate(97.314453 0.746875)"/>
      <use xlink:href="#analisi1_lez43c_g1-DejaVuSans-15" transform="translate(160.960286 42.046875) scale(0.7)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez43c_g1-p9e3cc11a3d">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>
        <p>Il confronto grafico anticipa la risposta alla domanda che segue: per avere area finita non basta tendere a zero, bisogna tendere a zero <strong>abbastanza in fretta</strong>.</p>`
      },

      {
        id: "s43-esempio-1su-x",
        type: "note_box",
        title: "Esempio 3 — la coda di $f(x) = 1/x$: area infinita",
        icon: "📐",
        content: `<p>Ci si potrebbe domandare: basta che la funzione tenda a zero all'infinito affinché l'area sottesa sia finita? Proviamo a ripetere il medesimo calcolo con $f(x) = \\frac{1}{x}$:</p>
        <p>$$\\int_{1}^{A} \\frac{1}{x}\\,dx = \\Big[ \\log|x| \\Big]_{1}^{A} = \\log(A) - \\log(1) = \\log(A)$$</p>
        <p>Passando al limite:</p>
        <p>$$\\lim_{A \\to +\\infty} \\int_{1}^{A} \\frac{1}{x}\\,dx = \\lim_{A \\to +\\infty} \\log(A) = +\\infty$$</p>
        <p>Dunque l'area sottesa da $\\frac{1}{x}$ da $1$ a $+\\infty$ è <strong>infinita</strong>.</p>`
      },

      {
        id: "s43-alert-tendere-zero",
        type: "alert_box",
        title: "Confronto qualitativo: tendere a zero non basta",
        icon: "⚠️",
        content: `<p>Per $x \\gt 1$ abbiamo $\\frac{1}{x^2} \\lt \\frac{1}{x}$. Entrambe le funzioni tendono a $0$ per $x \\to +\\infty$, ma con <strong>velocità differenti</strong>:</p>
        <p>$1/x^2$ tende a $0$ sufficientemente in fretta da "schiacciare" l'area e renderla finita (uguale a $1$); $1/x$ tende a $0$ troppo lentamente, e l'accumulo di area su un intervallo illimitato produce una quantità infinita.</p>
        <p><strong>Il solo fatto che $\\lim_{x\\to +\\infty} f(x) = 0$ non è quindi condizione sufficiente a garantire che l'area sia finita.</strong> È l'errore concettuale più comune su questo argomento.</p>`
      },

      {
        id: "s43-def-improprio",
        type: "section",
        title: "Definizione di integrale improprio",
        icon: "📖",
        content: `<p>Formalizziamo l'idea operativa utilizzata negli esempi precedenti: per definire l'integrale su un intervallo che presenta un "punto problematico" (un estremo illimitato oppure un asintoto verticale), <strong>calcoliamo l'integrale di Riemann su un sottointervallo in cui non vi siano problemi e successivamente facciamo il limite dell'estremo mobile verso il punto critico</strong>.</p>
        <p>Distinguiamo i due casi a seconda che la criticità si trovi all'estremo sinistro oppure all'estremo destro.</p>`,
        subsections: [
          {
            subtitle: "Problema all'estremo sinistro",
            content: `<p>Sia dato un intervallo $(a,b]$ con $a \\lt b$, dove $a \\in \\mathbb{R} \\cup \\{-\\infty\\}$. Il punto problematico è l'estremo sinistro $a$: esso può essere $-\\infty$, oppure un punto finito $a \\in \\mathbb{R}$ in un intorno del quale la funzione non è limitata (ad esempio $\\lim_{x \\to a^+} |f(x)| = +\\infty$).</p>
            <p><strong>Definizione.</strong> Sia $f\\colon (a,b] \\to \\mathbb{R}$ integrabile secondo Riemann su ogni intervallo chiuso e limitato $[\\omega, b]$, per ogni $\\omega \\in (a,b)$. Se esiste, finito o infinito, il limite</p>
            <p>$$\\lim_{\\omega \\to a^+} \\int_{\\omega}^{b} f(x)\\,dx$$</p>
            <p>(dove per $a = -\\infty$ la scrittura $\\omega \\to a^+$ va intesa come $\\omega \\to -\\infty$), tale limite si definisce <strong>integrale improprio</strong> (o <strong>generalizzato</strong>) di $f$ su $(a,b]$ e si denota con</p>
            <p>$$\\int_{a}^{b} f(x)\\,dx := \\lim_{\\omega \\to a^+} \\int_{\\omega}^{b} f(x)\\,dx$$</p>
            <p>Inoltre: se il limite esiste ed è <strong>finito</strong>, l'integrale improprio si dice <strong>convergente</strong> (e $f$ si dice integrabile in senso improprio su $(a,b]$); se il limite vale $+\\infty$ oppure $-\\infty$, si dice <strong>divergente</strong>; se il limite <strong>non esiste</strong>, si dice <strong>indeterminato</strong> (o oscillante).</p>`
          },
          {
            subtitle: "Problema all'estremo destro",
            content: `<p>Sia ora un intervallo $[a,b)$ con $a \\lt b$, dove $b \\in \\mathbb{R} \\cup \\{+\\infty\\}$. Il punto problematico è l'estremo destro $b$, che può essere $+\\infty$ oppure un punto finito $b \\in \\mathbb{R}$ in un intorno sinistro del quale $f$ non è limitata (ad esempio $\\lim_{x \\to b^-} |f(x)| = +\\infty$).</p>
            <p><strong>Definizione.</strong> Sia $f\\colon [a,b) \\to \\mathbb{R}$ integrabile secondo Riemann su ogni intervallo chiuso e limitato $[a,\\gamma]$, per ogni $\\gamma \\in (a,b)$. Se esiste il limite</p>
            <p>$$\\lim_{\\gamma \\to b^-} \\int_{a}^{\\gamma} f(x)\\,dx$$</p>
            <p>tale limite si definisce integrale improprio (o generalizzato) di $f$ su $[a,b)$ e si denota con</p>
            <p>$$\\int_{a}^{b} f(x)\\,dx := \\lim_{\\gamma \\to b^-} \\int_{a}^{\\gamma} f(x)\\,dx$$</p>
            <p>Analogamente, l'integrale è <strong>convergente</strong> se il limite è finito, <strong>divergente</strong> se vale $+\\infty$ o $-\\infty$, <strong>indeterminato</strong> se il limite non esiste.</p>`
          }
        ]
      },

      {
        id: "s43-campione-infinito",
        type: "section",
        title: "Le funzioni campione: la famiglia $1/x^\\alpha$ a $+\\infty$",
        icon: "⭐",
        content: `<p>La famiglia di potenze $f(x) = \\frac{1}{x^\\alpha}$ costituisce il <strong>modello fondamentale di confronto</strong> per determinare la convergenza degli integrali impropri, sia per $x \\to +\\infty$ sia nell'origine per $x \\to 0^+$.</p>
        <p>Vogliamo studiare, al variare del parametro reale $\\alpha \\in \\mathbb{R}$, il carattere dell'integrale</p>
        <p>$$\\int_{1}^{+\\infty} \\frac{1}{x^\\alpha}\\,dx = \\lim_{\\omega \\to +\\infty} \\int_{1}^{\\omega} \\frac{1}{x^\\alpha}\\,dx$$</p>`,
        subsections: [
          {
            subtitle: "Caso $\\alpha = 1$",
            content: `<p>La primitiva di $1/x$ è $\\log|x|$. Sull'intervallo $[1,\\omega]$:</p>
            <p>$$\\int_{1}^{\\omega} \\frac{1}{x}\\,dx = \\Big[ \\log(x) \\Big]_{1}^{\\omega} = \\log(\\omega)$$</p>
            <p>e passando al limite $\\lim_{\\omega \\to +\\infty} \\log(\\omega) = +\\infty$. Pertanto per $\\alpha = 1$ l'integrale <strong>diverge</strong> a $+\\infty$.</p>`
          },
          {
            subtitle: "Caso $\\alpha \\neq 1$",
            content: `<p>Scriviamo $\\frac{1}{x^\\alpha} = x^{-\\alpha}$: la primitiva è $\\frac{x^{1-\\alpha}}{1-\\alpha}$, quindi</p>
            <p>$$\\int_{1}^{\\omega} x^{-\\alpha}\\,dx = \\left[ \\frac{x^{1-\\alpha}}{1-\\alpha} \\right]_{1}^{\\omega} = \\frac{\\omega^{1-\\alpha}}{1-\\alpha} - \\frac{1}{1-\\alpha}$$</p>
            <p>Il comportamento dipende dal segno dell'esponente $1-\\alpha$.</p>
            <p><strong>Se $1 - \\alpha \\gt 0$</strong>, cioè $\\alpha \\lt 1$, la variabile $\\omega$ resta al numeratore con esponente positivo, dunque $\\omega^{1-\\alpha} \\to +\\infty$ e, poiché $1-\\alpha \\gt 0$,</p>
            <p>$$\\lim_{\\omega \\to +\\infty} \\left( \\frac{\\omega^{1-\\alpha}}{1-\\alpha} - \\frac{1}{1-\\alpha} \\right) = +\\infty$$</p>
            <p><strong>Se $1 - \\alpha \\lt 0$</strong>, cioè $\\alpha \\gt 1$, riscriviamo $\\omega^{1-\\alpha} = \\frac{1}{\\omega^{\\alpha-1}}$ con $\\alpha - 1 \\gt 0$: ora $\\omega$ si trova al denominatore e $\\lim_{\\omega \\to +\\infty} \\frac{1}{\\omega^{\\alpha-1}} = 0$, quindi</p>
            <p>$$\\lim_{\\omega \\to +\\infty} \\left( \\frac{\\omega^{1-\\alpha}}{1-\\alpha} - \\frac{1}{1-\\alpha} \\right) = 0 - \\frac{1}{1-\\alpha} = \\frac{1}{\\alpha - 1}$$</p>`
          },
          {
            subtitle: "Proposizione — convergenza di $1/x^\\alpha$ a $+\\infty$",
            content: `<p>Sia $\\alpha \\in \\mathbb{R}$. L'integrale improprio $\\int_{1}^{+\\infty} \\frac{1}{x^\\alpha}\\,dx$</p>
            <p><strong>converge</strong> se e solo se $\\alpha \\gt 1$, e in tal caso vale</p>
            <p>$$\\int_{1}^{+\\infty} \\frac{1}{x^\\alpha}\\,dx = \\frac{1}{\\alpha - 1}$$</p>
            <p><strong>diverge</strong> a $+\\infty$ se e solo se $\\alpha \\le 1$.</p>`
          },
          {
            subtitle: "Esempio — applicazioni immediate della proposizione",
            content: `<p><strong>(a)</strong> $\\int_{1}^{+\\infty} \\frac{1}{x^3}\\,dx$: qui $\\alpha = 3 \\gt 1$, quindi l'integrale <strong>converge</strong> e vale $\\frac{1}{3-1} = \\frac{1}{2}$.</p>
            <p><strong>(b)</strong> $\\int_{1}^{+\\infty} \\frac{1}{\\sqrt{x}}\\,dx$: qui $\\alpha = \\frac{1}{2} \\le 1$, quindi l'integrale <strong>diverge</strong> a $+\\infty$.</p>
            <p><strong>(c)</strong> $\\int_{1}^{+\\infty} x^4\\,dx = \\int_{1}^{+\\infty} \\frac{1}{x^{-4}}\\,dx$: qui $\\alpha = -4 \\le 1$, quindi l'integrale <strong>diverge</strong> a $+\\infty$.</p>`
          }
        ],
        formulas: [
          { label: "Criterio a $+\\infty$", latex: "\\int_{1}^{+\\infty} \\frac{1}{x^\\alpha}\\,dx \\ \\text{converge} \\iff \\alpha \\gt 1, \\quad \\text{e vale } \\frac{1}{\\alpha-1}" }
        ]
      },

      {
        id: "s43-campione-zero",
        type: "section",
        title: "Comportamento in $0^+$: l'intervallo $(0,1]$",
        icon: "🪝",
        content: `<p>Consideriamo ora la medesima famiglia $f(x) = \\frac{1}{x^\\alpha}$ sull'intervallo $(0,1]$. Qui l'intervallo è limitato, ma per $\\alpha \\gt 0$ la funzione ha un <strong>asintoto verticale nell'origine</strong>, poiché $\\lim_{x \\to 0^+} \\frac{1}{x^\\alpha} = +\\infty$. Vogliamo determinare il carattere di</p>
        <p>$$\\int_{0}^{1} \\frac{1}{x^\\alpha}\\,dx = \\lim_{\\omega \\to 0^+} \\int_{\\omega}^{1} \\frac{1}{x^\\alpha}\\,dx$$</p>
        <p>Il docente disegna il caso $\\alpha = 1/2$, cioè la funzione $1/\\sqrt{x}$ su $(0,1]$, con l'asintoto verticale in $x = 0$ e l'area evidenziata sotto il grafico fra $0$ e $1$.</p>
        <figure class="figura" data-id="analisi1_lez43c_g2"><svg xmlns:xlink="http://www.w3.org/1999/xlink" width="640pt" height="400pt" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" version="1.1">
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
 <g id="analisi1_lez43c_g2-figure_1">
  <g id="analisi1_lez43c_g2-patch_1">
   <path d="M 0 400 
L 640 400 
L 640 0 
L 0 0 
L 0 400 
z
" style="fill: none; opacity: 0"/>
  </g>
  <g id="analisi1_lez43c_g2-axes_1">
   <g id="analisi1_lez43c_g2-patch_2">
    <path d="M 44.8 364 
L 614.4 364 
L 614.4 24 
L 44.8 24 
L 44.8 364 
z
" style="fill: none"/>
   </g>
   <g id="analisi1_lez43c_g2-FillBetweenPolyCollection_1">
    <path d="M 47.18526 364 
L 47.18526 -595.258047 
L 49.570519 -314.29787 
L 51.955779 -189.827891 
L 54.341039 -115.629023 
L 56.726298 -64.99324 
L 59.111558 -27.615458 
L 61.496817 1.434538 
L 63.882077 24.851065 
L 66.267337 44.247318 
L 68.652596 60.655971 
L 71.037856 74.772817 
L 73.423116 87.086054 
L 75.808375 97.949687 
L 78.193635 107.627503 
L 80.578894 116.320637 
L 82.964154 124.185488 
L 85.349414 131.34575 
L 87.734673 137.90071 
L 90.119933 143.931111 
L 92.505193 149.50338 
L 94.890452 154.672733 
L 97.275712 159.485497 
L 99.660972 163.98087 
L 102.046231 168.192271 
L 104.431491 172.148391 
L 106.81675 175.874019 
L 109.20201 179.390703 
L 111.58727 182.717269 
L 113.972529 185.870253 
L 116.357789 188.864243 
L 118.743049 191.712169 
L 121.128308 194.425533 
L 123.513568 197.014608 
L 125.898827 199.488602 
L 128.284087 201.855796 
L 130.669347 204.123659 
L 133.054606 206.298949 
L 135.439866 208.387796 
L 137.825126 210.39578 
L 140.210385 212.327985 
L 142.595645 214.189062 
L 144.980905 215.98327 
L 147.366164 217.714519 
L 149.751424 219.386408 
L 152.136683 221.002253 
L 154.521943 222.565117 
L 156.907203 224.077833 
L 159.292462 225.543027 
L 161.677722 226.963136 
L 164.062982 228.340426 
L 166.448241 229.677006 
L 168.833501 230.974843 
L 171.21876 232.235774 
L 173.60402 233.461514 
L 175.98928 234.653671 
L 178.374539 235.813752 
L 180.759799 236.943168 
L 183.145059 238.043248 
L 185.530318 239.11524 
L 187.915578 240.160319 
L 190.300838 241.179593 
L 192.686097 242.174106 
L 195.071357 243.144846 
L 197.456616 244.092744 
L 199.841876 245.018683 
L 202.227136 245.923497 
L 204.612395 246.807977 
L 206.997655 247.672875 
L 209.382915 248.518902 
L 211.768174 249.346734 
L 214.153434 250.157014 
L 216.538693 250.950355 
L 218.923953 251.727338 
L 221.309213 252.488517 
L 223.694472 253.234422 
L 226.079732 253.965556 
L 228.464992 254.6824 
L 230.850251 255.385414 
L 233.235511 256.075038 
L 235.620771 256.75169 
L 238.00603 257.415773 
L 240.39129 258.06767 
L 242.776549 258.70775 
L 245.161809 259.336366 
L 247.547069 259.953856 
L 249.932328 260.560545 
L 252.317588 261.156742 
L 254.702848 261.742749 
L 257.088107 262.31885 
L 259.473367 262.885324 
L 261.858626 263.442434 
L 264.243886 263.990435 
L 266.629146 264.529574 
L 269.014405 265.060087 
L 271.399665 265.582201 
L 273.784925 266.096136 
L 276.170184 266.602102 
L 278.555444 267.100304 
L 280.940704 267.590939 
L 283.325963 268.074195 
L 285.711223 268.550257 
L 288.096482 269.0193 
L 290.481742 269.481496 
L 292.867002 269.93701 
L 295.252261 270.386 
L 297.637521 270.828622 
L 300.022781 271.265024 
L 302.40804 271.695351 
L 304.7933 272.119743 
L 307.178559 272.538334 
L 309.563819 272.951256 
L 311.949079 273.358634 
L 314.334338 273.760594 
L 316.719598 274.157252 
L 319.104858 274.548726 
L 321.490117 274.935126 
L 323.875377 275.316562 
L 326.260637 275.693139 
L 328.645896 276.064959 
L 331.031156 276.432122 
L 333.416415 276.794723 
L 335.801675 277.152857 
L 338.186935 277.506615 
L 340.572194 277.856084 
L 342.957454 278.201352 
L 345.342714 278.542501 
L 347.727973 278.879613 
L 350.113233 279.212766 
L 352.498492 279.542038 
L 354.883752 279.867504 
L 357.269012 280.189235 
L 359.654271 280.507304 
L 362.039531 280.821778 
L 364.424791 281.132726 
L 366.81005 281.440212 
L 369.19531 281.744301 
L 371.58057 282.045054 
L 373.965829 282.342532 
L 376.351089 282.636794 
L 378.736348 282.927898 
L 381.121608 283.215899 
L 383.506868 283.500853 
L 385.892127 283.782812 
L 388.277387 284.061829 
L 390.662647 284.337955 
L 393.047906 284.611239 
L 395.433166 284.88173 
L 397.818425 285.149474 
L 400.203685 285.414519 
L 402.588945 285.676908 
L 404.974204 285.936687 
L 407.359464 286.193898 
L 409.744724 286.448583 
L 412.129983 286.700784 
L 414.515243 286.95054 
L 416.900503 287.19789 
L 419.285762 287.442873 
L 421.671022 287.685527 
L 424.056281 287.925889 
L 426.441541 288.163993 
L 428.826801 288.399875 
L 431.21206 288.63357 
L 433.59732 288.865111 
L 435.98258 289.094531 
L 438.367839 289.321862 
L 440.753099 289.547136 
L 443.138358 289.770384 
L 445.523618 289.991635 
L 447.908878 290.210919 
L 450.294137 290.428266 
L 452.679397 290.643704 
L 455.064657 290.85726 
L 457.449916 291.068961 
L 459.835176 291.278835 
L 462.220436 291.486908 
L 464.605695 291.693204 
L 466.990955 291.89775 
L 469.376214 292.10057 
L 471.761474 292.301687 
L 474.146734 292.501127 
L 476.531993 292.698911 
L 478.917253 292.895063 
L 481.302513 293.089605 
L 483.687772 293.282559 
L 486.073032 293.473946 
L 488.458291 293.663787 
L 490.843551 293.852104 
L 493.228811 294.038917 
L 495.61407 294.224244 
L 497.99933 294.408107 
L 500.38459 294.590524 
L 502.769849 294.771514 
L 505.155109 294.951095 
L 507.540369 295.129286 
L 509.925628 295.306104 
L 512.310888 295.481568 
L 514.696147 295.655694 
L 517.081407 295.828499 
L 519.466667 296 
L 519.466667 364 
L 519.466667 364 
L 517.081407 364 
L 514.696147 364 
L 512.310888 364 
L 509.925628 364 
L 507.540369 364 
L 505.155109 364 
L 502.769849 364 
L 500.38459 364 
L 497.99933 364 
L 495.61407 364 
L 493.228811 364 
L 490.843551 364 
L 488.458291 364 
L 486.073032 364 
L 483.687772 364 
L 481.302513 364 
L 478.917253 364 
L 476.531993 364 
L 474.146734 364 
L 471.761474 364 
L 469.376214 364 
L 466.990955 364 
L 464.605695 364 
L 462.220436 364 
L 459.835176 364 
L 457.449916 364 
L 455.064657 364 
L 452.679397 364 
L 450.294137 364 
L 447.908878 364 
L 445.523618 364 
L 443.138358 364 
L 440.753099 364 
L 438.367839 364 
L 435.98258 364 
L 433.59732 364 
L 431.21206 364 
L 428.826801 364 
L 426.441541 364 
L 424.056281 364 
L 421.671022 364 
L 419.285762 364 
L 416.900503 364 
L 414.515243 364 
L 412.129983 364 
L 409.744724 364 
L 407.359464 364 
L 404.974204 364 
L 402.588945 364 
L 400.203685 364 
L 397.818425 364 
L 395.433166 364 
L 393.047906 364 
L 390.662647 364 
L 388.277387 364 
L 385.892127 364 
L 383.506868 364 
L 381.121608 364 
L 378.736348 364 
L 376.351089 364 
L 373.965829 364 
L 371.58057 364 
L 369.19531 364 
L 366.81005 364 
L 364.424791 364 
L 362.039531 364 
L 359.654271 364 
L 357.269012 364 
L 354.883752 364 
L 352.498492 364 
L 350.113233 364 
L 347.727973 364 
L 345.342714 364 
L 342.957454 364 
L 340.572194 364 
L 338.186935 364 
L 335.801675 364 
L 333.416415 364 
L 331.031156 364 
L 328.645896 364 
L 326.260637 364 
L 323.875377 364 
L 321.490117 364 
L 319.104858 364 
L 316.719598 364 
L 314.334338 364 
L 311.949079 364 
L 309.563819 364 
L 307.178559 364 
L 304.7933 364 
L 302.40804 364 
L 300.022781 364 
L 297.637521 364 
L 295.252261 364 
L 292.867002 364 
L 290.481742 364 
L 288.096482 364 
L 285.711223 364 
L 283.325963 364 
L 280.940704 364 
L 278.555444 364 
L 276.170184 364 
L 273.784925 364 
L 271.399665 364 
L 269.014405 364 
L 266.629146 364 
L 264.243886 364 
L 261.858626 364 
L 259.473367 364 
L 257.088107 364 
L 254.702848 364 
L 252.317588 364 
L 249.932328 364 
L 247.547069 364 
L 245.161809 364 
L 242.776549 364 
L 240.39129 364 
L 238.00603 364 
L 235.620771 364 
L 233.235511 364 
L 230.850251 364 
L 228.464992 364 
L 226.079732 364 
L 223.694472 364 
L 221.309213 364 
L 218.923953 364 
L 216.538693 364 
L 214.153434 364 
L 211.768174 364 
L 209.382915 364 
L 206.997655 364 
L 204.612395 364 
L 202.227136 364 
L 199.841876 364 
L 197.456616 364 
L 195.071357 364 
L 192.686097 364 
L 190.300838 364 
L 187.915578 364 
L 185.530318 364 
L 183.145059 364 
L 180.759799 364 
L 178.374539 364 
L 175.98928 364 
L 173.60402 364 
L 171.21876 364 
L 168.833501 364 
L 166.448241 364 
L 164.062982 364 
L 161.677722 364 
L 159.292462 364 
L 156.907203 364 
L 154.521943 364 
L 152.136683 364 
L 149.751424 364 
L 147.366164 364 
L 144.980905 364 
L 142.595645 364 
L 140.210385 364 
L 137.825126 364 
L 135.439866 364 
L 133.054606 364 
L 130.669347 364 
L 128.284087 364 
L 125.898827 364 
L 123.513568 364 
L 121.128308 364 
L 118.743049 364 
L 116.357789 364 
L 113.972529 364 
L 111.58727 364 
L 109.20201 364 
L 106.81675 364 
L 104.431491 364 
L 102.046231 364 
L 99.660972 364 
L 97.275712 364 
L 94.890452 364 
L 92.505193 364 
L 90.119933 364 
L 87.734673 364 
L 85.349414 364 
L 82.964154 364 
L 80.578894 364 
L 78.193635 364 
L 75.808375 364 
L 73.423116 364 
L 71.037856 364 
L 68.652596 364 
L 66.267337 364 
L 63.882077 364 
L 61.496817 364 
L 59.111558 364 
L 56.726298 364 
L 54.341039 364 
L 51.955779 364 
L 49.570519 364 
L 47.18526 364 
z
" clip-path="url(#analisi1_lez43c_g2-pc038535ac9)" style="fill: #7c4dff; fill-opacity: 0.15"/>
   </g>
   <g id="analisi1_lez43c_g2-matplotlib.axis_1">
    <g id="analisi1_lez43c_g2-xtick_1">
     <g id="analisi1_lez43c_g2-line2d_1">
      <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez43c_g2-pc038535ac9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g2-line2d_2">
      <defs>
       <path id="analisi1_lez43c_g2-mbb71f21bd9" d="M 0 0 
L 0 3 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez43c_g2-mbb71f21bd9" x="44.8" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g2-text_1">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(41.300625 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez43c_g2-DejaVuSans-13" d="M 2034 4250 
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
       <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez43c_g2-xtick_2">
     <g id="analisi1_lez43c_g2-line2d_3">
      <path d="M 519.466667 364 
L 519.466667 24 
" clip-path="url(#analisi1_lez43c_g2-pc038535ac9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g2-line2d_4">
      <g>
       <use xlink:href="#analisi1_lez43c_g2-mbb71f21bd9" x="519.466667" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g2-text_2">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(515.967292 378.857422) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez43c_g2-DejaVuSans-14" d="M 794 531 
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
       <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-14"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez43c_g2-matplotlib.axis_2">
    <g id="analisi1_lez43c_g2-ytick_1">
     <g id="analisi1_lez43c_g2-line2d_5">
      <path d="M 44.8 364 
L 614.4 364 
" clip-path="url(#analisi1_lez43c_g2-pc038535ac9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g2-line2d_6">
      <defs>
       <path id="analisi1_lez43c_g2-mcb0a678bb5" d="M 0 0 
L -3 0 
" style="stroke: currentColor; stroke-width: 0.8"/>
      </defs>
      <g>
       <use xlink:href="#analisi1_lez43c_g2-mcb0a678bb5" x="44.8" y="364" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g2-text_3">
      <!-- 0 -->
      <g style="fill: currentColor" transform="translate(31.30125 368.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-13"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez43c_g2-ytick_2">
     <g id="analisi1_lez43c_g2-line2d_7">
      <path d="M 44.8 296 
L 614.4 296 
" clip-path="url(#analisi1_lez43c_g2-pc038535ac9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g2-line2d_8">
      <g>
       <use xlink:href="#analisi1_lez43c_g2-mcb0a678bb5" x="44.8" y="296" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g2-text_4">
      <!-- 1 -->
      <g style="fill: currentColor" transform="translate(31.30125 300.178711) scale(0.11 -0.11)">
       <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-14"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez43c_g2-ytick_3">
     <g id="analisi1_lez43c_g2-line2d_9">
      <path d="M 44.8 228 
L 614.4 228 
" clip-path="url(#analisi1_lez43c_g2-pc038535ac9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g2-line2d_10">
      <g>
       <use xlink:href="#analisi1_lez43c_g2-mcb0a678bb5" x="44.8" y="228" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g2-text_5">
      <!-- 2 -->
      <g style="fill: currentColor" transform="translate(31.30125 232.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez43c_g2-DejaVuSans-15" d="M 1228 531 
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
       <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-15"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez43c_g2-ytick_4">
     <g id="analisi1_lez43c_g2-line2d_11">
      <path d="M 44.8 160 
L 614.4 160 
" clip-path="url(#analisi1_lez43c_g2-pc038535ac9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g2-line2d_12">
      <g>
       <use xlink:href="#analisi1_lez43c_g2-mcb0a678bb5" x="44.8" y="160" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g2-text_6">
      <!-- 3 -->
      <g style="fill: currentColor" transform="translate(31.30125 164.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez43c_g2-DejaVuSans-16" d="M 2597 2516 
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
       <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-16"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez43c_g2-ytick_5">
     <g id="analisi1_lez43c_g2-line2d_13">
      <path d="M 44.8 92 
L 614.4 92 
" clip-path="url(#analisi1_lez43c_g2-pc038535ac9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g2-line2d_14">
      <g>
       <use xlink:href="#analisi1_lez43c_g2-mcb0a678bb5" x="44.8" y="92" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g2-text_7">
      <!-- 4 -->
      <g style="fill: currentColor" transform="translate(31.30125 96.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez43c_g2-DejaVuSans-17" d="M 2419 4116 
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
       <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-17"/>
      </g>
     </g>
    </g>
    <g id="analisi1_lez43c_g2-ytick_6">
     <g id="analisi1_lez43c_g2-line2d_15">
      <path d="M 44.8 24 
L 614.4 24 
" clip-path="url(#analisi1_lez43c_g2-pc038535ac9)" style="fill: none; stroke: #9aa4b2; stroke-opacity: 0.3; stroke-width: 0.6; stroke-linecap: square"/>
     </g>
     <g id="analisi1_lez43c_g2-line2d_16">
      <g>
       <use xlink:href="#analisi1_lez43c_g2-mcb0a678bb5" x="44.8" y="24" style="fill: currentColor; stroke: currentColor; stroke-width: 0.8"/>
      </g>
     </g>
     <g id="analisi1_lez43c_g2-text_8">
      <!-- 5 -->
      <g style="fill: currentColor" transform="translate(31.30125 28.178711) scale(0.11 -0.11)">
       <defs>
        <path id="analisi1_lez43c_g2-DejaVuSans-18" d="M 691 4666 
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
       <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-18"/>
      </g>
     </g>
    </g>
   </g>
   <g id="analisi1_lez43c_g2-line2d_17">
    <defs>
     <path id="analisi1_lez43c_g2-m6956552a62" d="M 3 0 
L -3 -3 
L -3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez43c_g2-m6956552a62" x="614.4" y="364" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez43c_g2-line2d_18">
    <defs>
     <path id="analisi1_lez43c_g2-m2308d1779e" d="M 0 -3 
L -3 3 
L 3 3 
z
" style="stroke: currentColor; stroke-linejoin: miter"/>
    </defs>
    <g>
     <use xlink:href="#analisi1_lez43c_g2-m2308d1779e" x="44.8" y="24" style="fill: currentColor; stroke: currentColor; stroke-linejoin: miter"/>
    </g>
   </g>
   <g id="analisi1_lez43c_g2-line2d_19">
    <path d="M 61.277066 -1 
L 62.377314 10.632162 
L 64.277565 28.311895 
L 66.177815 43.578518 
L 68.078065 56.935337 
L 69.978315 68.749973 
L 71.878565 79.298042 
L 73.778816 88.79079 
L 76.154128 99.420669 
L 78.529441 108.906903 
L 80.904754 117.440872 
L 83.280067 125.171928 
L 85.655379 132.218561 
L 88.505755 139.904071 
L 91.35613 146.872494 
L 94.206505 153.228827 
L 97.056881 159.057732 
L 99.907256 164.428332 
L 103.232694 170.190382 
L 106.558132 175.480532 
L 109.88357 180.359867 
L 113.209008 184.878946 
L 117.009508 189.656369 
L 120.810008 194.070848 
L 124.610509 198.166128 
L 128.886072 202.437246 
L 133.161635 206.394485 
L 137.91226 210.467668 
L 142.662886 214.240538 
L 147.888574 218.085647 
L 153.114262 221.649021 
L 158.815013 225.253428 
L 164.515763 228.597211 
L 170.691576 231.960174 
L 177.342452 235.315636 
L 183.993328 238.427636 
L 191.119266 241.523569 
L 198.720267 244.585964 
L 206.79633 247.600613 
L 215.347456 250.556228 
L 224.373645 253.444086 
L 234.349958 256.392775 
L 244.801334 259.242088 
L 255.727773 261.991492 
L 267.604337 264.747499 
L 280.431026 267.486727 
L 293.732777 270.100725 
L 307.984654 272.678508 
L 323.661718 275.282595 
L 340.288907 277.814801 
L 358.341284 280.332669 
L 377.343786 282.758326 
L 398.246539 285.197243 
L 420.574479 287.574262 
L 444.802669 289.92497 
L 470.931109 292.231865 
L 498.9598 294.481733 
L 529.363803 296.698027 
L 562.618182 298.894957 
L 598.722936 301.052483 
L 614.4 301.924777 
L 614.4 301.924777 
" clip-path="url(#analisi1_lez43c_g2-pc038535ac9)" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez43c_g2-line2d_20">
    <path d="M 44.8 364 
L 44.8 24 
" clip-path="url(#analisi1_lez43c_g2-pc038535ac9)" style="fill: none; stroke-dasharray: 3.7,1.6; stroke-dashoffset: 0; stroke: #8b95a5"/>
   </g>
   <g id="analisi1_lez43c_g2-patch_3">
    <path d="M 44.8 364 
L 44.8 24 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez43c_g2-patch_4">
    <path d="M 44.8 364 
L 614.4 364 
" style="fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linejoin: miter; stroke-linecap: square"/>
   </g>
   <g id="analisi1_lez43c_g2-text_9">
    <!-- (1,1) -->
    <g style="fill: currentColor" transform="translate(525.466667 290) scale(0.11 -0.11)">
     <defs>
      <path id="analisi1_lez43c_g2-DejaVuSans-b" d="M 1984 4856 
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
      <path id="analisi1_lez43c_g2-DejaVuSans-f" d="M 750 794 
L 1409 794 
L 1409 256 
L 897 -744 
L 494 -744 
L 750 256 
L 750 794 
z
" transform="scale(0.015625)"/>
      <path id="analisi1_lez43c_g2-DejaVuSans-c" d="M 513 4856 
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
     <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-b"/>
     <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-14" transform="translate(39.015625 0)"/>
     <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-f" transform="translate(102.640625 0)"/>
     <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-14" transform="translate(134.421875 0)"/>
     <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-c" transform="translate(198.046875 0)"/>
    </g>
   </g>
   <g id="analisi1_lez43c_g2-line2d_21">
    <defs>
     <path id="analisi1_lez43c_g2-mfbccfb0445" d="M 0 2.75 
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
    <g clip-path="url(#analisi1_lez43c_g2-pc038535ac9)">
     <use xlink:href="#analisi1_lez43c_g2-mfbccfb0445" x="519.466667" y="296" style="fill: #7c4dff; stroke: #7c4dff"/>
    </g>
   </g>
   <g id="analisi1_lez43c_g2-legend_1">
    <g id="analisi1_lez43c_g2-line2d_22">
     <path d="M 526.353594 38.408281 
L 537.353594 38.408281 
L 548.353594 38.408281 
" style="fill: none; stroke: #7c4dff; stroke-width: 2; stroke-linecap: square"/>
    </g>
    <g id="analisi1_lez43c_g2-text_10">
     <!-- 1/sqrt(x) -->
     <g style="fill: currentColor" transform="translate(557.153594 42.258281) scale(0.11 -0.11)">
      <defs>
       <path id="analisi1_lez43c_g2-DejaVuSans-12" d="M 1625 4666 
L 2156 4666 
L 531 -594 
L 0 -594 
L 1625 4666 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez43c_g2-DejaVuSans-56" d="M 2834 3397 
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
       <path id="analisi1_lez43c_g2-DejaVuSans-54" d="M 947 1747 
Q 947 1113 1208 752 
Q 1469 391 1925 391 
Q 2381 391 2643 752 
Q 2906 1113 2906 1747 
Q 2906 2381 2643 2742 
Q 2381 3103 1925 3103 
Q 1469 3103 1208 2742 
Q 947 2381 947 1747 
z
M 2906 525 
Q 2725 213 2448 61 
Q 2172 -91 1784 -91 
Q 1150 -91 751 415 
Q 353 922 353 1747 
Q 353 2572 751 3078 
Q 1150 3584 1784 3584 
Q 2172 3584 2448 3432 
Q 2725 3281 2906 2969 
L 2906 3500 
L 3481 3500 
L 3481 -1331 
L 2906 -1331 
L 2906 525 
z
" transform="scale(0.015625)"/>
       <path id="analisi1_lez43c_g2-DejaVuSans-55" d="M 2631 2963 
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
       <path id="analisi1_lez43c_g2-DejaVuSans-57" d="M 1172 4494 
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
       <path id="analisi1_lez43c_g2-DejaVuSans-5b" d="M 3513 3500 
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
      <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-14"/>
      <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-12" transform="translate(63.625 0)"/>
      <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-56" transform="translate(97.3125 0)"/>
      <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-54" transform="translate(149.40625 0)"/>
      <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-55" transform="translate(212.890625 0)"/>
      <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-57" transform="translate(254 0)"/>
      <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-b" transform="translate(293.203125 0)"/>
      <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-5b" transform="translate(332.21875 0)"/>
      <use xlink:href="#analisi1_lez43c_g2-DejaVuSans-c" transform="translate(391.40625 0)"/>
     </g>
    </g>
   </g>
  </g>
 </g>
 <defs>
  <clipPath id="analisi1_lez43c_g2-pc038535ac9">
   <rect x="44.8" y="24" width="569.6" height="340"/>
  </clipPath>
 </defs>
</svg></figure>
        <p>Ripetiamo i calcoli distinguendo i casi.</p>`,
        subsections: [
          {
            subtitle: "Caso $\\alpha = 1$",
            content: `<p>$$\\int_{\\omega}^{1} \\frac{1}{x}\\,dx = \\Big[ \\log(x) \\Big]_{\\omega}^{1} = \\log(1) - \\log(\\omega) = -\\log(\\omega)$$</p>
            <p>Facendo tendere $\\omega \\to 0^+$:</p>
            <p>$$\\lim_{\\omega \\to 0^+} \\big( -\\log(\\omega) \\big) = -(-\\infty) = +\\infty$$</p>
            <p>Dunque l'integrale <strong>diverge</strong> a $+\\infty$.</p>`
          },
          {
            subtitle: "Caso $\\alpha \\neq 1$",
            content: `<p>$$\\int_{\\omega}^{1} x^{-\\alpha}\\,dx = \\left[ \\frac{x^{1-\\alpha}}{1-\\alpha} \\right]_{\\omega}^{1} = \\frac{1}{1-\\alpha} - \\frac{\\omega^{1-\\alpha}}{1-\\alpha}$$</p>
            <p><strong>Se $1 - \\alpha \\gt 0$</strong>, cioè $\\alpha \\lt 1$, la potenza $\\omega^{1-\\alpha}$ ha esponente strettamente positivo, per cui $\\lim_{\\omega \\to 0^+} \\omega^{1-\\alpha} = 0$ e</p>
            <p>$$\\lim_{\\omega \\to 0^+} \\left( \\frac{1}{1-\\alpha} - \\frac{\\omega^{1-\\alpha}}{1-\\alpha} \\right) = \\frac{1}{1-\\alpha} \\lt +\\infty$$</p>
            <p>L'integrale è quindi <strong>convergente</strong>.</p>
            <p><strong>Se $1 - \\alpha \\lt 0$</strong>, cioè $\\alpha \\gt 1$, scriviamo $\\omega^{1-\\alpha} = \\frac{1}{\\omega^{\\alpha-1}}$ con $\\alpha - 1 \\gt 0$. Per $\\omega \\to 0^+$ si ha $\\omega^{\\alpha-1} \\to 0^+$, dunque $\\frac{1}{\\omega^{\\alpha-1}} \\to +\\infty$; poiché $1-\\alpha$ è negativo, il termine $-\\frac{\\omega^{1-\\alpha}}{1-\\alpha} = \\frac{\\omega^{1-\\alpha}}{\\alpha-1}$ tende a $+\\infty$ e</p>
            <p>$$\\lim_{\\omega \\to 0^+} \\left( \\frac{1}{1-\\alpha} - \\frac{\\omega^{1-\\alpha}}{1-\\alpha} \\right) = +\\infty$$</p>
            <p>L'integrale è quindi <strong>divergente</strong>.</p>`
          },
          {
            subtitle: "Proposizione — convergenza di $1/x^\\alpha$ in $0^+$",
            content: `<p>Sia $\\alpha \\in \\mathbb{R}$. L'integrale improprio $\\int_{0}^{1} \\frac{1}{x^\\alpha}\\,dx$</p>
            <p><strong>converge</strong> se e solo se $\\alpha \\lt 1$, e in tal caso vale</p>
            <p>$$\\int_{0}^{1} \\frac{1}{x^\\alpha}\\,dx = \\frac{1}{1 - \\alpha}$$</p>
            <p><strong>diverge</strong> a $+\\infty$ se e solo se $\\alpha \\ge 1$.</p>`
          }
        ],
        formulas: [
          { label: "Criterio in $0^+$", latex: "\\int_{0}^{1} \\frac{1}{x^\\alpha}\\,dx \\ \\text{converge} \\iff \\alpha \\lt 1, \\quad \\text{e vale } \\frac{1}{1-\\alpha}" }
        ]
      },

      {
        id: "s43-inversione-ruoli",
        type: "alert_box",
        title: "Inversione dei ruoli tra $0^+$ e $+\\infty$ — da ricordare a memoria",
        icon: "🔄",
        content: `<p>Confrontando i due risultati ottenuti si nota una <strong>perfetta simmetria speculare</strong>.</p>
        <p>A $+\\infty$ la funzione $\\frac{1}{x^\\alpha}$ converge per esponenti <strong>grandi</strong>: $\\alpha \\gt 1$. Affinché l'area della coda infinita sia finita, la funzione deve scendere a zero sufficientemente in fretta.</p>
        <p>In $0^+$ la funzione $\\frac{1}{x^\\alpha}$ converge per esponenti <strong>piccoli</strong>: $\\alpha \\lt 1$. Affinché l'area attorno all'asintoto verticale sia finita, l'esplosione a $+\\infty$ non deve essere troppo ripida. Per esempio, per $\\alpha = 0$ la funzione è costante ($f(x) = 1$) e l'integrale vale banalmente $1$, mentre per $\\alpha = 1/2$ (la funzione $1/\\sqrt{x}$) l'integrale converge a $\\frac{1}{1 - 1/2} = 2$.</p>
        <p>Il caso spartiacque è sempre $\\alpha = 1$ (la funzione $1/x$), che <strong>diverge in entrambi i casi</strong>, sia a $+\\infty$ sia in $0^+$.</p>
        <p>Questa dicotomia fondamentale è uno dei risultati più importanti del calcolo integrale e costituirà la base per tutti i criteri di convergenza del confronto e del confronto asintotico.</p>`,
        table_compare: {
          headers: ["Intervallo", "Converge se", "Diverge se", "Valore in caso di convergenza"],
          rows: [
            ["$[1, +\\infty)$", "$\\alpha \\gt 1$", "$\\alpha \\le 1$", "$\\dfrac{1}{\\alpha - 1}$"],
            ["$(0, 1]$", "$\\alpha \\lt 1$", "$\\alpha \\ge 1$", "$\\dfrac{1}{1 - \\alpha}$"]
          ]
        }
      },

      {
        id: "s43-integrazione-esercizi",
        type: "integrazione_box",
        title: "Integrazione — non detto dal docente",
        icon: "🧪",
        content: `<p>Esercizi sui contenuti di questa lezione, generati dal verificatore e non svolti dal docente. Le soluzioni sono nel box sotto ogni traccia.</p>`
      },

      {
        id: "s43-ex-teoria1",
        type: "esercizio",
        title: "Teoria 1",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Spiegare perché il calcolo di $\\int \\sin^n(x)\\,dx$ richiede strategie diverse a seconda che $n$ sia dispari o pari, e applicare la strategia opportuna al caso $n = 3$.</p>`,
        solution: `<p>Se $n$ è <strong>dispari</strong> si scrive $\\sin^n(x) = \\sin^{n-1}(x)\\sin(x)$: l'esponente $n-1$ è pari, quindi</p>
        <p>$$\\sin^{n-1}(x) = \\left(\\sin^2(x)\\right)^{\\frac{n-1}{2}} = \\left(1-\\cos^2(x)\\right)^{\\frac{n-1}{2}}$$</p>
        <p>si esprime mediante il solo coseno, mentre il fattore $\\sin(x)$ rimasto si accoppia al differenziale nella sostituzione $t = \\cos(x)$, $dt = -\\sin(x)\\,dx$. L'integrale diventa l'integrale di un polinomio in $t$, quindi immediato.</p>
        <p>Se invece $n$ è <strong>pari</strong> questa strategia fallisce: isolando un fattore $\\sin(x)$ resta l'esponente dispari $n-1$, che l'identità $\\sin^2(x)+\\cos^2(x)=1$ non permette di riscrivere in funzione del solo coseno. Si ricorre allora all'integrazione per parti, che fornisce la formula di riduzione</p>
        <p>$$\\int \\sin^n(x)\\,dx = -\\frac{1}{n}\\cos(x)\\sin^{n-1}(x) + \\frac{n-1}{n}\\int \\sin^{n-2}(x)\\,dx$$</p>
        <p>Ogni passo abbassa l'esponente di due unità e la ricorsione termina su $\\int 1\\,dx = x$, da cui la comparsa, nella primitiva, di un termine lineare in $x$.</p>
        <p><strong>Caso $n = 3$.</strong></p>
        <p>$$\\int \\sin^3(x)\\,dx = \\int \\left(1-\\cos^2(x)\\right)\\sin(x)\\,dx$$</p>
        <p>Con $t = \\cos(x)$, $dt = -\\sin(x)\\,dx$:</p>
        <p>$$-\\int \\left(1-t^2\\right)dt = -t + \\frac{t^3}{3} + c = -\\cos(x) + \\frac{\\cos^3(x)}{3} + c$$</p>
        <p><strong>Verifica.</strong></p>
        <p>$$\\frac{d}{dx}\\left( -\\cos(x) + \\frac{\\cos^3(x)}{3} \\right) = \\sin(x) - \\cos^2(x)\\sin(x) = \\sin(x)\\left(1-\\cos^2(x)\\right) = \\sin^3(x)$$</p>`
      },

      {
        id: "s43-ex-teoria2",
        type: "esercizio",
        title: "Teoria 2",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Determinare il dominio della funzione integranda $\\dfrac{\\sqrt{x^2-1}}{x+1}$ e spiegare perché la ricerca delle primitive deve essere condotta separatamente sui due rami del dominio.</p>`,
        solution: `<p>Servono due condizioni: il radicando deve essere non negativo, $x^2-1 \\ge 0$, cioè $x \\le -1$ oppure $x \\ge 1$; il denominatore non deve annullarsi, $x+1 \\neq 0$, cioè $x \\neq -1$. Intersecando, il dominio è</p>
        <p>$$D = (-\\infty,-1) \\cup [1,+\\infty)$$</p>
        <p>L'insieme $D$ <strong>non è un intervallo</strong>, ma unione di due intervalli disgiunti. Il teorema che garantisce che due primitive della stessa funzione differiscono per una costante vale solo su un intervallo: su $D$ si può affermare soltanto che due primitive differiscono per una costante su ciascuna delle due componenti, e <strong>le due costanti possono essere diverse</strong>. Per questo la primitiva trovata,</p>
        <p>$$\\sqrt{x^2-1} - \\log\\left| x + \\sqrt{x^2-1} \\right| + c$$</p>
        <p>va intesa come valida separatamente su $(-\\infty,-1)$ e su $[1,+\\infty)$, con costanti in generale distinte.</p>
        <p>Inoltre il <strong>segno</strong> dell'integranda cambia da un ramo all'altro. Per $x \\gt 1$ (strettamente, perché il secondo membro non è definito in $x=1$) vale</p>
        <p>$$\\frac{\\sqrt{x^2-1}}{x+1} = \\frac{x^2-1}{(x+1)\\sqrt{x^2-1}} = \\frac{x-1}{\\sqrt{x^2-1}} \\ge 0$$</p>
        <p>mentre nel punto $x = 1$ l'integranda vale semplicemente $0$ e va trattata a parte. Per $x \\lt -1$ risulta $x+1 \\lt 0$ e l'integranda è negativa. Anche la verifica per derivazione va quindi fatta ramo per ramo, sugli <strong>intervalli aperti di derivabilità</strong> $(-\\infty,-1)$ e $(1,+\\infty)$: negli estremi in cui la radice si annulla la primitiva è soltanto continua, essendovi tangente verticale.</p>`
      },

      {
        id: "s43-ex-teoria3",
        type: "esercizio",
        title: "Teoria 3",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Enunciare la definizione di integrale improprio di $f$ sull'intervallo $[a,b)$, con $b \\in \\mathbb{R} \\cup \\{+\\infty\\}$, precisando le ipotesi su $f$ e quando l'integrale si dice convergente, divergente o indeterminato.</p>`,
        solution: `<p>Sia $f \\colon [a,b) \\to \\mathbb{R}$ integrabile secondo Riemann su ogni intervallo chiuso e limitato $[a,\\gamma]$, per ogni $\\gamma \\in (a,b)$. Il punto $b$ è il punto problematico: o $b = +\\infty$, oppure $b \\in \\mathbb{R}$ e $f$ non è limitata in un intorno sinistro di $b$.</p>
        <p>Se esiste, finito o infinito, il limite</p>
        <p>$$\\lim_{\\gamma \\to b^-} \\int_a^\\gamma f(x)\\,dx$$</p>
        <p>(per $b = +\\infty$ si intende $\\gamma \\to +\\infty$), si pone per definizione</p>
        <p>$$\\int_a^b f(x)\\,dx := \\lim_{\\gamma \\to b^-} \\int_a^\\gamma f(x)\\,dx$$</p>
        <p>Si dice allora che l'integrale improprio è: <em>convergente</em> se il limite è finito, e in tal caso $f$ si dice integrabile in senso improprio su $[a,b)$; <em>divergente</em> se il limite vale $+\\infty$ oppure $-\\infty$; <em>indeterminato</em> (o oscillante) se il limite non esiste.</p>
        <p><strong>Esempi.</strong></p>
        <p>$$\\int_1^{+\\infty} \\frac{1}{x^2}\\,dx = \\lim_{\\gamma \\to +\\infty}\\left(1-\\frac{1}{\\gamma}\\right) = 1 \\quad \\text{(converge)}$$</p>
        <p>$$\\int_1^{+\\infty} \\frac{1}{x}\\,dx = \\lim_{\\gamma \\to +\\infty} \\log(\\gamma) = +\\infty \\quad \\text{(diverge)}$$</p>`
      },

      {
        id: "s43-ex-teoria4",
        type: "esercizio",
        title: "Teoria 4",
        kind: "teoria",
        source: "integrazione",
        content: `<p>Dimostrare che per ogni intero $n \\ge 2$ vale la formula di riduzione</p><p>$$\\int \\cos^n(x)\\,dx = \\frac{1}{n}\\sin(x)\\cos^{n-1}(x) + \\frac{n-1}{n}\\int \\cos^{n-2}(x)\\,dx$$</p><p>e dedurne il valore di $\\int \\cos^2(x)\\,dx$.</p>`,
        solution: `<p>Sia $n \\ge 2$. Si scrive $\\cos^n(x) = \\cos^{n-1}(x)\\cos(x)$ e si integra per parti scegliendo $f'(x) = \\cos(x)$, quindi $f(x) = \\sin(x)$, e $g(x) = \\cos^{n-1}(x)$, quindi $g'(x) = -(n-1)\\cos^{n-2}(x)\\sin(x)$. Dalla formula $\\int f'g = fg - \\int fg'$ segue</p>
        <p>$$\\int \\cos^n(x)\\,dx = \\sin(x)\\cos^{n-1}(x) + (n-1)\\int \\sin^2(x)\\cos^{n-2}(x)\\,dx$$</p>
        <p>Usando $\\sin^2(x) = 1 - \\cos^2(x)$ si ha $\\int \\sin^2(x)\\cos^{n-2}(x)\\,dx = \\int \\cos^{n-2}(x)\\,dx - \\int \\cos^{n}(x)\\,dx$, da cui</p>
        <p>$$\\int \\cos^n(x)\\,dx = \\sin(x)\\cos^{n-1}(x) + (n-1)\\int \\cos^{n-2}(x)\\,dx - (n-1)\\int \\cos^{n}(x)\\,dx$$</p>
        <p>Portando l'integrale incognito a primo membro,</p>
        <p>$$n\\int \\cos^n(x)\\,dx = \\sin(x)\\cos^{n-1}(x) + (n-1)\\int \\cos^{n-2}(x)\\,dx$$</p>
        <p>e dividendo per $n \\neq 0$ si ottiene la tesi.</p>
        <p>Per $n = 2$, con $\\cos^0(x) = 1$:</p>
        <p>$$\\int \\cos^2(x)\\,dx = \\frac{1}{2}\\sin(x)\\cos(x) + \\frac{1}{2}\\int 1\\,dx = \\frac{1}{2}\\sin(x)\\cos(x) + \\frac{x}{2} + c$$</p>`
      },

      {
        id: "s43-ex-scritto1",
        type: "esercizio",
        title: "Scritto 1",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare l'integrale indefinito $\\int \\sin^5(x)\\,dx$.</p>`,
        solution: `<p>L'esponente è dispari, quindi si isola un fattore $\\sin(x)$ da accoppiare al differenziale e si riscrive il resto in funzione del coseno:</p>
        <p>$$\\sin^5(x) = \\left(\\sin^2(x)\\right)^2\\sin(x) = \\left(1-\\cos^2(x)\\right)^2\\sin(x)$$</p>
        <p>Con la sostituzione $t = \\cos(x)$, $dt = -\\sin(x)\\,dx$, cioè $\\sin(x)\\,dx = -dt$:</p>
        <p>$$\\int \\sin^5(x)\\,dx = -\\int \\left(1-t^2\\right)^2 dt = -\\int \\left(1-2t^2+t^4\\right)dt = -t + \\frac{2}{3}t^3 - \\frac{1}{5}t^5 + c$$</p>
        <p>Ripristinando $t = \\cos(x)$:</p>
        <p>$$\\int \\sin^5(x)\\,dx = -\\cos(x) + \\frac{2}{3}\\cos^3(x) - \\frac{1}{5}\\cos^5(x) + c$$</p>
        <p><strong>Verifica.</strong> Derivando si ottiene</p>
        <p>$$\\sin(x) - 2\\cos^2(x)\\sin(x) + \\cos^4(x)\\sin(x) = \\sin(x)\\left(1-\\cos^2(x)\\right)^2 = \\sin^5(x)$$</p>`
      },

      {
        id: "s43-ex-scritto2",
        type: "esercizio",
        title: "Scritto 2",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare $\\displaystyle\\int \\frac{\\sqrt{x-1}}{x+3}\\,dx$.</p>`,
        solution: `<p><strong>Dominio.</strong> Occorre $x-1 \\ge 0$, cioè $x \\ge 1$; su tale insieme $x+3 \\ge 4 \\gt 0$, quindi il denominatore non si annulla.</p>
        <p>Il radicando è di primo grado: si pone $t = \\sqrt{x-1} \\ge 0$, da cui $t^2 = x-1$, $x = t^2+1$ e $dx = 2t\\,dt$. La sostituzione è una biiezione crescente fra $[1,+\\infty)$ e $[0,+\\infty)$, quindi non c'è ambiguità di segno. Inoltre $x+3 = t^2+4$. L'integrale diventa</p>
        <p>$$\\int \\frac{t}{t^2+4}\\,2t\\,dt = \\int \\frac{2t^2}{t^2+4}\\,dt$$</p>
        <p>La frazione è impropria: con l'artificio $t^2 = (t^2+4)-4$,</p>
        <p>$$\\frac{2t^2}{t^2+4} = 2\\,\\frac{(t^2+4)-4}{t^2+4} = 2 - \\frac{8}{t^2+4}$$</p>
        <p>Quindi</p>
        <p>$$\\int\\left(2 - \\frac{8}{t^2+4}\\right)dt = 2t - 8\\cdot\\frac{1}{2}\\arctan\\!\\left(\\frac{t}{2}\\right) + c = 2t - 4\\arctan\\!\\left(\\frac{t}{2}\\right) + c$$</p>
        <p>Tornando alla variabile $x$:</p>
        <p>$$\\int \\frac{\\sqrt{x-1}}{x+3}\\,dx = 2\\sqrt{x-1} - 4\\arctan\\!\\left(\\frac{\\sqrt{x-1}}{2}\\right) + c, \\qquad x \\ge 1$$</p>
        <p><strong>Verifica</strong> (su $x \\gt 1$, dove la primitiva è derivabile):</p>
        <p>$$\\frac{d}{dx}\\left(2\\sqrt{x-1}\\right) = \\frac{1}{\\sqrt{x-1}}, \\qquad \\frac{d}{dx}\\left(4\\arctan\\frac{\\sqrt{x-1}}{2}\\right) = \\frac{4}{1+\\frac{x-1}{4}}\\cdot\\frac{1}{4\\sqrt{x-1}} = \\frac{4}{(x+3)\\sqrt{x-1}}$$</p>
        <p>$$\\frac{(x+3)-4}{(x+3)\\sqrt{x-1}} = \\frac{x-1}{(x+3)\\sqrt{x-1}} = \\frac{\\sqrt{x-1}}{x+3}$$</p>
        <p>Nell'estremo $x = 1$ l'integranda vale $0$ e la primitiva si estende per continuità.</p>`
      },

      {
        id: "s43-ex-scritto3",
        type: "esercizio",
        title: "Scritto 3",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare, usando la definizione di integrale improprio, $\\displaystyle \\int_1^{+\\infty} \\frac{1}{x^{5/2}}\\,dx$, e verificare il risultato con la formula delle funzioni campione.</p>`,
        solution: `<p>Per definizione</p>
        <p>$$\\int_1^{+\\infty} x^{-5/2}\\,dx = \\lim_{\\omega \\to +\\infty} \\int_1^{\\omega} x^{-5/2}\\,dx$$</p>
        <p>Una primitiva di $x^{-5/2}$ è $\\frac{x^{-3/2}}{-3/2} = -\\frac{2}{3}x^{-3/2}$, quindi</p>
        <p>$$\\int_1^{\\omega} x^{-5/2}\\,dx = \\left[-\\frac{2}{3x^{3/2}}\\right]_1^{\\omega} = -\\frac{2}{3\\,\\omega^{3/2}} + \\frac{2}{3}$$</p>
        <p>Poiché $\\omega^{3/2} \\to +\\infty$, si ha $\\frac{2}{3\\,\\omega^{3/2}} \\to 0$ e dunque</p>
        <p>$$\\int_1^{+\\infty} \\frac{1}{x^{5/2}}\\,dx = \\lim_{\\omega \\to +\\infty}\\left(\\frac{2}{3} - \\frac{2}{3\\,\\omega^{3/2}}\\right) = \\frac{2}{3}$$</p>
        <p>L'integrale <strong>converge</strong> e vale $\\frac{2}{3}$.</p>
        <p><strong>Verifica con le funzioni campione.</strong> Qui $\\alpha = \\frac{5}{2} \\gt 1$, quindi la proposizione garantisce la convergenza con valore</p>
        <p>$$\\frac{1}{\\alpha-1} = \\frac{1}{3/2} = \\frac{2}{3}$$</p>
        <p>in accordo con il calcolo diretto.</p>`
      },

      {
        id: "s43-ex-scritto4",
        type: "esercizio",
        title: "Scritto 4",
        kind: "scritto",
        source: "integrazione",
        content: `<p>Calcolare la primitiva generale di $x^2 e^{-x}$ e, usando il teorema fondamentale del calcolo, il valore di $\\int_0^1 x^2 e^{-x}\\,dx$.</p>`,
        solution: `<p>Si integra per parti due volte, derivando ogni volta il polinomio.</p>
        <p><strong>Primo passaggio</strong>: $f'(x) = e^{-x} \\Rightarrow f(x) = -e^{-x}$, $g(x) = x^2 \\Rightarrow g'(x) = 2x$. Allora</p>
        <p>$$\\int x^2 e^{-x}\\,dx = -x^2 e^{-x} + 2\\int x e^{-x}\\,dx$$</p>
        <p><strong>Secondo passaggio</strong>: $f'(x) = e^{-x} \\Rightarrow f(x) = -e^{-x}$, $g(x) = x \\Rightarrow g'(x) = 1$. Allora</p>
        <p>$$\\int x e^{-x}\\,dx = -x e^{-x} + \\int e^{-x}\\,dx = -x e^{-x} - e^{-x}$$</p>
        <p>Sostituendo:</p>
        <p>$$\\int x^2 e^{-x}\\,dx = -x^2 e^{-x} + 2\\left(-x e^{-x} - e^{-x}\\right) + c = -e^{-x}\\left(x^2+2x+2\\right) + c$$</p>
        <p><strong>Verifica.</strong></p>
        <p>$$\\frac{d}{dx}\\left[-e^{-x}(x^2+2x+2)\\right] = e^{-x}(x^2+2x+2) - e^{-x}(2x+2) = x^2 e^{-x}$$</p>
        <p>Posto $F(x) = -e^{-x}\\left(x^2+2x+2\\right)$, si ha $F(1) = -e^{-1}(1+2+2) = -\\frac{5}{e}$ e $F(0) = -2$, quindi</p>
        <p>$$\\int_0^1 x^2 e^{-x}\\,dx = F(1) - F(0) = 2 - \\frac{5}{e} \\approx 0{,}161 \\gt 0$$</p>
        <p>coerentemente con il fatto che l'integranda è positiva su $(0,1]$.</p>`
      }
    ],

    oral_cards: [
      {
        type: "domanda",
        front: "Perché il calcolo di $\\int \\cos^n(x)\\,dx$ richiede strategie diverse per $n$ pari e $n$ dispari?",
        back: "Se $n$ è dispari si isola un fattore $\\cos(x)$ da accoppiare a $dx$: la potenza rimanente è pari e si riscrive con $\\cos^2(x) = 1-\\sin^2(x)$, riducendo tutto alla sostituzione immediata $t = \\sin(x)$. Se $n$ è pari questo fattore non avanza: si usano allora le formule di bisezione oppure si costruisce una formula di riduzione per parti, che abbassa l'esponente di due unità a ogni passo."
      },
      {
        type: "formula",
        front: "Qual è la formula di riduzione per $\\int \\cos^n(x)\\,dx$ e su cosa termina la ricorsione?",
        back: "$$\\int \\cos^n(x)\\,dx = \\frac{1}{n}\\sin(x)\\cos^{n-1}(x) + \\frac{n-1}{n}\\int \\cos^{n-2}(x)\\,dx$$ La ricorsione termina su $\\int \\cos(x)\\,dx = \\sin(x)$ se $n$ è dispari, oppure su $\\int 1\\,dx = x$ se $n$ è pari: in quest'ultimo caso nella primitiva compare sempre un termine lineare in $x$."
      },
      {
        type: "dimostrazione",
        front: "Costruisci la relazione di riduzione per $\\int \\cos^6(x)\\,dx$.",
        back: "Si scrive $\\cos^6(x) = \\cos^5(x)\\cos(x)$ e si integra per parti con $f'(x)=\\cos(x)$, $g(x)=\\cos^5(x)$: $\\int \\cos^6 = \\sin(x)\\cos^5(x) + 5\\int \\sin^2(x)\\cos^4(x)\\,dx$. Sostituendo $\\sin^2 = 1-\\cos^2$ compare di nuovo l'integrale incognito: $\\int\\cos^6 = \\sin(x)\\cos^5(x) + 5\\int\\cos^4 - 5\\int\\cos^6$. Portandolo a primo membro, $6\\int\\cos^6 = \\sin(x)\\cos^5(x) + 5\\int\\cos^4$, cioè $$\\int \\cos^6(x)\\,dx = \\frac{1}{6}\\sin(x)\\cos^5(x) + \\frac{5}{6}\\int \\cos^4(x)\\,dx$$"
      },
      {
        type: "domanda",
        front: "Quante integrazioni per parti servono per $\\int x^n e^x\\,dx$ e che forma ha la primitiva?",
        back: "Esattamente $n$, perché ogni passaggio abbassa di una unità il grado del polinomio, finché resta solo $\\int e^x\\,dx$. La primitiva ha sempre la forma $e^x P_n(x)$ con $P_n$ polinomio di grado $n$. Per esempio $\\int x^3 e^x\\,dx = e^x(x^3-3x^2+6x-6)+c$, da cui $\\int_0^1 x^3 e^x\\,dx = 6-2e$."
      },
      {
        type: "tranello",
        front: "Davanti a $\\int \\frac{x}{\\sqrt{x^2-1}}\\,dx$ conviene subito la sostituzione iperbolica?",
        back: "No: è l'errore tipico. Prima si controlla se la derivata dell'argomento della radice compare a fattore. Qui la derivata di $x^2-1$ è $2x$ e a numeratore c'è proprio $x$: basta $t = x^2-1$, $x\\,dx = \\frac{dt}{2}$, e l'integrale vale $\\sqrt{x^2-1}+c$. Le sostituzioni trigonometriche o iperboliche servono solo quando questo criterio non si applica."
      },
      {
        type: "definizione",
        front: "Quali sono le tre forme notevoli con radice e quali sostituzioni si usano?",
        back: "Con $k \\gt 0$: $\\sqrt{k^2-s^2}$ si tratta con la sostituzione trigonometrica $s = k\\sin(t)$ o $s = k\\cos(t)$; $\\sqrt{s^2-k^2}$ con $s = k\\cosh(t)$ (oppure Eulero); $\\sqrt{s^2+k^2}$ con $s = k\\sinh(t)$ (oppure Eulero). Ogni volta va scelto l'intervallo della nuova variabile per togliere il valore assoluto in $\\sqrt{u^2}=|u|$. Se il discriminante è nullo si ha $k = 0$ e la radice si riduce a $\\sqrt{|a|}\\,|s|$: si tratta direttamente il valore assoluto."
      },
      {
        type: "domanda",
        front: "Perché nella sostituzione di Eulero si pone proprio $t - x = \\sqrt{x^2-1}$?",
        back: "Per due motivi. (1) Meccanismo algebrico: elevando al quadrato, il termine $x^2$ dello sviluppo si elide con l'$x^2$ sotto radice, lasciando un'equazione di primo grado in $x$, da cui $x = \\frac{t^2+1}{2t}$, funzione razionale di $t$. (2) Legame con le funzioni iperboliche: sul ramo $x \\ge 1$ si ha $t = e^{\\operatorname{settcosh}(x)}$, con $\\operatorname{settcosh}(x) = \\log(x+\\sqrt{x^2-1})$. Attenzione: sul ramo $x \\lt -1$ il settcosh non esiste come numero reale, ma la sostituzione di Eulero funziona lo stesso perché è pura algebra."
      },
      {
        type: "tranello",
        front: "Perché la primitiva di $\\frac{\\sqrt{x^2-1}}{x+1}$ va scritta \"ramo per ramo\"?",
        back: "Perché il dominio è $(-\\infty,-1)\\cup[1,+\\infty)$, che non è un intervallo. Il teorema secondo cui due primitive differiscono per una costante vale solo su un intervallo: qui le costanti sui due rami possono essere diverse. La formula $\\sqrt{x^2-1}-\\log|x+\\sqrt{x^2-1}|+c$ va dunque intesa come valida separatamente su ciascun ramo, e anche la verifica per derivazione va fatta sugli intervalli aperti $(-\\infty,-1)$ e $(1,+\\infty)$."
      },
      {
        type: "dimostrazione",
        front: "Come si calcola $\\int \\sqrt{x-x^2}\\,dx$?",
        back: "Dominio $[0,1]$. Si completa il quadrato: $x-x^2 = \\frac{1}{4}-\\left(x-\\frac{1}{2}\\right)^2$. Con $s = x-\\frac12$ e poi $t = 2s = 2x-1$ si arriva a $\\frac14\\int\\sqrt{1-t^2}\\,dt$. Con $t = \\sin(u)$, $u \\in \\left[-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right]$ (dove $\\cos u \\ge 0$, così si toglie il valore assoluto), si ottiene $\\int\\cos^2(u)\\,du = \\frac{u}{2}+\\frac{\\sin(2u)}{4}+c$. Risostituendo: $$\\int \\sqrt{x-x^2}\\,dx = \\frac{1}{8}\\arcsin(2x-1) + \\frac{(2x-1)\\sqrt{x-x^2}}{4} + c$$"
      },
      {
        type: "definizione",
        front: "Enuncia la definizione di integrale improprio su $[a,b)$ con $b \\in \\mathbb{R}\\cup\\{+\\infty\\}$.",
        back: "Sia $f\\colon [a,b)\\to\\mathbb{R}$ integrabile secondo Riemann su ogni $[a,\\gamma]$ con $\\gamma \\in (a,b)$. Se esiste, finito o infinito, $\\lim_{\\gamma\\to b^-}\\int_a^\\gamma f(x)\\,dx$, si pone $$\\int_a^b f(x)\\,dx := \\lim_{\\gamma \\to b^-} \\int_a^\\gamma f(x)\\,dx$$ L'integrale è convergente se il limite è finito, divergente se vale $\\pm\\infty$, indeterminato (oscillante) se il limite non esiste."
      },
      {
        type: "tranello",
        front: "Se $\\lim_{x\\to+\\infty} f(x) = 0$, l'area sottesa da $f$ su $[1,+\\infty)$ è finita?",
        back: "No, è l'errore più comune. $1/x$ tende a zero ma $\\int_1^{+\\infty}\\frac{1}{x}\\,dx = \\lim_{A\\to+\\infty}\\log(A) = +\\infty$, mentre $1/x^2$ tende a zero più in fretta e $\\int_1^{+\\infty}\\frac{1}{x^2}\\,dx = 1$. Tendere a zero è necessario in questi esempi ma non sufficiente: conta la <em>velocità</em> con cui la funzione scende."
      },
      {
        type: "formula",
        front: "Qual è il carattere di $\\int_1^{+\\infty}\\frac{dx}{x^\\alpha}$ e di $\\int_0^{1}\\frac{dx}{x^\\alpha}$?",
        back: "A $+\\infty$ converge se e solo se $\\alpha \\gt 1$, con $\\int_1^{+\\infty}\\frac{dx}{x^\\alpha} = \\frac{1}{\\alpha-1}$, e diverge se $\\alpha \\le 1$. In $0^+$ converge se e solo se $\\alpha \\lt 1$, con $\\int_0^{1}\\frac{dx}{x^\\alpha} = \\frac{1}{1-\\alpha}$, e diverge se $\\alpha \\ge 1$. I ruoli degli esponenti sono invertiti e il caso spartiacque $\\alpha = 1$ diverge in entrambe le situazioni."
      },
      {
        type: "domanda",
        front: "Nel tema d'esame $\\int \\frac{2x-1}{(2x+2)^2\\sqrt{2x-1}}\\,dx$, quale sostituzione si usa e perché?",
        back: "Si pone $t = \\sqrt{2x-1} \\gt 0$ (dominio $x \\gt \\frac12$), perché $dt = \\frac{dx}{\\sqrt{2x-1}}$ assorbe esattamente il fattore problematico. Allora $2x-1 = t^2$ e $2x+2 = t^2+3$, e l'integrale diventa $\\int \\frac{t^2}{(t^2+3)^2}\\,dt$, razionale fratto. Risultato: $$-\\frac{\\sqrt{2x-1}}{2(2x+2)} + \\frac{1}{2\\sqrt{3}}\\arctan\\!\\left(\\sqrt{\\frac{2x-1}{3}}\\right) + c$$"
      }
    ]
};

