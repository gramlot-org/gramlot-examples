# Schede con icone

**Prova** — Rimuovi la scheda centrale con ×. Controlla che la prima e l’ultima scheda mantengano i titoli e le icone.

Tre schede, ciascuna con un’icona SVG. Imparerai a combinare testo e disegni. I pulsanti × aggiungono un passaggio successivo: rimuovere una scheda da Source la rimuove anche dallo schermo. Torna ai pulsanti dopo **Events**.

**Usa** — Source, HTML, SVG e un gestore di clic nel browser.

<details>
<summary>Più dettagli</summary>

**Obiettivo:** Rimuovere un ramo di Source e lasciare che Gramlot rimuova il DOM corrispondente.

**Prima di questa lezione:** [e09 · Composizione SVG](../03-svg/02-svg_composition.md), [c07 · Events](../../03-controllers/03-events/01-events.md).

## Leggi la pagina

Ogni pulsante × è un figlio diretto della sua scheda. Nel gestore di clic, `this.parentNode` è il nodo Source della scheda. Chiamare `card.parentBag.popNode(card.label)` rimuove quella scheda e il suo SVG, ovunque sia montato il gruppo.

Le etichette `structure`, `drawing` e `reading` identificano elementi fratelli nello stesso Source Bag. Un `nodeId` identifica un nodo Source in tutta la pagina. L’HTML `id` identifica un elemento DOM.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. I binding, le azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python contenenti JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Fai clic su × in Drawing. Scompare esattamente quella scheda e le altre due restano.
2. Rimuovi le altre schede, poi ricarica la pagina: tornano tutte e tre perché l’host crea di nuovo il Source iniziale.

## Modifica e verifica

Aggiungi una quarta tupla a `CARDS` e un ramo corrispondente in `icon`. Assegna alla tupla una nuova etichetta Source, poi ricarica la pagina e rimuovila.

**Risposta:** appaiono quattro schede e la rimozione continua a interessare una sola etichetta. Riutilizzare l’etichetta di un’altra scheda non le darebbe un’identità stabile indipendente.

## Lo stesso esempio nelle fasi successive

Nella successiva fase di binding, b08 e c08 racchiudono operazioni Source correlate in Logic con nome e le combinano con Data. Per i valori che cambiano soltanto geometria o testo, b07 sostituisce le scritture Source ripetute con puntatori; per rimuovere la struttura si usano comunque operazioni Source.

## Limiti e passaggio successivo

Le modifiche sono locali: non vengono salvate né sincronizzate con un server. Le schede usano solo Source; la dichiarazione del pulsante appartiene a un successivo livello di comportamento inline. Qui la Logic complementare installata è vuota.

Continua con [e11 · Report statico](02-static_report.md). La [guida di riferimento per l’autore](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) spiega l’intero contratto.

</details>
