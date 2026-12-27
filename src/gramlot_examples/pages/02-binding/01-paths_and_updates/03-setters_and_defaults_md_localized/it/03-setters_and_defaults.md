# Valori predefiniti e setter

**Prova:** confronta i valori inizializzati qui sotto. I valori predefiniti completano quelli mancanti; dataSetter scrive esplicitamente un valore e poi viene rimosso da Source. Questa lezione mette volutamente in evidenza la differenza.

I campi iniziano con i valori forniti dai setter e dai valori predefiniti. Imparerai quando vengono applicati e perché uno zero già presente è diverso da un valore mancante.

**Usa:** Source, Data, puntatori e binding nativo. Nessuna chiamata agli endpoint.

<details>
<summary>Ulteriori dettagli</summary>

**Obiettivo:** prevedere l’ordine di inizializzazione e distinguere un valore assente da zero.

**Prima di questa lezione:** [b01 · Puntatori](01-pointers.md).

## Leggi la pagina

I setter vengono eseguiti prima del primo rendering, prima i genitori e poi i discendenti nell’ordine di Source. Prevale il setter successivo `.customer`, quindi la prima visualizzazione mostra Grace Hopper. Il dizionario annidato per la spedizione fornisce Londra.

```python
form.numberTextBox(lbl="Quantity (default 1)", value="^.quantity", default=1, id="quantity")
form.textbox(lbl="Note (default_value wins over default)", value="^.note", default_value="No note", default="Never used", id="note")
```

`default_value` prevale su `default`; i valori predefiniti completano i percorsi null o mancanti, non `0`, `False` o `""`. `attr_currency="EUR"` imposta i metadati sul nodo Data del prezzo; `^.price?currency` li legge.

Python crea Source sul server; la sua controparte JavaScript lo crea su Node/Bun o in un Worker autonomo. I binding, le azioni e qualsiasi Logic vengono eseguiti nel browser; le stringhe Python contenenti JavaScript non vengono eseguite da Python.

## Prova e prevedi il risultato

1. Prima di modificare il codice, prevedi Customer = Grace Hopper, Quantity = 1, Note = No note, Price = 12.5, Currency = EUR e City = London.
2. Trova il setter successivo sotto il modulo: la posizione visiva non ritarda l’inizializzazione.

## Modifica e verifica

Rimuovi solo il setter `.customer` successivo e aggiungi `pane.dataSetter(".quantity", 0)`.

**Risposta:** dopo il ricaricamento, Customer è Ada Lovelace e Quantity è 0. Ora prevale il setter precedente per customer; il valore predefinito di quantity non può sovrascrivere uno zero effettivo.

## Limiti e passo successivo

Questi sono valori predefiniti in fase di build, non valori predefiniti per record/nuovi record né un riempimento automatico ogni volta che l’utente svuota un controllo. I percorsi di destinazione sono percorsi Data semplici, non puntatori `^` né destinazioni `?attr`.

Continua con [b04 · Modifica nativa](../02-editing/01-native_editing.md). La [guida al data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-045) spiega l’intero contratto.

</details>
