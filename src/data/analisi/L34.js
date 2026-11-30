const LESSON = {
    id: "L34",
    date: "Lezione 36 — 30 Nov 2026",
    title: "Applicazioni di Taylor: studio locale, approssimazioni e irrazionalità di e",
    abstract: "Il criterio delle derivate successive per classificare i punti stazionari, il resto di Lagrange per stimare gli errori e la dimostrazione dell'irrazionalità di e. Esercizi su sviluppi di funzioni composte e calcolo di limiti.",

    sections: [
        {
            id: "s34-taylor-peano",
            type: "section",
            title: "Taylor con resto di Peano e studio locale",
            icon: "🔎",
            content: `<p>La formula di Taylor permette di studiare localmente una funzione e di approssimarne i valori. Se $f$ è derivabile $n$ volte in un intorno di $x_0$, allora:</p><p>$$f(x)=P_n(x)+o((x-x_0)^n)\\qquad\\text{per }x\\to x_0.$$</p><p>Il polinomio di Taylor centrato in $x_0$ è:</p><p>$$P_n(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k.$$</p><p>È <strong>l'unico polinomio di grado al più $n$</strong> che soddisfa:</p><p>$$P_n^{(k)}(x_0)=f^{(k)}(x_0),\\qquad k=0,1,\\dots,n.$$</p>`,
            formulas: [
                {
                    label: "Formula di Taylor con resto di Peano",
                    latex: "f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+o((x-x_0)^n),\\qquad x\\to x_0"
                }
            ]
        },
        {
            id: "s34-seconda-derivata",
            type: "alert_box",
            title: "Minimo relativo e convessità: attenzione alle ipotesi",
            icon: "⚠️",
            content: `<p>Il criterio già visto afferma che, se $f'(x_0)=0$ e $f''(x_0)\\gt 0$, allora $x_0$ è un punto di minimo relativo.</p><p><strong>Da $f''(x_0)\\gt 0$ non segue, in generale, che $f$ sia convessa in un intorno di $x_0$.</strong> Questa conclusione vale se $f''$ è continua in $x_0$.</p><p>La conclusione sul minimo si ottiene comunque studiando il segno di $f(x)-f(x_0)$ con Taylor. Il criterio delle derivate successive generalizza questo ragionamento.</p>`
        },
        {
            id: "s34-termine-principale",
            type: "section",
            title: "La prima derivata non nulla determina il segno",
            icon: "🔬",
            content: `<p>Supponiamo che $f$ soddisfi le ipotesi di Taylor e che esista un intero $n\\ge 2$ tale che:</p><p>$$f'(x_0)=f''(x_0)=\\dots=f^{(n-1)}(x_0)=0,\\qquad f^{(n)}(x_0)\\neq 0.$$</p><p>Poiché $f'(x_0)=0$, il punto $x_0$ è <strong>critico o stazionario</strong>. Vogliamo stabilire se sia un massimo, un minimo o nessuno dei due.</p>`,
            subsections: [
                {
                    subtitle: "Semplificazione del polinomio di Taylor",
                    content: `<p>I termini contenenti le derivate dalla prima alla $(n-1)$-esima si annullano:</p><p>$$\\begin{aligned}P_n(x)&=f(x_0)+\\frac{f'(x_0)}{1!}(x-x_0)+\\dots+\\frac{f^{(n-1)}(x_0)}{(n-1)!}(x-x_0)^{n-1}+\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n\\\\&=f(x_0)+\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n.\\end{aligned}$$</p><p>La formula di Taylor diventa:</p><p>$$f(x)=f(x_0)+\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+o((x-x_0)^n).$$</p><p>Quindi:</p><p>$$f(x)-f(x_0)=\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+o((x-x_0)^n).$$</p>`
                },
                {
                    subtitle: "Raccoglimento del termine principale",
                    content: `<p>Per $x\\to x_0$, il resto è trascurabile rispetto al termine principale. Raccogliendo:</p><p>$$f(x)-f(x_0)=\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n\\left(1+\\frac{o((x-x_0)^n)}{\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n}\\right).$$</p><p>La frazione nella parentesi tende a zero per definizione di o-piccolo, quindi <strong>la parentesi tende a $1$ ed è positiva in un intorno forato di $x_0$</strong>. Il raccoglimento è lecito per $x\\neq x_0$ sufficientemente vicino a $x_0$.</p><p>Ne segue:</p><p>$$\\text{segno}(f(x)-f(x_0))=\\text{segno}\\left(\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n\\right).$$</p><p>Poiché $n!\\gt 0$, restano da considerare il segno di $f^{(n)}(x_0)$ e la parità di $n$.</p>`
                }
            ]
        },
        {
            id: "s34-criterio-derivate",
            type: "section",
            title: "Criterio delle derivate successive",
            icon: "📌",
            content: `<p>Sia $f$ derivabile $n$ volte in un intorno di $x_0$. Sia $n\\ge 2$ il primo intero tale che $f^{(n)}(x_0)\\neq 0$, mentre $f^{(k)}(x_0)=0$ per $1\\le k\\lt n$.</p><ul><li><strong>Se $n$ è pari</strong> e $f^{(n)}(x_0)\\gt 0$, allora $x_0$ è un <strong>minimo relativo</strong>.</li><li><strong>Se $n$ è pari</strong> e $f^{(n)}(x_0)\\lt 0$, allora $x_0$ è un <strong>massimo relativo</strong>.</li><li><strong>Se $n$ è dispari</strong>, allora $x_0$ <strong>non è né un massimo né un minimo relativo</strong>: nelle ipotesi date è un flesso a tangente orizzontale.</li></ul>`,
            subsections: [
                {
                    subtitle: "Dimostrazione: n pari",
                    content: `<p>Il termine $(x-x_0)^n$ è non negativo. Il segno di $f(x)-f(x_0)$ concorda quindi con quello di $f^{(n)}(x_0)$.</p><ul><li>Se $f^{(n)}(x_0)\\gt 0$, allora $f(x)-f(x_0)\\ge 0$ in un intorno di $x_0$: dunque $f(x)\\ge f(x_0)$ e $x_0$ è un minimo relativo.</li><li>Se $f^{(n)}(x_0)\\lt 0$, allora $f(x)-f(x_0)\\le 0$ in un intorno di $x_0$: dunque $f(x)\\le f(x_0)$ e $x_0$ è un massimo relativo.</li></ul>`
                },
                {
                    subtitle: "Dimostrazione: n dispari",
                    content: `<p>Il termine $(x-x_0)^n$ cambia segno passando da $x\\lt x_0$ a $x\\gt x_0$. Anche $f(x)-f(x_0)$ cambia quindi segno in ogni intorno di $x_0$: il punto non può essere né un massimo né un minimo relativo.</p><p><strong>Punto chiave:</strong> questa analisi del segno dimostra l'assenza di estremi. La tangente è orizzontale perché $f'(x_0)=0$; la conclusione sul flesso è riferita alle ipotesi del criterio e non va dedotta dalla sola assenza di estremi.</p>`
                }
            ]
        },
        {
            id: "s34-esempio-x56",
            type: "section",
            title: "Esempio: il punto stazionario di x⁵⁶",
            icon: "✏️",
            content: `<p>Consideriamo $f(x)=x^{56}$ e studiamo il punto critico $x_0=0$. Le prime derivate danno:</p><p>$$f'(x)=56x^{55}\\Rightarrow f'(0)=0.$$</p><p>$$f''(x)=56\\cdot 55x^{54}\\Rightarrow f''(0)=0.$$</p><p>In generale, $f^{(k)}(0)=0$ per ogni $k\\lt 56$. La prima derivata non nulla è la cinquantaseiesima:</p><p>$$f^{(56)}(x)=56!\\Rightarrow f^{(56)}(0)=56!\\gt 0.$$</p><p>Poiché $n=56$ è pari e la derivata è positiva, <strong>$0$ è un punto di minimo relativo</strong>. Il risultato è coerente con il grafico di $y=x^{56}$, che ha in $0$ un minimo assoluto.</p>`
        },
        {
            id: "s34-criterio-inconcludente",
            type: "alert_box",
            title: "Se tutte le derivate calcolate sono nulle",
            icon: "⚠️",
            content: `<p>Se anche $f^{(n)}(x_0)=0$, il criterio <strong>non permette di concludere</strong>. Taylor dà soltanto:</p><p>$$f(x)-f(x_0)=o((x-x_0)^n).$$</p><p>Questa informazione è troppo debole per determinare il segno della differenza. Si possono calcolare ulteriori derivate cercandone una non nulla, ma <strong>una derivata non nulla nel punto può non esistere</strong>.</p><p>Per $f(x)=e^{-1/x^2}$, con $f(0)=0$, tutte le derivate in $0$ sono nulle. Il criterio non è applicabile, eppure $0$ è un punto di minimo: lo si verifica studiando direttamente il segno di $f(x)-f(0)$.</p>`
        },
        {
            id: "s34-lagrange-collegamento",
            type: "section",
            title: "Dall'errore qualitativo al resto di Lagrange",
            icon: "📏",
            content: `<p>Il resto di Peano descrive qualitativamente l'errore: è un infinitesimo di ordine superiore. Per il calcolo approssimato può servire una <strong>stima quantitativa</strong>.</p>`,
            subsections: [
                {
                    subtitle: "Collegamento con il Teorema di Lagrange",
                    content: `<p>Il Teorema di Lagrange, o del valor medio, afferma che, se $f$ è continua su $[x_0,x]$ e derivabile su $(x_0,x)$, esiste $c\\in(x_0,x)$ tale che:</p><p>$$\\frac{f(x)-f(x_0)}{x-x_0}=f'(c)\\Rightarrow f(x)-f(x_0)=f'(c)(x-x_0).$$</p><p>Possiamo riscrivere:</p><p>$$f(x)=f(x_0)+f'(c)(x-x_0).$$</p><p>Il polinomio di Taylor di ordine zero è $P_0(x)=f(x_0)$. Il termine $f'(c)(x-x_0)$ è quindi il resto, espresso esattamente mediante la derivata prima in un punto intermedio. Generalizzando questa idea si ottiene il resto di Lagrange per ordini superiori.</p>`
                }
            ]
        },
        {
            id: "s34-taylor-lagrange",
            type: "section",
            title: "Formula di Taylor con resto di Lagrange",
            icon: "📐",
            content: `<p><strong>Teorema.</strong> Sia $f$ derivabile $n+1$ volte in un intervallo $I$ e sia $x_0\\in I$. Per ogni $x\\in I$ esiste un punto $c$ compreso tra $x_0$ e $x$ tale che:</p><p>$$f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}.$$</p>`,
            formulas: [
                {
                    label: "Taylor con resto di Lagrange",
                    latex: "f(x)=P_n(x)+\\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}"
                }
            ]
        },
        {
            id: "s34-resto-stima",
            type: "note_box",
            title: "Resto di Lagrange e stima operativa dell'errore",
            icon: "📌",
            content: `<p><strong>Definizione.</strong> Il termine:</p><p>$$R_n(x)=\\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$$</p><p>si chiama <strong>resto di Lagrange</strong>.</p><p><strong>Stima dell'errore.</strong> Se $|f^{(n+1)}(t)|\\le M$ per ogni $t$ compreso tra $x_0$ e $x$, allora:</p><p>$$|f(x)-P_n(x)|\\le\\frac{M}{(n+1)!}|x-x_0|^{n+1}.$$</p><p>Infatti:</p><p>$$|R_n(x)|=\\left|\\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}\\right|\\le\\frac{M}{(n+1)!}|x-x_0|^{n+1}.$$</p><p>A differenza del resto di Peano, questa forma permette di ottenere una stima quantitativa dell'errore.</p>`,
            formulas: [
                {
                    label: "Resto di Lagrange",
                    latex: "R_n(x)=\\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}"
                },
                {
                    label: "Stima con maggiorante della derivata",
                    latex: "|f(x)-P_n(x)|\\le\\frac{M}{(n+1)!}|x-x_0|^{n+1},\\qquad |f^{(n+1)}(t)|\\le M"
                }
            ]
        },
        {
            id: "s34-maggiorante-segmento",
            type: "note_box",
            title: "Come scegliere M e trattare entrambi i lati di x₀",
            icon: "🔎",
            content: `<p>Una condizione sufficiente per applicare Taylor con resto di Lagrange e ottenere un maggiorante finito è che $f$ sia di classe $C^{n+1}$ sul segmento tra $x_0$ e $x$.</p><p>Ponendo:</p><p>$$I=[\\min(x_0,x),\\max(x_0,x)],$$</p><p>possiamo scegliere:</p><p>$$M=\\sup_{t\\in I}|f^{(n+1)}(t)|.$$</p><p>Questo valore è finito per la continuità della derivata sul segmento compatto $I$. Si può usare anche qualsiasi altro maggiorante finito di $|f^{(n+1)}|$ su $I$.</p><p>Per $x\\neq x_0$, il punto $c$ è <strong>interno al segmento</strong>. La stima vale sia per $x\\gt x_0$ sia per $x\\lt x_0$; per $x=x_0$ il resto è nullo.</p>`
        },
        {
            id: "s34-approssimazione-e",
            type: "section",
            title: "Esempio: approssimare e con un errore controllato",
            icon: "🧮",
            content: `<p>Consideriamo $f(x)=e^x$ e il centro $x_0=0$. Poiché $f^{(k)}(x)=e^x$ per ogni $k$:</p><p>$$e^x=1+x+\\frac{x^2}{2!}+\\dots+\\frac{x^n}{n!}+\\frac{e^c}{(n+1)!}x^{n+1},$$</p><p>con $c$ compreso tra $0$ e $x$. Per $x=1$:</p><p>$$e=\\sum_{k=0}^{n}\\frac{1}{k!}+\\frac{e^c}{(n+1)!},\\qquad 0\\lt c\\lt 1.$$</p><p>Poiché $e^c\\lt e\\lt 3$, l'errore è minore di $3/(n+1)!$. Scegliendo $n=6$, l'errore è inferiore a:</p><p>$$\\frac{3}{5040}\\lt 10^{-3}.$$</p><p>Il sup di $e^t$ su $[0,1]$ è $e^1=e$. Sapendo che $e\\lt 3$, abbiamo usato il maggiorante <strong>$M=3$</strong>.</p>`
        },
        {
            id: "s34-irrazionalita-e",
            type: "section",
            title: "Dimostrazione dell'irrazionalità del numero di Nepero",
            icon: "🧠",
            content: `<p><strong>Teorema.</strong> Il numero di Nepero $e$ è irrazionale.</p><p>La dimostrazione usa Taylor con resto di Lagrange e procede <strong>per assurdo</strong>.</p>`,
            subsections: [
                {
                    subtitle: "1. Ipotesi di razionalità e scelta dell'ordine",
                    content: `<p>Supponiamo che esistano due interi positivi $m,n$ tali che:</p><p>$$e=\\frac{m}{n}.$$</p><p>Possiamo assumere $n\\ge 3$: se il denominatore fosse minore di $3$, basterebbe moltiplicare numeratore e denominatore per uno stesso intero positivo sufficientemente grande. <strong>Non serve che la frazione sia ridotta ai minimi termini.</strong> Indichiamo ancora con $m,n$ i nuovi numeratore e denominatore.</p><p>Applichiamo Taylor a $f(x)=e^x$, centrato in $0$ e calcolato in $1$, scegliendo come ordine proprio il denominatore $n$:</p><p>$$e=e^1=\\sum_{k=0}^{n}\\frac{f^{(k)}(0)}{k!}(1-0)^k+R_n(1).$$</p><p>Poiché $f^{(k)}(x)=e^x$, si ha $f^{(k)}(0)=e^0=1$. Inoltre:</p><p>$$R_n(1)=\\frac{f^{(n+1)}(c)}{(n+1)!}(1-0)^{n+1}=\\frac{e^c}{(n+1)!},\\qquad 0\\lt c\\lt 1.$$</p><p>Quindi:</p><p>$$e=\\sum_{k=0}^{n}\\frac{1}{k!}+\\frac{e^c}{(n+1)!}.$$</p><p>Usando l'ipotesi per assurdo:</p><p>$$\\frac{m}{n}=\\sum_{k=0}^{n}\\frac{1}{k!}+\\frac{e^c}{(n+1)!}.$$</p>`
                },
                {
                    subtitle: "2. Il passaggio cruciale: moltiplicare per n!",
                    content: `<p>Moltiplichiamo entrambi i membri per $n!$:</p><p>$$n!\\cdot\\frac{m}{n}=n!\\sum_{k=0}^{n}\\frac{1}{k!}+n!\\frac{e^c}{(n+1)!}.$$</p><p><strong>Termine di sinistra:</strong></p><p>$$n!\\cdot\\frac{m}{n}=(n\\cdot(n-1)\\cdot\\dots\\cdot1)\\cdot\\frac{m}{n}=m\\cdot(n-1)!.$$</p><p>È un intero perché è il prodotto di due interi.</p><p><strong>Sommatoria:</strong></p><p>$$n!\\sum_{k=0}^{n}\\frac{1}{k!}=\\sum_{k=0}^{n}\\frac{n!}{k!}.$$</p><p>Per $0\\le k\\le n$, il numero $k!$ divide $n!$. Ogni rapporto $n!/k!$ è intero, quindi anche la somma è intera.</p><p><strong>Resto:</strong></p><p>$$n!\\frac{e^c}{(n+1)!}=n!\\frac{e^c}{(n+1)\\cdot n!}=\\frac{e^c}{n+1}.$$</p><p>L'equazione diventa:</p><p>$$m\\cdot(n-1)!=\\sum_{k=0}^{n}\\frac{n!}{k!}+\\frac{e^c}{n+1}.$$</p><p>Portando la somma a sinistra:</p><p>$$\\underbrace{m\\cdot(n-1)!-\\sum_{k=0}^{n}\\frac{n!}{k!}}_{\\text{Numero intero}}=\\frac{e^c}{n+1}.$$</p><p>Il primo membro è una differenza di interi, dunque un intero.</p>`
                },
                {
                    subtitle: "3. Il resto è strettamente compreso tra zero e uno",
                    content: `<p>Poiché $0\\lt c\\lt 1$ e l'esponenziale è strettamente crescente:</p><p>$$e^0\\lt e^c\\lt e^1\\Rightarrow 1\\lt e^c\\lt e.$$</p><p>Sappiamo inoltre che $e\\lt 3$, quindi $1\\lt e^c\\lt 3$. Dividendo per $n+1\\gt 0$:</p><p>$$\\frac{1}{n+1}\\lt\\frac{e^c}{n+1}\\lt\\frac{3}{n+1}.$$</p><p>Avendo scelto $n\\ge 3$, si ha $n+1\\ge 4$ e:</p><p>$$\\frac{3}{n+1}\\le\\frac34\\lt 1.$$</p><p>Di conseguenza:</p><p>$$0\\lt\\frac{e^c}{n+1}\\lt 1.$$</p><p>L'equazione ottenuta imporrebbe:</p><p>$$\\text{Intero}=\\text{Numero in }(0,1).$$</p><p>È impossibile: <strong>nessun intero è strettamente compreso tra zero e uno</strong>. L'ipotesi che $e$ sia razionale porta a una contraddizione, dunque $e$ è irrazionale.</p>`
                }
            ]
        },
        {
            id: "s34-esercizi-taylor",
            type: "section",
            title: "Sviluppi di funzioni composte e calcolo di limiti",
            icon: "✏️",
            content: `<p>Applichiamo gli sviluppi di Taylor a funzioni composte e limiti. <strong>Tutti gli sviluppi e gli o-piccolo dei due esercizi svolti seguenti si riferiscono a $x\\to 0$</strong>; quelli nella variabile ausiliaria $y$ si intendono per $y\\to 0$.</p>`
        },
        {
            id: "s34-svolto-funzione-composta",
            type: "esercizio_svolto",
            title: "Esercizio svolto — Sviluppo di una funzione composta",
            icon: "✎",
            source: "docente",
            content: `<p>Sviluppare all'ordine $6$, in $x_0=0$, la funzione:</p><p>$$f(x)=\\frac{1}{1+x\\sin x}.$$</p>`,
            steps: [
                `<p><strong>1. Analisi della funzione.</strong> Scriviamo $f(x)=g(y(x))$, con:</p><p>$$g(y)=\\frac{1}{1+y},\\qquad y(x)=x\\sin x.$$</p>`,
                `<p><strong>2. Ordine di sviluppo necessario.</strong> L'argomento inizia con $x\\cdot x=x^2$:</p><p>$$y(x)=x\\sin x\\sim x^2.$$</p><p>I termini dello sviluppo esterno sono $y,y^2,y^3,\\dots$. Per arrivare a $x^6$ basta il termine $y^3$, perché $(x^2)^3=x^6$. Sviluppiamo quindi $g$ fino all'ordine $3$:</p><p>$$\\frac{1}{1+y}=1-y+y^2-y^3+o(y^3).$$</p>`,
                `<p><strong>3. Sviluppo dell'argomento.</strong> Servono gli sviluppi di $y$, $y^2$ e $y^3$ fino a $x^6$. Sviluppiamo il seno fino all'ordine $5$, perché poi moltiplichiamo per $x$:</p><p>$$\\sin x=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}+o(x^5)=x-\\frac{x^3}{6}+\\frac{x^5}{120}+o(x^5).$$</p><p>Il resto diventa $x\\,o(x^5)=o(x^6)$. Quindi:</p><p>$$y(x)=x\\sin x=x^2-\\frac{x^4}{6}+\\frac{x^6}{120}+o(x^6).$$</p>`,
                `<p><strong>4. Potenze dell'argomento.</strong></p><p>$$\\begin{aligned}y^2&=\\left(x^2-\\frac{x^4}{6}+\\frac{x^6}{120}+o(x^6)\\right)^2\\\\&=(x^2)^2+2(x^2)\\left(-\\frac{x^4}{6}\\right)+o(x^6)\\\\&=x^4-\\frac{x^6}{3}+o(x^6),\\\\y^3&=\\left(x^2-\\frac{x^4}{6}+\\frac{x^6}{120}+o(x^6)\\right)^3\\\\&=x^6+o(x^6).\\end{aligned}$$</p><p>Nel quadrato gli altri prodotti tra termini espliciti hanno grado almeno $8$; nel cubo ogni prodotto diverso da $(x^2)^3$ ha grado almeno $8$. Anche i contributi dei resti sono $o(x^6)$.</p>`,
                `<p><strong>5. Giustificazione del resto della composizione.</strong> Si ha:</p><p>$$\\frac{y(x)}{x^2}\\longrightarrow 1,\\qquad\\frac{y(x)^3}{x^6}\\longrightarrow 1.$$</p><p>Se $r(y)=o(y^3)$, allora:</p><p>$$\\frac{r(y(x))}{x^6}=\\frac{r(y(x))}{y(x)^3}\\frac{y(x)^3}{x^6}\\longrightarrow 0\\cdot1=0.$$</p><p>Il rapporto è ben definito per $x\\neq 0$ sufficientemente vicino a zero, perché $y(x)/x^2\\to1$. Dunque $r(y(x))=o(x^6)$ e:</p><p>$$f(x)=1-y(x)+y(x)^2-y(x)^3+o(x^6).$$</p><p>Sostituendo e raccogliendo tutti i resti in un unico $o(x^6)$:</p><p>$$\\begin{aligned}f(x)&=1\\\\&\\quad-\\left(x^2-\\frac{x^4}{6}+\\frac{x^6}{120}\\right)\\\\&\\quad+\\left(x^4-\\frac{x^6}{3}\\right)\\\\&\\quad-x^6+o(x^6).\\end{aligned}$$</p><p>Raccogliamo i coefficienti:</p><ul><li>Termine costante: $1$.</li><li>Coefficiente di $x^2$: $-1$.</li><li>Coefficiente di $x^4$: $\\frac16+1=\\frac76$.</li><li>Coefficiente di $x^6$: $-\\frac1{120}-\\frac13-1=\\frac{-1-40-120}{120}=-\\frac{161}{120}$.</li></ul>`,
                `<p><strong>6. Risultato.</strong></p><p>$$\\frac{1}{1+x\\sin x}=1-x^2+\\frac76x^4-\\frac{161}{120}x^6+o(x^6).$$</p>`
            ]
        },
        {
            id: "s34-svolto-limite",
            type: "esercizio_svolto",
            title: "Esercizio svolto — Calcolo di limiti con Taylor",
            icon: "✎",
            source: "docente",
            content: `<p>Calcolare:</p><p>$$\\lim_{x\\to0}\\frac{e^{x^2}-\\cos x-\\frac32x^2}{x^4}.$$</p>`,
            steps: [
                `<p><strong>1. Forma indeterminata.</strong> Per $x\\to0$, il numeratore tende a $e^0-\\cos0-0=1-1=0$ e il denominatore tende a zero. La forma è $0/0$.</p>`,
                `<p><strong>2. Scelta dell'ordine.</strong> Il denominatore $x^4$ suggerisce di sviluppare il numeratore fino all'ordine $4$, controllando le cancellazioni.</p><ul><li>Se il primo termine non nullo fosse $ax^k$, con $a\\neq0$ e $k\\lt4$, il rapporto si comporterebbe come $ax^{k-4}$. Bisognerebbe studiarne il segno e i limiti laterali: il limite potrebbe essere $+\\infty$, $-\\infty$ oppure non esistere bilateralmente.</li><li>Se il numeratore fosse $o(x^4)$, il limite sarebbe zero.</li><li>Se il primo termine non nullo fosse $ax^4$, il limite sarebbe $a$.</li></ul>`,
                `<p><strong>3. Sviluppi del numeratore.</strong> Usiamo $e^y=1+y+\\frac{y^2}{2!}+o(y^2)$ con $y=x^2$:</p><p>$$e^{x^2}=1+x^2+\\frac{(x^2)^2}{2}+o((x^2)^2)=1+x^2+\\frac{x^4}{2}+o(x^4).$$</p><p>Per il coseno:</p><p>$$\\cos x=1-\\frac{x^2}{2!}+\\frac{x^4}{4!}+o(x^4)=1-\\frac{x^2}{2}+\\frac{x^4}{24}+o(x^4).$$</p>`,
                `<p><strong>4. Sostituzione.</strong></p><p>$$\\begin{aligned}\\text{Num}&=\\left(1+x^2+\\frac{x^4}{2}+o(x^4)\\right)-\\left(1-\\frac{x^2}{2}+\\frac{x^4}{24}+o(x^4)\\right)-\\frac32x^2\\\\&=(1-1)+\\left(1+\\frac12-\\frac32\\right)x^2+\\left(\\frac12-\\frac1{24}\\right)x^4+o(x^4).\\end{aligned}$$</p><p>La differenza dei due resti $o(x^4)$ è ancora $o(x^4)$.</p>`,
                `<p><strong>5. Semplificazione dei coefficienti.</strong></p><ul><li>Termine costante: $1-1=0$.</li><li>Coefficiente di $x^2$: $1+\\frac12-\\frac32=\\frac32-\\frac32=0$.</li><li>Coefficiente di $x^4$: $\\frac12-\\frac1{24}=\\frac{12-1}{24}=\\frac{11}{24}$.</li></ul><p>Non compaiono termini in $x$ o in $x^3$. Quindi:</p><p>$$\\text{Num}=\\frac{11}{24}x^4+o(x^4).$$</p>`,
                `<p><strong>6. Calcolo del limite.</strong></p><p>$$\\lim_{x\\to0}\\frac{\\frac{11}{24}x^4+o(x^4)}{x^4}=\\lim_{x\\to0}\\left(\\frac{11}{24}+\\frac{o(x^4)}{x^4}\\right).$$</p><p>Per definizione di o-piccolo:</p><p>$$\\lim_{x\\to0}\\frac{o(x^4)}{x^4}=0.$$</p><p>Il limite richiesto è quindi:</p><p>$$\\frac{11}{24}.$$</p>`
            ]
        },
        {
            id: "s34-integrazione-esercizi",
            type: "integrazione_box",
            title: "Integrazione — non detto dal docente",
            content: `<p><strong>Esercizi proposti.</strong> Esercizi sui contenuti di questa lezione, generati dal verificatore e non svolti dal docente. Le soluzioni sono nel box sotto ogni traccia.</p>`
        },
        {
            id: "s34-teoria-1",
            type: "esercizio",
            title: "Teoria 1",
            kind: "teoria",
            source: "integrazione",
            content: `<p>Enuncia la formula di Taylor con resto di Peano e quella con resto di Lagrange per una funzione $f$ centrata in $x_0$, precisando le ipotesi. Spiega che tipo di informazione sull'errore $f(x)-P_n(x)$ fornisce ciascuna delle due.</p>`,
            solution: `<p>Sia:</p><p>$$P_n(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$$</p><p>il polinomio di Taylor di grado al più $n$ centrato in $x_0$.</p><p><strong>1. Resto di Peano.</strong> Se $f$ è derivabile $n$ volte in un intorno di $x_0$, allora:</p><p>$$f(x)=P_n(x)+o((x-x_0)^n),\\qquad x\\to x_0.$$</p><p>L'informazione è qualitativa: l'errore è un infinitesimo di ordine superiore a $n$, cioè:</p><p>$$\\lim_{x\\to x_0}\\frac{f(x)-P_n(x)}{(x-x_0)^n}=0.$$</p><p>È adatto al calcolo dei limiti e allo studio locale, come lo studio del segno di $f(x)-f(x_0)$ e il criterio delle derivate successive. <strong>Non fornisce una stima dell'errore per un $x$ fissato.</strong></p><p><strong>2. Resto di Lagrange.</strong> Se $f$ è derivabile $n+1$ volte in un intervallo $I$ e $x_0\\in I$, per ogni $x\\in I$ esiste $c$ compreso tra $x_0$ e $x$ tale che:</p><p>$$f(x)=P_n(x)+\\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}.$$</p><p>L'informazione è quantitativa: il resto è espresso in forma esatta. Se $|f^{(n+1)}(t)|\\le M$ per ogni $t$ compreso tra $x_0$ e $x$, allora:</p><p>$$|f(x)-P_n(x)|\\le\\frac{M}{(n+1)!}|x-x_0|^{n+1}.$$</p><p>Questa stima si usa nel calcolo approssimato. Richiede un'ipotesi di derivabilità più forte, $n+1$ volte su tutto l'intervallo, e il punto $c$ non è noto esplicitamente.</p><p>Per $n=0$ si ritrova il teorema del valor medio:</p><p>$$f(x)=f(x_0)+f'(c)(x-x_0).$$</p>`
        },
        {
            id: "s34-teoria-2",
            type: "esercizio",
            title: "Teoria 2",
            kind: "teoria",
            source: "integrazione",
            content: `<p>Enunciare la formula di Taylor con resto di Lagrange, indicando ipotesi sufficienti e spiegando come ottenere una stima dell'errore valida anche per $x\\lt x_0$.</p>`,
            solution: `<p>Sia $n\\ge0$ intero e sia $f$ di classe $C^{n+1}$ in un intorno del segmento:</p><p>$$I=[\\min(x_0,x),\\max(x_0,x)].$$</p><p>Per $x\\neq x_0$ esiste $c$ interno a $I$ tale che:</p><p>$$f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}.$$</p><p>La continuità di $f^{(n+1)}$ sul compatto $I$ garantisce che:</p><p>$$M=\\max_{t\\in I}|f^{(n+1)}(t)|$$</p><p>sia finito. Quindi:</p><p>$$|R_n(x)|\\le\\frac{M}{(n+1)!}|x-x_0|^{n+1}.$$</p><p>Il valore assoluto rende la stima valida da entrambi i lati di $x_0$. Per $x=x_0$ il resto è nullo.</p>`
        },
        {
            id: "s34-teoria-3",
            type: "esercizio",
            title: "Teoria 3",
            kind: "teoria",
            source: "integrazione",
            content: `<p>Enuncia il criterio delle derivate successive e dimostralo nel caso in cui $n$ sia pari.</p>`,
            solution: `<p><strong>Enunciato.</strong> Sia $f$ derivabile $n$ volte in un intorno di $x_0$ e sia $n\\ge2$ il primo intero con $f^{(n)}(x_0)\\neq0$, mentre $f^{(k)}(x_0)=0$ per $1\\le k\\lt n$.</p><ul><li>Se $n$ è pari, $x_0$ è un minimo relativo quando $f^{(n)}(x_0)\\gt0$ e un massimo relativo quando $f^{(n)}(x_0)\\lt0$.</li><li>Se $n$ è dispari, $x_0$ non è né massimo né minimo relativo; nelle ipotesi del criterio è un flesso a tangente orizzontale.</li></ul><p><strong>Dimostrazione per $n$ pari.</strong> Poiché le derivate di ordine $1,\\dots,n-1$ in $x_0$ sono nulle, Taylor con resto di Peano dà:</p><p>$$f(x)-f(x_0)=\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+o((x-x_0)^n),\\qquad x\\to x_0.$$</p><p>Per $x\\neq x_0$, raccogliamo il termine principale:</p><p>$$f(x)-f(x_0)=\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n\\big(1+\\varepsilon(x)\\big),$$</p><p>dove:</p><p>$$\\varepsilon(x)=\\frac{o((x-x_0)^n)}{\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n}\\to0.$$</p><p>Esiste quindi $\\delta\\gt0$ tale che $|\\varepsilon(x)|\\lt\\frac12$, e dunque $1+\\varepsilon(x)\\gt0$, per $0\\lt|x-x_0|\\lt\\delta$.</p><p>Poiché $n$ è pari, $(x-x_0)^n\\gt0$ per $x\\neq x_0$, e $n!\\gt0$. Il segno di $f(x)-f(x_0)$ coincide con quello di $f^{(n)}(x_0)$ nell'intorno forato.</p><ul><li>Se $f^{(n)}(x_0)\\gt0$, allora $f(x)\\gt f(x_0)$ per $0\\lt|x-x_0|\\lt\\delta$: $x_0$ è un minimo relativo stretto.</li><li>Se $f^{(n)}(x_0)\\lt0$, allora $f(x)\\lt f(x_0)$ nello stesso intorno forato: $x_0$ è un massimo relativo stretto.</li></ul>`
        },
        {
            id: "s34-teoria-4",
            type: "esercizio",
            title: "Teoria 4",
            kind: "teoria",
            source: "integrazione",
            content: `<p>Siano $y(x)=x\\sin x$ e $r(y)=o(y^3)$ per $y\\to0$. Dimostrare che $r(y(x))=o(x^6)$ e spiegare perché lo sviluppo di $(1+y)^{-1}$ fino al termine $y^3$ basta per ottenere quello di $(1+x\\sin x)^{-1}$ all'ordine $6$.</p>`,
            solution: `<p>Poiché $\\sin x/x\\to1$, si ha $y(x)/x^2\\to1$. Quindi $y(x)\\to0$ e $y(x)\\neq0$ per $x\\neq0$ sufficientemente vicino a zero.</p><p>Pertanto:</p><p>$$\\frac{r(y(x))}{x^6}=\\frac{r(y(x))}{y(x)^3}\\frac{y(x)^3}{x^6}\\to0\\cdot1=0.$$</p><p>Questo dimostra che $r(y(x))=o(x^6)$. Sostituendo $y=y(x)$ in:</p><p>$$\\frac{1}{1+y}=1-y+y^2-y^3+o(y^3),$$</p><p>si ottiene:</p><p>$$\\frac{1}{1+x\\sin x}=1-y(x)+y(x)^2-y(x)^3+o(x^6).$$</p><p>Per calcolare il polinomio finale basta sviluppare ciascuna delle tre potenze fino all'ordine $6$.</p>`
        },
        {
            id: "s34-scritto-1",
            type: "esercizio",
            title: "Scritto 1",
            kind: "scritto",
            source: "integrazione",
            content: `<p>Determina la natura del punto stazionario $x_0=0$ della funzione:</p><p>$$f(x)=\\cos x-1+\\frac{x^2}{2},$$</p><p>usando il criterio delle derivate successive.</p>`,
            solution: `<p>Calcoliamo le derivate successive in zero:</p><p>$$f'(x)=-\\sin x+x\\Rightarrow f'(0)=0.$$</p><p>$$f''(x)=-\\cos x+1\\Rightarrow f''(0)=0.$$</p><p>$$f'''(x)=\\sin x\\Rightarrow f'''(0)=0.$$</p><p>$$f^{(4)}(x)=\\cos x\\Rightarrow f^{(4)}(0)=1\\neq0.$$</p><p>La prima derivata non nulla è di ordine $n=4$, pari, e $f^{(4)}(0)=1\\gt0$. Quindi <strong>$0$ è un minimo relativo stretto</strong>.</p><p><strong>Verifica con Taylor.</strong> Da:</p><p>$$\\cos x=1-\\frac{x^2}{2}+\\frac{x^4}{24}+o(x^4)$$</p><p>segue:</p><p>$$f(x)=\\frac{x^4}{24}+o(x^4).$$</p><p>Poiché $f(0)=0$:</p><p>$$f(x)-f(0)=\\frac{x^4}{24}\\big(1+o(1)\\big)\\gt0$$</p><p>per $x\\neq0$ abbastanza piccolo. Dunque $f(x)\\gt f(0)$ in un intorno forato di zero, confermando il minimo relativo stretto. I coefficienti sono coerenti:</p><p>$$\\frac{f^{(4)}(0)}{4!}=\\frac1{24}.$$</p>`
        },
        {
            id: "s34-scritto-2",
            type: "esercizio",
            title: "Scritto 2",
            kind: "scritto",
            source: "integrazione",
            content: `<p>Approssimare $e$ mediante:</p><p>$$P_n(1)=\\sum_{k=0}^{n}\\frac1{k!}.$$</p><p>Usando il maggiorante $M=3$ nel resto di Lagrange, determinare il minimo ordine $n$ per cui la stima garantisce un errore assoluto minore di $10^{-3}$ e calcolare l'approssimazione corrispondente.</p>`,
            solution: `<p>La stima di Lagrange dà:</p><p>$$|e-P_n(1)|\\le\\frac3{(n+1)!}.$$</p><p>Per $n=5$:</p><p>$$\\frac3{6!}=\\frac1{240}\\gt\\frac1{1000}.$$</p><p>Per tutti gli ordini inferiori il maggiorante è almeno altrettanto grande. Per $n=6$, invece:</p><p>$$\\frac3{7!}=\\frac1{1680}\\lt\\frac1{1000}.$$</p><p>Il <strong>minimo ordine certificato da questa stima è $n=6$</strong>. L'approssimazione è:</p><p>$$P_6(1)=1+1+\\frac12+\\frac16+\\frac1{24}+\\frac1{120}+\\frac1{720}=\\frac{1957}{720},$$</p><p>con:</p><p>$$\\left|e-\\frac{1957}{720}\\right|\\le\\frac1{1680}\\lt10^{-3}.$$</p>`
        },
        {
            id: "s34-scritto-3",
            type: "esercizio",
            title: "Scritto 3",
            kind: "scritto",
            source: "integrazione",
            content: `<p>Determina per quali valori del parametro reale $a$ il punto $x_0=0$ è un minimo relativo per:</p><p>$$f(x)=e^{x^2}-1-a\\ln(1+x^2).$$</p>`,
            solution: `<p>La funzione è definita per ogni $x\\in\\mathbb{R}$, perché $1+x^2\\gt0$, ed è derivabile infinite volte. Inoltre $f(0)=1-1-a\\ln1=0$ e $f$ è pari: dunque $f'(0)=0$ e zero è stazionario per ogni $a$.</p><p>Usiamo gli sviluppi in zero fino all'ordine $4$:</p><p>$$e^{x^2}-1=x^2+\\frac{x^4}{2}+o(x^4),\\qquad\\ln(1+x^2)=x^2-\\frac{x^4}{2}+o(x^4).$$</p><p>Quindi:</p><p>$$f(x)=(1-a)x^2+\\frac{1+a}{2}x^4+o(x^4).$$</p><p><strong>Caso $a\\neq1$.</strong> Il primo termine non nullo ha grado $2$:</p><p>$$f(x)-f(0)=(1-a)x^2\\big(1+o(1)\\big).$$</p><p>Si ha:</p><p>$$\\frac{f''(0)}2=1-a,\\qquad f''(0)=2(1-a)\\neq0.$$</p><p>L'ordine $n=2$ è pari: se $a\\lt1$, allora $f''(0)\\gt0$ e zero è un minimo relativo; se $a\\gt1$, allora $f''(0)\\lt0$ e zero è un massimo relativo.</p><p><strong>Caso $a=1$.</strong> Il termine di grado $2$ si annulla e $(1+a)/2=1$. Pertanto:</p><p>$$f(x)=x^4+o(x^4).$$</p><p>Quindi:</p><p>$$f'(0)=f''(0)=f'''(0)=0,\\qquad\\frac{f^{(4)}(0)}{4!}=1,\\qquad f^{(4)}(0)=24\\gt0.$$</p><p>L'ordine $n=4$ è pari e la derivata è positiva: zero è un minimo relativo.</p><p><strong>Conclusione:</strong> $x_0=0$ è un minimo relativo se e solo se $a\\le1$, ed è un massimo relativo per $a\\gt1$.</p>`
        },
        {
            id: "s34-scritto-4",
            type: "esercizio",
            title: "Scritto 4",
            kind: "scritto",
            source: "integrazione",
            content: `<p>Determinare lo sviluppo di Taylor all'ordine $6$, centrato in zero, di:</p><p>$$f(x)=\\frac{1}{1+x^2\\cos x}.$$</p>`,
            solution: `<p>Il denominatore tende a $1$, quindi la funzione è definita in un intorno di zero. Tutti gli sviluppi seguenti valgono per $x\\to0$.</p><p>Ponendo $y=x^2\\cos x$, dallo sviluppo del coseno ricaviamo:</p><p>$$\\begin{aligned}y&=x^2-\\frac{x^4}{2}+\\frac{x^6}{24}+o(x^6),\\\\y^2&=x^4-x^6+o(x^6),\\\\y^3&=x^6+o(x^6).\\end{aligned}$$</p><p>Poiché $y\\sim x^2$, il resto $o(y^3)$ diventa $o(x^6)$. Usando:</p><p>$$\\frac{1}{1+y}=1-y+y^2-y^3+o(y^3),$$</p><p>otteniamo:</p><p>$$\\begin{aligned}f(x)&=1-\\left(x^2-\\frac{x^4}{2}+\\frac{x^6}{24}\\right)+(x^4-x^6)-x^6+o(x^6)\\\\&=1-x^2+\\left(\\frac12+1\\right)x^4+\\left(-\\frac1{24}-1-1\\right)x^6+o(x^6)\\\\&=1-x^2+\\frac32x^4-\\frac{49}{24}x^6+o(x^6).\\end{aligned}$$</p>`
        }
    ],

    oral_cards: [
        {
            type: "formula",
            front: "Qual è la formula di Taylor con resto di Peano e quali ipotesi usa la lezione?",
            back: "Se $f$ è derivabile $n$ volte in un intorno di $x_0$, allora $f(x)=P_n(x)+o((x-x_0)^n)$ per $x\\to x_0$, con $P_n(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$."
        },
        {
            type: "definizione",
            front: "Quale proprietà caratterizza univocamente il polinomio di Taylor?",
            back: "È l'unico polinomio di grado al più $n$ che soddisfa $P_n^{(k)}(x_0)=f^{(k)}(x_0)$ per $k=0,1,\\dots,n$."
        },
        {
            type: "domanda",
            front: "Come si classifica un punto stazionario con il criterio delle derivate successive?",
            back: "Sia $f$ derivabile $n$ volte in un intorno di $x_0$, con $f^{(k)}(x_0)=0$ per $1\\le k\\lt n$ e $f^{(n)}(x_0)\\neq0$. Se $n$ è pari, derivata positiva significa minimo relativo e derivata negativa massimo relativo. Se $n$ è dispari, non ci sono estremi relativi e, nelle ipotesi del criterio, il punto è un flesso a tangente orizzontale."
        },
        {
            type: "dimostrazione",
            front: "Perché il termine principale di Taylor determina il segno di $f(x)-f(x_0)$?",
            back: "Raccogliendo si ottiene $f(x)-f(x_0)=\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n(1+\\varepsilon(x))$, con $\\varepsilon(x)\\to0$. In un intorno forato il fattore $1+\\varepsilon(x)$ è positivo: il segno dipende quindi dal termine principale."
        },
        {
            type: "dimostrazione",
            front: "Dimostra il criterio delle derivate successive nel caso di ordine pari.",
            back: "In un intorno forato, il segno di $f(x)-f(x_0)$ coincide con quello di $\\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$. Per $n$ pari, $(x-x_0)^n\\gt0$ e $n!\\gt0$. Se $f^{(n)}(x_0)\\gt0$, si ha $f(x)\\gt f(x_0)$: minimo stretto. Se la derivata è negativa, si ha $f(x)\\lt f(x_0)$: massimo stretto."
        },
        {
            type: "tranello",
            front: "Da $f''(x_0)\\gt0$ segue che $f$ è convessa in un intorno di $x_0$?",
            back: "Non in generale. Questa conclusione vale se $f''$ è continua in $x_0$. Se inoltre $f'(x_0)=0$, la conclusione di minimo relativo si ottiene comunque studiando $f(x)-f(x_0)$ con Taylor."
        },
        {
            type: "tranello",
            front: "Se tutte le derivate in un punto sono nulle, il punto non può essere un minimo?",
            back: "Può esserlo: il criterio è semplicemente inconcludente. Per $f(x)=e^{-1/x^2}$, con $f(0)=0$, tutte le derivate in zero sono nulle, ma zero è un minimo, come si vede dal segno di $f(x)-f(0)$."
        },
        {
            type: "formula",
            front: "Enuncia Taylor con resto di Lagrange.",
            back: "Se $f$ è derivabile $n+1$ volte in un intervallo $I$ e $x_0\\in I$, allora $f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$, con $c$ compreso tra $x_0$ e $x$. Per $x\\neq x_0$, $c$ è interno al segmento."
        },
        {
            type: "definizione",
            front: "Che cos'è il resto di Lagrange e come si stima?",
            back: "È $R_n(x)=\\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$. Se $|f^{(n+1)}(t)|\\le M$ sul segmento tra $x_0$ e $x$, allora $|R_n(x)|\\le\\frac{M}{(n+1)!}|x-x_0|^{n+1}$."
        },
        {
            type: "domanda",
            front: "Qual è la differenza operativa tra resto di Peano e resto di Lagrange?",
            back: "Peano dà un'informazione qualitativa per $x\\to x_0$, utile per limiti e studio locale. Lagrange esprime esattamente il resto tramite una derivata in un punto intermedio e, con un maggiorante della derivata, permette una stima quantitativa dell'errore."
        },
        {
            type: "domanda",
            front: "Come si ottiene un maggiorante finito per il resto anche quando $x\\lt x_0$?",
            back: "Si considera $I=[\\min(x_0,x),\\max(x_0,x)]$. La continuità di $f^{(n+1)}$ sul compatto permette di scegliere $M=\\sup_{t\\in I}|f^{(n+1)}(t)|$, finito. La stima usa $|x-x_0|^{n+1}$ e vale da entrambi i lati; per $x=x_0$ il resto è nullo."
        },
        {
            type: "domanda",
            front: "Quale formula si ottiene dal resto di Lagrange per $n=0$?",
            back: "Si ottiene $f(x)=f(x_0)+f'(c)(x-x_0)$, cioè la formula del teorema del valor medio, con $P_0(x)=f(x_0)$."
        },
        {
            type: "dimostrazione",
            front: "Qual è il passaggio decisivo nella dimostrazione dell'irrazionalità di e?",
            back: "Supponendo $e=m/n$ con $n\\ge3$, si applica Taylor a $e^x$ in zero fino all'ordine $n$ e si valuta in $1$. Moltiplicando per $n!$ si ottiene $m(n-1)!-\\sum_{k=0}^{n}n!/k!=e^c/(n+1)$. Il primo membro è intero, mentre $0\\lt e^c/(n+1)\\lt1$: assurdo."
        },
        {
            type: "tranello",
            front: "Nella dimostrazione dell'irrazionalità di e, perché si può assumere $n\\ge3$?",
            back: "Se il denominatore fosse minore di $3$, si potrebbero moltiplicare numeratore e denominatore per uno stesso intero positivo abbastanza grande. La frazione non deve essere ridotta ai minimi termini."
        },
        {
            type: "domanda",
            front: "Perché, nello sviluppo di $(1+x\\sin x)^{-1}$ fino all'ordine 6, basta arrivare a $y^3$?",
            back: "Ponendo $y=x\\sin x$, si ha $y\\sim x^2$, quindi $y^3\\sim x^6$. Basta usare $(1+y)^{-1}=1-y+y^2-y^3+o(y^3)$ e sviluppare ciascuna potenza fino all'ordine $6$."
        },
        {
            type: "dimostrazione",
            front: "Come si giustifica che $r(y(x))=o(x^6)$ se $r(y)=o(y^3)$ e $y(x)=x\\sin x$?",
            back: "Poiché $y(x)/x^2\\to1$, anche $y(x)^3/x^6\\to1$ e $y(x)\\neq0$ vicino a zero per $x\\neq0$. Quindi $\\frac{r(y(x))}{x^6}=\\frac{r(y(x))}{y(x)^3}\\frac{y(x)^3}{x^6}\\to0\\cdot1=0$."
        },
        {
            type: "tranello",
            front: "In un limite con denominatore $x^4$, basta sviluppare al quarto ordine senza controllare le cancellazioni?",
            back: "Occorre controllare il primo termine non nullo del numeratore. Se è $ax^4$, il limite è $a$; se il numeratore è $o(x^4)$, è zero. Se il primo termine è $ax^k$ con $k\\lt4$, bisogna studiare segno e limiti laterali del comportamento $ax^{k-4}$."
        },
        {
            type: "domanda",
            front: "Con il maggiorante $M=3$, qual è il minimo ordine che certifica un errore minore di $10^{-3}$ nell'approssimazione di e?",
            back: "È $n=6$: per $n=5$ il maggiorante è $3/6!=1/240\\gt10^{-3}$, mentre $3/7!=1/1680\\lt10^{-3}$. L'approssimazione è $P_6(1)=1957/720$."
        }
    ]
};

