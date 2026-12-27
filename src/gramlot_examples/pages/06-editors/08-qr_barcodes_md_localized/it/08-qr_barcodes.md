# Codici QR e codici a barre

Modifica il link inserendo un breve messaggio e scansiona il codice QR. Svuota il campo per rimuovere l’immagine.

Scegli **EAN2** nel pannello dei codici a barre. Il suo esempio è `05`. Elimina lo zero: il widget cancella il vecchio codice a barre e segnala che il valore non è valido. Fai clic su **Restore sample** per ripristinarlo. Anche cambiando formato viene caricato un nuovo esempio.

## Come funziona la pagina

Ogni pannello ha il proprio `datapath`. Entrambe le caselle di testo scrivono in `^.value` mentre digiti, quindi modificare un pannello non influisce sull’altro. Il testo conserva gli zeri iniziali.

Gramlot fornisce `qrCode` tramite la raccolta standard `drawing`. La pagina aggiunge la raccolta facoltativa `barcodes` per `barCode`. I due widget vengono visualizzati nel browser con lean-qr e JsBarcode.

Fai clic con il tasto destro sul gruppo dei codici a barre per visualizzare gli stessi formati in un menu. Il segno di spunta e il campo Format seguono `^.format`. Entrambi leggono `=_gramlot.widgets.enum?widget=barCode&property=format` dal Data di sistema della pagina. Il resolver legge la definizione del widget, quindi il selettore può precedere il codice a barre.

Il Data Bag associato contiene il link QR iniziale e un esempio per ogni formato di codice a barre. Il controller legge l’esempio selezionato all’avvio, quando cambia il formato e quando fai clic su **Restore sample**. Modificando il codice a barre cambi solo il valore corrente.
