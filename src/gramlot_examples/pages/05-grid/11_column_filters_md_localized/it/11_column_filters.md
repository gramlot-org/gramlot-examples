# Filtri di colonna

Apri l’imbuto accanto a **City**. Inizialmente Milan ha 2 clienti, Turin 2, Rome 1 e Vuoto 1. Tutti i valori sono consentiti finché non modifichi la selezione.

## Prova la composizione

1. Premi **Nessuno**, poi seleziona **Milan** e **Turin**: i valori all’interno di una colonna si combinano con OR.
2. Apri **Category** e seleziona solo **Retailer**: colonne diverse si combinano con AND.
3. Riapri City: i conteggi ora sono Milan 1, Turin 1, Rome 0, Vuoto 1. Tengono conto di Category, ma ignorano deliberatamente la selezione di City. Puoi aggiungere un’altra città senza cancellare il filtro corrente.
4. Seleziona **John e Fred** per intersecare anche i due insiemi di ID. Cerca il nome di un cliente per restringere ulteriormente la stessa vista.
5. Seleziona **Tutti**: viene rimossa solo la restrizione dell’insieme; la ricerca e le selezioni delle colonne restano attive.

**Reimposta** cancella solo la colonna aperta. **Nessuno** è un filtro attivo che non corrisponde ad alcuna riga, non una richiesta di cancellare il filtro. **Tutti** seleziona esplicitamente i valori elencati. I valori selezionati restano nel menu anche quando il conteggio è zero o non rimane alcun record corrispondente nel Bag. L’imbuto e il bordo dell’intestazione indicano la presenza di un filtro attivo. Esc chiude il popup e riporta il focus al relativo pulsante.

## Leggi il codice

`columnFilters=True` abilita i menu condivisi nell’intestazione della griglia; l’esempio non crea menu, non conta le righe e non collega gli eventi del browser. `frameGrid` fornisce il normale controllo di ricerca. `setFilter` usa le colonne di checkbox esterne John/Fred introdotte in Customer sets. Le didascalie abbreviate mantengono le etichette complete `title`.

La sezione adiacente `_data.tytx` fornisce sei clienti inventati e le stringhe iniziali di appartenenza. Tutte e sei le righe sono già nel Bag residente. Una griglia con `windowInfo` rifiuta `columnFilters=True`: una finestra caricata non può fornire tutti i valori distinti e i relativi conteggi.

## Cosa significa un conteggio

Ogni conteggio applica filtro di base AND ricerca AND insiemi AND tutti gli altri filtri di colonna. Esclude solo il filtro della colonna corrente. La modifica di una riga o di un insieme ricalcola i conteggi e le righe visibili, incluse le modifiche ai record attualmente nascosti. I filtri non riscrivono i record né cancellano le appartenenze.

Le selezioni confrontano valori tipizzati, non etichette formattate. Il testo vuoto e i valori null condividono l’opzione **Vuoto**; zero e false sono valori ordinari. Numeri, booleani e date mantengono i propri tipi. Celle aggregate, facet remoti e modifiche massive ai record non rientrano in questo esempio.

### Cerca nel popup

Il popup usa frameGrid con lo stesso searchBox e lo stesso CSS del tema della griglia esterna. La griglia condivisa di Gramlot mostra: checkbox, valore e conteggio delle righe. Il searchBox condiviso (Valore e lente d’ingrandimento) restringe solo la griglia interna, usando testo letterale senza distinzione tra maiuscole e minuscole. Le selezioni nascoste restano selezionate; cancellando questa ricerca si ripristina l’elenco senza modificare la ricerca principale della griglia né i suoi criteri. Tutti e Nessuno agiscono su tutti i valori della colonna, compresi quelli nascosti dalla ricerca nel popup; Reimposta rimuove solo il criterio di questa colonna. Fai clic su Valore o Righe per ordinare le opzioni. Il popup riutilizza la propria istanza della griglia quando viene riaperto.

## Date e periodi

Apri **Joined**. Inserisci **marzo 2026** in **Da** (**marzo 2026** con la lingua italiana): l’editor di date condiviso imposta Da al 1° marzo e A al 31 marzo. Restano tre clienti. Puoi anche usare il calendario, una data localizzata o un periodo relativo come **mese scorso** (rispetto a oggi). Per questo basta `dtype="D"` sulla colonna: i controlli per gli intervalli sono forniti dalla griglia.

Entrambi gli estremi sono inclusivi; lasciare vuoto uno dei due significa che l’intervallo non ha un limite da quel lato. Le date vuote non corrispondono a un intervallo. Modificando un intervallo valido vengono selezionate tutte le date comprese al suo interno; le singole checkbox permettono poi di affinarlo. Selezionando di nuovo tutte le date si torna al solo intervallo, quindi anche le nuove date al suo interno corrisponderanno. I conteggi continuano a escludere l’intero criterio Joined e a rispettare tutti gli altri filtri.

Cancellando Da si cancella anche A e le date selezionate restano come selezione esplicita. **Reimposta** rimuove invece sia l’intervallo sia la selezione di date. Il testo non valido o incompleto e gli estremi invertiti lasciano in vigore l’ultimo filtro accettato e mostrano un errore. Per le colonne datetime viene incluso l’intero giorno dell’estremo, usando la stessa convenzione di fuso orario della visualizzazione.

Il popup riutilizza `dateTextBox(value="^.from", period_to=".to")`: `period_to` è la destinazione Data relativa alla fine di un periodo accettato. Senza questo valore, un dateTextBox accetta una sola data. La pagina stessa non gestisce l’analisi delle date né i gestori dei filtri.

La didascalia della ricerca si trova all’esterno della capsula di input. La piccola freccia apre il menu condiviso di Labelbox (`lbl_value`/`lbl_values`), usato anche per le intestazioni dei gruppi; il popup della griglia usa lo stesso searchBox e lo stesso CSS.
