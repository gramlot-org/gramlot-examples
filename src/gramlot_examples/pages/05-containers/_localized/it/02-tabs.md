# Schede

**Prova:** digita il nome di un cliente composto da una sola lettera, passa a Note e poi torna indietro.
La bozza non valida resta nello stesso campo; il valore accettato in Data rimane invariato.

## Cambia scheda, poi chiudi

Ogni elemento figlio dichiara un `pageName` e un `title`:

```python
tabs = pane.tabContainer(selectedPage="^.page", height="240px")
customer = tabs.contentPane(pageName="customer", title="Customer")
customer.textbox(value="^.name", lbl="Name")
```

Cambiare scheda nasconde un pannello senza eliminarne i controlli o le modifiche non confermate.
Chiudere un pannello `closable=True` ne rimuove Source e i controlli. Sono operazioni
diverse: nessuna delle due elimina automaticamente il record Data.

Scrivi qualcosa in **Note**, passa a un'altra scheda e torna indietro. Poi chiudi Note. La riga
**Note salvate** conserva il testo. Ricarica la pagina per ricreare il pannello chiuso.

## Opzioni

La sezione **Opzioni**, inizialmente compressa, controlla l'area di lavoro principale:

- **Pagina selezionata** cambia il `selectedPage` associato; anche i clic sulle schede lo aggiornano.
  `selected` restituisce l'indice a base zero.
- **Presentazione** sceglie tra schede sagomate e una sottolineatura. **Posizione schede** sceglie
  in alto, in basso, a sinistra o a destra. **Allineamento** posiziona le etichette lungo quel lato.
- **Messaggi non letti**, **Colore del badge** e **Icona Note** aggiornano la scheda anche quando
  il relativo pannello è nascosto.
- **Impedisci la chiusura di Note** fa sì che `onClose` rifiuti la chiusura. Disattivalo per chiudere.

**Bordo annidato** mostra che una scheda può contenere un altro layout: ridimensiona la sua
area Strumenti, comprimi il pannello laterale o modifica lo stesso nome cliente accettato.

## Eventi e riferimento visivo

**Ispeziona gli eventi del contenitore** mostra nascondimento, visualizzazione, selezione, chiusura e
chiusura definitiva. I controller registrano questi messaggi in Data; per il normale cambio di scheda
non serve alcun controller dell'applicazione.

**Confronta stili, posizioni e allineamento delle schede** contiene il riferimento avanzato:
8 schede per due stili su quattro lati, poi 6 per l'allineamento orizzontale/verticale.
Sono tutte editor funzionanti. La selezione è indipendente, mentre i campi condividono percorsi
relativi in Data. Le strisce a sinistra e a destra mantengono il testo orizzontale. Se una striscia è
troppo corta, le etichette scorrono.

## Leggi il codice

`main` combina opzioni, area di lavoro, rapporto degli eventi e riferimento. I tre pannelli dell'area di lavoro
hanno metodi separati. `variant_card` viene riutilizzato in due cicli: non ci sono
14 definizioni di pannello copiate. Puoi iniziare da `workspace` e dai suoi tre metodi dei pannelli;
gli altri metodi mostrano il comportamento opzionale.

`02-tabs_data.tytx` fornisce valori di esempio. Gli attributi dell'interfaccia `default` inizializzano
le opzioni; i binding gestiscono le modifiche successive. Tutte le 14 schede di riferimento e l'area di lavoro
principale mantengono le funzionalità originali.
