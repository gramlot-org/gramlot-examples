# Sposta, ruota e ingrandisci una scheda

Una superficie gestuale e quattro campi numerici condividono la stessa posa in Data. Un binding di stile separato sposta la scheda all’interno dell’area di lavoro.

## Prova

1. Trascina l’area di lavoro con il mouse, una penna o un dito. **X** e **Y** seguono il trascinamento e la scheda si sposta insieme a loro.
2. Su uno schermo touch, allontana o avvicina due dita per ingrandire o ridurre. Ruotale per ruotare la scheda oppure spostale insieme per traslarla. Solleva un dito e continua a trascinare con l’altro. Il contatore di completamento si aggiorna quando sollevi l’ultimo dito, purché la posa finale sia diversa da quella iniziale.
3. Modifica **Angle** o **Zoom** con i campi numerici. Per i valori decimali, usa il separatore decimale della tua lingua, ad esempio `1.5` in inglese o `1,5` in italiano. La scheda si sposta tramite gli stessi binding, mentre il contatore di completamento e il report dell’ultimo gesto mantengono i valori precedenti.
4. Modifica **Card note**, sposta la scheda e poi premi **Reset pose**. La posa torna ai valori iniziali e la nota conserva il testo inserito. Il ripristino riporta la scheda nell’area visibile anche se la sposti oltre i limiti dell’area di lavoro ritagliata.

## Come funziona

`transformPane` rileva il gesto e scrive `x`, `y`, `rotate` e `zoom` tramite semplici puntatori reattivi. In questo caso, i puntatori fanno riferimento al Bag `pose` inizializzato dal file di dati TYTX associato. X e Y sono offset in pixel, la rotazione è espressa in gradi e lo zoom è un fattore di scala. Il riquadro limita lo zoom all’intervallo 0,5–3, con incrementi di 0,01.

Un `dataFormula` legge gli stessi quattro percorsi e genera una dichiarazione di trasformazione CSS. La scheda figlia legge la dichiarazione tramite il proprio binding `style`, così l’area di lavoro resta fissa mentre la scheda si sposta. I campi numerici e il comando di ripristino scrivono negli stessi percorsi della posa. I campi richiedono valori perché la superficie gestuale ha bisogno di numeri finiti.

Il metodo Logic denominato `onEnd` riceve i quattro valori finali e li registra in Data. Un gesto senza movimento o un annullamento non lo eseguono. Il modulo Logic è condiviso dalle versioni Python e JavaScript.
