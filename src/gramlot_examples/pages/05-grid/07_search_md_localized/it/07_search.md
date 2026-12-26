# Ricerca · testo, numeri e date

Una FrameGrid, otto prodotti di esempio e un solo controllo di ricerca. Il campo
arrotondato contiene il selettore di colonna, l’icona di ricerca e un pulsante interno
per cancellare. Il pulsante per cancellare compare solo quando è presente del testo. L’etichetta della colonna ha uno sfondo tenue separato; il focus usa un bordo neutro senza alone esterno. Fai clic sull’icona informativa cerchiata per visualizzare istruzioni adatte alla colonna selezionata.

## Prova

| Scegli | Digita | Risultato |
| --- | --- | --- |
| Tutte le colonne | `lamp` | Brass lamp e Desk lamp |
| Prodotto | `lamp\|desk` | Brass lamp, Oak desk e Desk lamp |
| Categoria | `^Furniture$` | I quattro record di arredamento |
| Quantità | `> 2` | Quattro prodotti con più di due unità |
| Quantità | `= 0` | Pendant light |
| Prezzo unitario | `<= 100` | Brass lamp, Desk lamp e Wall light |
| Aggiornato | `>= 2026-10-15` | Cinque prodotti aggiornati il 15 ottobre o dopo |

Il testo è un’espressione regolare senza distinzione tra maiuscole e minuscole. Una parola semplice cerca ovunque;
`^` e `$` ne indicano rispettivamente l’inizio e la fine, mentre `|` indica un’alternativa. **Tutte le colonne**
cerca nel testo visualizzato. Una colonna numerica o di date selezionata confronta il valore Bag
grezzo usando `=`, `>`, `>=`, `<`, `<=` o `!` (diverso da).

Usa i separatori decimali e le date locali del browser; sono accettate anche le date
in formato ISO. Questa pagina non imposta alcuna localizzazione. Il campo rimane visivamente vuoto finché non digiti. Fai clic su **Istruzioni di ricerca** (la i cerchiata) per visualizzare la sintassi della colonna selezionata; fai clic fuori o premi Escape
per chiudere le istruzioni.

Digita solo `>` in Quantità: compare una spiegazione e l’ultimo risultato valido
rimane visibile. Completa il confronto per applicarlo. Il pulsante interno **×** o **Escape**
cancella il campo e ripristina tutte le righe. Cambiare colonna cancella la query precedente.
Ordinare una colonna, eseguire una ricerca e poi cancellarla mantiene l’ordinamento corrente.

## Leggi il codice

```python
frame = pane.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True, height='330px')
s = frame.grid.struct()
s.column('description', name='Product')
s.column('quantity', name='Quantity', dtype='L')
s.column('price', name='Unit price', dtype='N')
s.column('updated', name='Updated', dtype='D')
```

`searchOn=True` abilita Tutte le colonne e le colonne dichiarate. Usa
`searchOn='Product:description,Stock:quantity'` per un menu limitato con le tue
etichette, oppure `searchOn='*LRN'` solo per le colonne numeriche.

Il filtro accettato e le posizioni derivate `filtered` appartengono alla vista della raccolta
di questa griglia. I record Bag originali sono condivisi e non vengono modificati. La ricerca è eseguita localmente e non invia query a un server. L’adiacente `_data.tytx`
contiene i dati di esempio; Python e JavaScript creano Source equivalenti. La lezione non aggiunge
filtri specifici dell’applicazione, gestori di eventi o stili duplicati dei componenti.
