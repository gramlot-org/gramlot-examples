# FrameGrid

Il frame collega una griglia di sola lettura alle normali barre dei comandi. Cambia il tema,
i colori o la modalità chiara/scura nelle **Impostazioni della gallery**: la pagina segue
la gallery senza un selettore del tema proprio.

## Prova

- Fai clic sull'intestazione di una colonna per ordinare; fai Shift-clic per aggiungere criteri con priorità visibili.
- Trascina una riga per impostare l'ordine manuale. Questo modifica gli indici di questa vista e cancella l'ordinamento,
  mentre l'ordine fisico dei nodi Bag rimane invariato.

- Scorri orizzontalmente tra Order details, Delivery e Alternatives. La
  barra di scorrimento appartiene alle righe e si trova sotto le intestazioni.
- Usa **Update first price**: il comando raggiunge la griglia centrale e aggiorna
  la prima riga nel Data Bag. Anche **Remove last row** aggiorna il conteggio.
- Riduci la larghezza dell'anteprima. La barra degli strumenti condivisa sposta il gruppo di azioni nel menu di overflow.
- Trascina un'intestazione di colonna per spostarla. Mantiene il gruppo originale: la banda colorata
  si suddivide in segmenti contigui e si ricompone quando le sue colonne tornano adiacenti.
- Trascina il bordo destro di un'intestazione per ridimensionarla; Esc annulla l'anteprima. I tasti freccia sulla maniglia di
  ridimensionamento regolano la larghezza; Alt+Freccia sull'intestazione sposta la colonna.
- Le note usano la proprietà legacy `white_space='pre-wrap'`. I gruppi `background` e
  `color` usano variabili della palette, così le bande seguono il tema della gallery.
- Trascina il bordo inferiore del numero di una riga per regolare l'altezza di quella singola riga.
  Fai doppio clic o premi Home per ripristinare l'altezza automatica; FrecciaSu/Giù la regolano e
  Esc annulla un trascinamento in corso. Le altre righe e griglie mantengono le proprie altezze.
- Apri Code per confrontare il breve `main`, la struttura delle colonne e le barre.

## Leggi il codice

`frameGrid(...)` restituisce un frame ordinario. `frame.grid.struct()` dichiara le
colonne; `frame.top` e `frame.bottom` contengono `menu(presentation='bar')`. Gruppi,
spaziatori e instradamento dei comandi usano gli stessi meccanismi delle altre lezioni sulle barre degli strumenti.

### Dove va ciascuna parola chiave

`frameGrid` riceve le parole chiave di due elementi e le instrada in base a un elenco:

- Una parola chiave senza prefisso, dichiarata dalla griglia come parametro, viene inviata alla griglia:
  qui `storepath`, `rowMode`, `rowHeaders`, `rowResize` e `selfDragRows`.
- Tutte le altre parole chiave vengono inviate al frame: `datapath`, `height`, `id`, `border` e
  gli altri attributi di stile.
- `grid_<name>` forza qualsiasi attributo sulla griglia e `frame_<name>` sul frame;
  il prefisso viene rimosso. Questa pagina usa `grid_id` per l'id della griglia e
  `grid_selfsubscribe_updateFirst` per iscrivere la griglia ai due comandi;
  `frame_overflow` imposta l'overflow del frame.
- Specificare due volte lo stesso nome, per esempio `rowHeaders` e `grid_rowHeaders`, è un
  errore.

L'elenco segue i parametri dichiarati dalla griglia, quindi un nuovo parametro della griglia viene instradato
senza modificare `frameGrid`. La stessa chiamata imposta la griglia, il frame e i comandi
senza un `frame.grid.set_attr(...)` separato.

L'elemento `_data.tytx` adiacente contiene dodici ordini di esempio come attributi di riga.
`rowMode='attributes'` lo rende esplicito. Gli importi sono campi di esempio; `rowHeaders=True` genera i numeri di riga
con lo stile di intestazione condiviso e li mantiene in sequenza dopo la rimozione. Il piccolo gestore di aggiornamento ricalcola a mano
gli importi di esempio; la lezione sulle formule mostra come una colonna li calcola.

La struct è un normale Data: `view_0.rows_0` contiene i nodi delle celle ordinati e
`info.columnsets` contiene le definizioni dei gruppi. Ogni cella conserva il proprio riferimento
`columnset`; il ridimensionamento ne scrive `width`. La dichiarazione Python annidata viene
elaborata dal setter dei dati e convertita in questa rappresentazione legacy. Non esiste un array dell'ordine
separato e le modifiche sono visibili nell'Inspector della gallery.

`rowResize=True` abilita questi gesti. Le altezze manuali appartengono a questa istanza della griglia
e vengono ripristinate quando l'esempio viene ricaricato; i dati condivisi non cambiano.

I valori delle righe non sono modificabili direttamente. Selezione, formule e totali hanno lezioni dedicate; le colonne bloccate e un configuratore non fanno parte di questo esempio.
Ricaricando l'esempio si ripristinano i dati Data di esempio; i pulsanti non salvano in un database.


## Cerca nella raccolta

`frameGrid(searchOn=True, ...)` aggiunge il controllo di ricerca condiviso nella barra superiore.
Scegli **All columns** o una colonna dal menu. Le ricerche testuali usano espressioni regolari
senza distinzione tra maiuscole e minuscole: prova `lamp|desk` in Product. Per Qty o
Unit price, usa un confronto: `> 2`, `<= 100`, `= 4`, `! 0` (anche `# 0` e `!= 0`).
La punteggiatura numerica segue le impostazioni locali del browser. Un'espressione incompleta mostra
un errore e mantiene l'ultimo risultato accettato.

La vista della raccolta di ogni griglia gestisce il proprio filtro e ordinamento. L'ordinamento continua ad applicarsi all'intera raccolta;
cancellando la ricerca vengono ripristinate tutte le righe nel loro ordine logico attuale. Trascinare una riga
mantiene le righe nascoste e cancella i criteri di ordinamento, come avviene senza filtro.
Modificare in Data un valore che determina la corrispondenza può aggiungere o rimuovere quella riga dal risultato visibile.
Il filtraggio non elimina né copia record e non scrive metadati di ordinamento nel Bag aziendale.

Per limitare le opzioni del menu, usa `searchOn='Product:product,Quantity:quantity'`; il
`searchOn='*LRN'` legacy seleziona le colonne numeriche. Per le colonne data, usa confronti
come `>= 28/10/2026` con le impostazioni locali italiane. Un campo di ricerca completo può essere svuotato
con il pulsante di cancellazione o con Esc.
