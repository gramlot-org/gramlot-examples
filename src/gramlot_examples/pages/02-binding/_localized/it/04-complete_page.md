# Una pagina completa guidata da Data

**Prova:** modifica i controlli associati alla pagina e segui i valori ripetuti nella pagina completa. Confronta questa versione interattiva con la pagina statica precedente.

La pagina dell’evento di **Una pagina completa** ora segue Data condivisi. Modifica un valore e vedilo aggiornarsi in più punti. Imparerai a rendere interattiva una pagina esistente mantenendone la struttura.

**Usa:** Source, Data, pointer e binding nativo. Nessuna chiamata a endpoint.

<details>
<summary>Altri dettagli</summary>

**Obiettivo:** riprendi la pagina dell’evento usando Data condivisi per alimentare più destinazioni.

**Prima di questa lezione:** [e12 · Pagina completa](../00-html_svg/04-page_composition/03-complete_page.md), [b05 · Checkbox e radio](02-editing/02-checkbox_radio.md), [b06 · Stile e visibilità](03-presentation/01-style_and_visibility.md), [b10 · Forme SVG con binding](03-presentation/03-svg_shapes.md).

## Leggi la pagina

Il record Data `event` alimenta il titolo, la visibilità degli speaker, la selezione della mappa e le FAQ. `html_main`, memorizzato in `main_content`, è il landmark HTML.

```python
header.h1("^.title", id="title")
header.textbox(lbl="Event title", value="^.title", live=True, id="title-field")
# In the hero:
hero.p("^.title")
```

Un solo flag degli speaker controlla la riga del programma e la scheda dello speaker. La sessione congiunta non ha un pointer di visibilità e resta visibile. I valori booleani delle radio controllano gli anelli della mappa; entrambe le disclosure delle FAQ associano `open` a un unico flag.

Python crea Source sul server; il corrispondente JavaScript lo crea su Node/Bun o in un Worker autonomo. Binding, azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python che contengono JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Modifica Titolo dell'evento: il titolo e il testo dell’hero cambiano insieme.
2. Deseleziona Sessioni di Theo: la sua riga individuale e la sua scheda diventano invisibili, mantenendo lo spazio; la sessione congiunta resta visibile.
3. Seleziona Sala: appare il suo anello e scompare quello di Studio. Seleziona Apri tutte le risposte: si aprono entrambe le risposte delle FAQ.

## Modifica e verifica

In `04-complete_page_data.tytx`, cambia `event.title` e imposta `event.show.theo` su false.

**Risposta:** entrambe le destinazioni del titolo ricevono il nuovo valore e entrambe le destinazioni di Theo risultano inizialmente invisibili. Modifichi i Data iniziali una sola volta per ogni concetto, non ogni nodo Source interessato.

## Lo stesso esempio nelle diverse fasi

**Prima, in e12:** il programma, le schede e le FAQ sono statici e la mappa non ha selezioni.

**Dopo, nella versione 0.2.0:** `visible="^.show.theo"` può essere riutilizzato per entrambe le destinazioni di Theo; `open="^.faq_open"` controlla entrambe le risposte. Un insieme di pointer dichiarativi sostituisce le routine di aggiornamento separate per ogni destinazione. Il titolo viene volutamente riutilizzato nell’hero, la cui descrizione statica precedente era diversa. La pagina omette anche la sezione Highlights precedente: è una variante didattica, non una riscrittura identica a livello di pixel.

## Limiti e prossimi passi

La mappa non dispone di un servizio di navigazione. La modifica manuale di una disclosure nativa non è dichiarata come scrittura di ritorno in `.faq_open`; la checkbox condivisa serve a dimostrare il controllo dello stato. Non vengono effettuati salvataggi sul server né prenotazioni.

Continua con [c01 · Formula](../03-controllers/01-logic/01-formula.md). La [guida al data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) spiega il contratto completo.

**Dati di esempio:** `04-complete_page_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato UI; i binding gestiscono le modifiche successive.

</details>
