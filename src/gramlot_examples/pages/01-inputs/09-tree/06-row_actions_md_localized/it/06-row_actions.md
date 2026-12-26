# Azioni delle righe dell'albero

Seleziona **Notes**, quindi sposta il puntatore su **Checklist** senza fare clic sulla
relativa didascalia. La barra delle azioni condivisa dell'albero si sposta su Checklist. Premi il
pulsante con il segno di spunta. Il percorso su cui è stata eseguita l'azione diventa `checklist`, mentre il percorso selezionato rimane `notes`. La barra segue anche la riga attiva quando ci si sposta con la tastiera.

Spostati su **Archive**. Il suo attributo `actionMode` nasconde il pulsante di ispezione, mentre **More**
rimane disponibile. Apri il menu a discesa e scegli **Record row path**. Il resoconto ora mostra `archive` e continua a mostrare `notes` come selezione.

Con la tastiera, premi Tab per entrare nell'albero e usa Su o Giù per attivare una riga.
Premi Tab per raggiungere le azioni disponibili, quindi Invio per attivarne una.

L'albero accetta un solo elemento figlio `rowActions`. In questo caso contiene un pulsante e un
menu a discesa. Il metodo denominato `actionState` riceve `{item, path, action, state}`
per ogni controllo con un codice `rowAction` e restituisce `{hidden, icon, title}`
in modo sincrono. Il controller delle azioni e quello del menu ricevono dalla barra il `item` e
il `path` della riga. Il loro unico effetto è aggiornare il resoconto della pagina.
