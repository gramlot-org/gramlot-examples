# Grafici

> **Cosa imparerai** — Collegare un Data store a griglie e grafici, modificare la configurazione tramite binding, confrontare i motori e animare segnali e istantanee.

Un grafico ha **due input nel Data store**: le righe da visualizzare e la configurazione che ne descrive la modalità di visualizzazione. Entrambi sono Bag. Modificando uno dei due input, il grafico si aggiorna tramite i binding reattivi di Gramlot: puoi modificare un valore, cambiare una misura o un asse, filtrare la griglia oppure sostituire le righe ricevute dal server. Le azioni dell’applicazione non devono chiamare un metodo di ridisegno.

`frameGrid` usa `storepath` per le righe e il proprio `datapath` per lo stato dell’interfaccia. `chart=True` aggiunge l’icona del grafico alla barra degli strumenti esistente. `chart="bar"` sceglie anche il tipo iniziale. `chart_*` fornisce la configurazione iniziale; la configurazione attiva si trova in `._chart` sotto il datapath del frame. La configurazione esistente viene mantenuta quando la finestra viene chiusa e riaperta. Ogni frameGrid deve avere un datapath distinto, anche quando più frame condividono lo stesso archivio di righe.

`searchOn=True` aggiunge la ricerca alla stessa barra degli strumenti. Il grafico segue la vista filtrata della griglia. La ricerca non elimina righe dal Bag originale. Apri Inspector per confrontare le righe, `._chart` e Source mentre provi gli esempi.

## Scegli un percorso

- **Barre e tendenze:** un unico Data store alla base di una griglia e di un grafico, con i dati sulle vendite australiane.
- **Tempo:** avanzare tra istantanee mensili delle vendite preparate in anticipo.

## Galleria dei grafici

Grafici a torta e a ciambella, punti di dispersione, barre e superfici 3D, mappe e i tipi di grafico (indicatori, imbuto, radar, coordinate parallele, mappa di calore, sankey, candele, boxplot, treemap e sunburst) si trovano nella [galleria dei grafici](/chart_gallery/). La galleria dei grafici rimanda a questa galleria.

## Motori

| Motore | Utilizzo implementato in Gramlot | Provalo qui |
| --- | --- | --- |
| ECharts | Grafici 2D, viste cartesiane 3D e geografiche; per il 3D carica ECharts GL | Barre e tendenze; quote, barre 3D e mappe nella galleria dei grafici |
| Plotly | Grafici 2D nativi, grafici 3D a dispersione, linee e superfici, e mappe 2D | Confronti tra motori; grafici 3D numerici nella galleria dei grafici |
| Vega | Grafici a barre, a linee e a torta | Cambia motore in un grafico semplice |
| uPlot | Grafici a linee con un campo X numerico o di data | Tendenze con posizioni campione numeriche |

Queste sono le funzionalità implementate dagli adapter, non tutte quelle offerte dalle librerie esterne. I motori vengono caricati quando servono. Le impostazioni condivise mostrano le opzioni compatibili; le configurazioni esterne non supportate vengono segnalate, anziché convertite silenziosamente. Il 3D richiede il supporto WebGL del browser.

## Leggi il codice

Python e JavaScript dichiarano la stessa interfaccia. Le righe di esempio iniziali e la configurazione facoltativa si trovano nel file `_data.tytx` adiacente, così i dati generati non distolgono l’attenzione dalla lezione. Apri **Spiegazione** per scoprire il ruolo di ogni dichiarazione. Le misure vengono preparate a monte: il renderer non calcola i totali aziendali né raggruppa i record al posto tuo. Tutti questi esempi funzionano senza un database.


## Continua con i report live originali

La galleria del server configurato include anche **Grafici · Report live**: vendite australiane, istantanee giornaliere e mensili, drilldown da stato a sobborgo, il flusso sinusoidale continuo e i due formati delle righe Bag. Questi esempi usano i provider e gli esempi originali; i requisiti relativi a database e geografia sono descritti in quella sezione.
