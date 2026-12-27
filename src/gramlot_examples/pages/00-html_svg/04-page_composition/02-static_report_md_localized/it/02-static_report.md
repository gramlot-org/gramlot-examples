# Report statico

**Prova:** leggi il report dal riepilogo ai dettagli. Segui il percorso di righe e totali, che diventano tabelle e grafici: sono risultati campione fissi, non un servizio in tempo reale.

Un report con riepilogo, grafico e tabella, tutti basati sugli stessi dati. Imparerai a riutilizzare quei valori per creare visualizzazioni coerenti.

**Usa:** Source e HTML/SVG nativo. Nessun Data binding.

<details>
<summary>Maggiori dettagli</summary>

**Obiettivo:** mantenere coerenti riepilogo, grafico e tabella usando un unico dataset.

**Prima di questa lezione:** [e05 · Tabelle](../01-html_basics/05-tables.md), [e08 · Forme SVG](../03-svg/01-svg_shapes.md), [e09 · Composizione SVG](../03-svg/02-svg_composition.md).

## Leggi la pagina

`REGIONS` alimenta il riepilogo, le barre SVG, la legenda e la tabella. Inizialmente, North = 12, South = 9 e West = 15, per un totale di 36. La larghezza di ogni barra è `value * 23`; anche la posizione dell’etichetta usa quel valore. Il titolo SVG è un testo letterale separato.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. Binding, azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Controlla il totale, 36, e il numero di regioni, 3.
2. Confronta la barra più lunga con la tabella: West ha 15, quindi la sua barra è larga 345 unità nel viewBox.

## Modifica e verifica

Modifica North da 12 a 14. Aggiorna il titolo SVG letterale da “North 12” a “North 14”, poi ricarica la pagina.

**Risposta:** il totale è 38, le regioni sono ancora tre e la barra di North è larga 322. La tabella e il grafico visibili si ricalcolano a partire dalla tupla; il titolo accessibile richiedeva una modifica esplicita perché è un testo letterale.

## Limiti e passaggio successivo

Questo è un report statico. Non presentarlo come un servizio di dati in tempo reale e, quando modifichi il dataset, non lasciare obsoleta la descrizione accessibile.

Continua con [e12 · Pagina completa](03-complete_page.md). Il [riferimento per la creazione](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) spiega il contratto completo.

</details>
