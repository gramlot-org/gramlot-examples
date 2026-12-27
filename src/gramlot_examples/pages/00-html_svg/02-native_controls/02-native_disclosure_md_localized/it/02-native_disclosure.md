# Dettagli espandibili e avanzamento

**Prova:** apri e chiudi ogni domanda. La barra di avanzamento e il misuratore mostrano valori di esempio fissi; aprire una domanda non avvia un’attività.

Dettagli espandibili, una barra di avanzamento e un misuratore. Imparerai a dichiarare controlli il cui comportamento di base è già fornito dal browser.

**Usa:** Source e HTML/SVG nativi. Nessun Data binding.

<details>
<summary>Altri dettagli</summary>

**Obiettivo:** riconoscere il comportamento fornito dall’HTML nativo, anziché dal codice dell’applicazione.

**Prima di questa lezione:** [e03 · Elenchi](../01-html_basics/03-lists.md), [e04 · Pagina semantica](../01-html_basics/04-semantic_page.md).

## Leggi la pagina

Ogni `details` contiene un `summary` e un paragrafo con la risposta. Il browser mostra o nasconde i dettagli. `progress(value=70, max=100)` e `meter(value=8, max=10)` sono misurazioni fisse, con etichette esplicite.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. Binding, action e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Apri e chiudi “Che cos’è Source?”. La risposta diventa visibile o nascosta senza bisogno di un controller scritto da te.
2. Aspetta: Preparation resta al 70% e Quality resta a 8 su 10.

## Modifica e verifica

Aggiungi un’altra domanda e risposta alla tupla e cambia il valore di avanzamento a 80 **e** la relativa etichetta in “Preparation: 80%”.

**Risposta:** dopo il ricaricamento, appariranno un altro dettaglio espandibile e una barra all’80%. Se aggiornassi solo la barra, l’etichetta risulterebbe fuorviante; in questa fase non c’è alcun binding che li mantenga sincronizzati.

## Lo stesso esempio nelle fasi successive

Più avanti, b11 riprende le FAQ con `open="^.faq_open"`: una casella di controllo associata controlla entrambi i dettagli espandibili. Il framework proietta quel singolo valore su ciascuna dichiarazione; non serve un elenco di operazioni manuali per aprire o chiudere i dettagli.

## Limiti e passaggio successivo

Non viene misurata alcuna attività in corso né alcun avanzamento in background. I dettagli espandibili nativi non sono Data binding.

Continua con [e08 · Forme SVG](../03-svg/01-svg_shapes.md). La [guida di riferimento per la scrittura](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) spiega il contratto completo.

</details>
