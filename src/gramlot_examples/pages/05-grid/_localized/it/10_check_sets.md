# Insiemi di clienti

Premi **Aggiungi John**, **Aggiungi Mark** e **Aggiungi Fred**. Ogni pulsante aggiunge una colonna di caselle di spunta alla stessa griglia. Seleziona un cliente sia per John sia per Fred: gli insiemi sono indipendenti. Premendo di nuovo Aggiungi, le appartenenze esistenti vengono mantenute.

## I dati

Il file complementare `_data.tytx` fornisce tre record cliente, una colonna Customer iniziale e tre stringhe vuote sotto `sample.sets`. L'esempio non usa database né endpoint. Ogni insieme memorizza gli ID dei clienti come testo separato da virgole; una stringa vuota indica che non ci sono membri. I valori sotto la griglia mostrano queste stringhe tramite binding ordinari.

## Aggiungere una colonna

Sia la pagina Python sia quella JavaScript usano il metodo Logic condiviso `addSet` nel file JavaScript complementare. Modifica la Bag della struttura, che la griglia osserva già. Non ricrea la griglia e non modifica i record cliente.

Le colonne con caselle di spunta vengono prima, con le didascalie compatte J, M e F. Il relativo `title` mantiene il nome completo per i tooltip e le etichette accessibili.

Gli attributi della colonna sono:

- `check='multiple'`: caselle di spunta per appartenenze indipendenti.
- `checked='^.sets.john'`: la stringa Data letta e aggiornata dalla colonna, relativa al datapath della griglia.
- `checkedField='id'`: il campo della riga che identifica un cliente; non è il nome visualizzato.

Una struttura di griglia dichiarativa può usare gli stessi attributi:

```python
struct.column('john', name='John', check='multiple',
              checked='^.sets.john', checkedField='id')
```

Aggiungere o rimuovere un ID sostituisce la stringa Data, quindi si aggiornano anche i binding e le altre griglie che osservano lo stesso insieme. L'appartenenza usa `(',' + value + ',').includes(',' + id + ',')` letterale: `C1` non corrisponde a `C10` e la punteggiatura non è un'espressione regolare. Gli ID devono essere stringhe non vuote e non contenere virgole.

## Ambito

Questa lezione modifica l'appartenenza di un cliente visibile alla volta; non è necessario caricare tutti i record. Gli ID assenti dalle righe caricate al momento rimangono nell'insieme. Rimuovere una colonna dalla struttura non cancella la relativa stringa Data. Queste colonne esterne non sono campi delle righe e vengono escluse dall'ordinamento e dalla ricerca ordinari per campo. L'assegnazione in blocco, le unioni e le differenze non rientrano in questa lezione.

## Combinare gli insiemi con la ricerca

Per prima cosa, aggiungi le colonne e assegna Acme a John e Fred, Birch solo a John e Cedar solo a Fred.

- **John** mostra Acme e Birch, compresi i clienti condivisi con altri venditori.
- **John e Fred** mostra solo Acme: un'intersezione, non un'unione.
- **Tutti** rimuove solo il filtro per insieme; le appartenenze e l'eventuale ricerca restano invariate.

Digita `Birch` nel campo di ricerca della griglia. John mostra ancora Birch, mentre John e Fred non mostrano righe. Scegli Tutti: Birch resta visibile perché la ricerca è ancora applicata. Cancella la ricerca per visualizzare di nuovo tutti i clienti.

Il parametro ordinario `setFilter` associato tramite binding contiene i campi delle colonne con caselle di spunta: `john`, `john,fred` oppure una stringa vuota. Il metodo `filterSets` assicura che le colonne esistano prima di modificarlo. La griglia risolve i relativi percorsi `checked` e combina con AND le appartenenze agli insiemi per ID. La `filter` di base, la ricerca e il contributo degli insiemi restano separati: cancellarne o sostituirne uno non elimina gli altri.

Se deselezioni John mentre stai mostrando John, la riga scompare subito dalla vista, ma resta nella Bag dei clienti. Anche le modifiche esterne alle stringhe degli insiemi aggiornano la vista. Il filtraggio non copia, elimina né riscrive righe.

Il filtraggio per insieme richiede attualmente una Bag completa residente. Una griglia con `windowInfo` rifiuta un `setFilter` non vuoto, invece di fingere che le righe caricate costituiscano l'intero risultato. Il filtraggio remoto per insieme richiede un futuro contratto del provider.
