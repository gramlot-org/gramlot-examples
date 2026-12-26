# Playground Live Source

**Prova** — Aggiungi un elemento all’elenco, cambia l’intestazione e rimuovi l’animazione. Osserva come l’albero Source e la pagina renderizzata cambiano insieme.

Un playground per aggiungere, rimuovere e modificare parti di una pagina in esecuzione, con una piccola animazione SVG. Imparerai come le modifiche a Source influiscono sullo schermo e come un controller con `_timing` gestisce un’animazione che si arresta insieme alla propria sezione. Provalo dopo **Eventi** e **Ciclo di vita**.

**Usa** — Live Source, azioni di menu e un controller temporizzato con Logic condivisa nel browser. Nessun Data binding.

<details>
<summary>Più dettagli</summary>

**Obiettivo:** distinguere le modifiche a Source in tempo reale dalla reattività di Data e lasciare che un controller gestisca un timer.

**Prima di questa lezione:** [e10 · Schede con icone](../00-html_svg/04-page_composition/01-cards_with_icons.md), [c07 · Eventi](../03-controllers/03-events/01-events.md).

## Leggi la pagina

In Python e JavaScript, ogni azione di menu riceve direttamente il nodo Source di destinazione. Per esempio, `items` identifica l’elenco all’interno di questa istanza della lezione. `this.builder.wrapSource(items).li(...)` aggiunge un elemento figlio. Il Bag dell’elenco, `items.value`, supporta `popNode` e `clear`. Le altre azioni aggiornano l’intestazione con `setValue`, cambiano il cerchio con `setAttr` e rimuovono la sezione di animazione dal suo Bag genitore.

Il controller `animate` e la scena SVG condividono una sezione genitore. Il controller individua `scene.ball` nel Bag Source di quella sezione e ne aggiorna `cx` ogni 50 ms. Rimuovendo la sezione, il controller e il suo timer vengono eliminati. Python e JavaScript condividono la stessa Logic del browser.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. I binding, le azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Inizia con due elementi nell’elenco. Aggiungine uno: te ne aspetti tre. Rimuovi l’ultimo: te ne aspetti due. Svuota l’elenco: non te ne aspetti nessuno.
2. Cambia l’intestazione: diventa “Source è vivo!”. Cambia il colore della pallina mentre si muove.
3. Rimuovi l’animazione: l’intera sezione di movimento scompare e il suo controller si arresta insieme a essa. Ricaricando la pagina, vengono ripristinati l’elenco e l’animazione originali.

## Modificalo e verifica la tua comprensione

Modifica `_timing` del controller `animate` da 0.05 a 0.1 secondi.

**Risposta:** gli aggiornamenti avvengono circa la metà delle volte; la posizione continua a dipendere dal tempo trascorso, quindi il movimento risulta meno fluido, non dimezzato in velocità. Rimuovendo la sezione, il timer si arresta comunque, senza bisogno di codice di pulizia.

## Lo stesso esempio nelle diverse fasi

In **0.2.0**, [b07 · SVG associato](../02-binding/03-presentation/02-bound_svg.md) fa sì che la geometria segua Data (`r="^.radius"`), mentre c02 fornisce una temporizzazione dichiarativa per un controller. Questa lezione usa già `_timing` per l’attività ripetuta: il provider gestisce il timer e la relativa pulizia, quindi la pagina non contiene codice per timer, inizializzazione o pulizia. L’animazione scrive comunque attributi Source: non si tratta di un binding.

## Limiti e passaggio successivo

Questo ponte avanzato usa un controller `_timing` e azioni inline, quindi non è uno snapshot eseguibile puro di 0.1.x; inoltre, le azioni inline richiedono il profilo CSP permissivo. Non sono presenti persistenza di Data né sincronizzazione con il server.

Continua con [b01 · Puntatori](../02-binding/01-paths_and_updates/01-pointers.md). La [guida al data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) spiega il contratto completo.

</details>
