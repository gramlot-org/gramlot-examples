# Quando non è possibile disegnare un grafico

Rimuovi una colonna necessaria al grafico e osserva cosa la sostituisce.

## Prova

Imposta **Close column** su None. Il grafico a candele richiede quattro misure: al posto del grafico compare un avviso che dice di averne ricevute tre. Premi **More info**: la finestra di dialogo spiega cosa non va, cosa era previsto, cosa è stato ricevuto e come correggere il problema, poi elenca le colonne lette dal grafico a candele.

Imposta **Bar measures** su None. Un grafico a barre senza misure non disegna nulla, quindi lo segnala.

Imposta **Close column** su Volume. Il grafico viene disegnato di nuovo: l’elemento controlla solo che ci sia una colonna per ogni ruolo, non che la colonna abbia il significato giusto.

## Leggi le dichiarazioni

- `chartCandlestick(open=…, high=…, low=…, close='^.close')`: ogni misura ha un attributo dedicato. Qui `close` segue un percorso Data, quindi la selezione lo modifica.
- `chartBar(measures='^.measures')`: un elenco di misure separate da virgole.
- Builder rifiuta un elemento privo di un attributo obbligatorio. Un valore che arriva in fase di esecuzione, come un `close` vuoto, viene controllato quando il grafico viene disegnato.
- Un avviso di errore ha un’icona rossa; un avviso puramente informativo, come quello che indica che non ci sono dati da visualizzare, ne ha una grigia.

## Cosa insegna

Un grafico che non viene disegnato spiega sempre il motivo. La spiegazione deriva dalla sintassi dichiarata da ciascun tipo di grafico.
