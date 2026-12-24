# Due griglie, viste indipendenti

Le griglie mostrano gli **stessi nodi Bag** attraverso due viste di raccolta indipendenti.
La prima parte mostrando solo Furniture, ordinati per Category in ordine crescente e Quantity
in ordine decrescente. La seconda parte mostrando gli elementi con Quantity >= 2, ordinati
per Quantity in ordine decrescente e Unit price in ordine crescente.

## Prova

- Cerca, ordina o trascina le righe in una griglia. L’altra mantiene il proprio filtro e ordine.
- Fai clic su **Toggle Linen chair quantity**. Entrambe le viste mostrano lo stesso record aggiornato:
  a zero, resta in Furniture e scompare dalla vista filtrata per quantità. Fai di nuovo clic
  per riportarlo. Il filtro non ha copiato né eliminato alcun record.
- Ridimensiona una riga: anche la sua altezza appartiene a quella griglia.
- Cancella una ricerca: solo quella vista mostra di nuovo tutte le righe, mantenendo l’ordine corrente.

## Ordinamento misto crescente e decrescente

1. Fai clic su **Category**: crescente, priorità 1.
2. Fai clic su **Quantity** tenendo premuto Shift: crescente, priorità 2.
3. Fai di nuovo clic su **Quantity** tenendo premuto Shift: decrescente, sempre con priorità 2.

Il risultato è **Category ↑ 1, Quantity ↓ 2**. Un clic normale sceglie una sola colonna
di ordinamento; facendo clic con Shift premuto si mantengono le altre. Ogni intestazione
attiva mostra la freccia e il numero di priorità. Premere Invio/Spazio su un’intestazione
selezionata produce lo stesso comportamento, anche con Shift. Trascinare una riga imposta
l’ordinamento manuale solo per quella vista.

## Leggi il codice

Entrambe le dichiarazioni frameGrid usano `.rows`. La Source di ogni griglia possiede un
`BagCollectionView`; il `BagCollectionStore` padre fornisce i nodi originali
e le notifiche delle modifiche. Gli indici di ordinamento e i filtri non vengono memorizzati
nei nodi aziendali condivisi. La struct della griglia resta un normale Data.

`sortedBy` e `filter` sono richieste dichiarative. L’esempio fornisce valori iniziali diversi;
i binding reattivi possono inviare richieste successive modificando quei valori. I criteri
interattivi correnti appartengono alla vista e non vengono riscritti in questi parametri.
L’analisi dei numeri e delle date nei filtri segue le impostazioni locali del browser.

Le celle restano di sola lettura. Il pulsante usa un normale metodo Logic per modificare il
Bag condiviso. Ricaricando la pagina si ripristinano le righe di esempio e le due viste
iniziali; in questo esempio non vengono salvati dati nel database né applicati filtri remoti.
