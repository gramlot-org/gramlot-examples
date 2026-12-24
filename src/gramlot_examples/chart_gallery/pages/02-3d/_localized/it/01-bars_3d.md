# Barre 3D

Confronta i ricavi per regione e trimestre usando due dimensioni categoriali.

## Prova

Apri **Grafico** nella barra degli strumenti della griglia. Apri **Impostazioni grafico** per scegliere motori, tipi e misure compatibili. Cerca nella griglia mentre il grafico flottante è aperto: il grafico segue le righe filtrate. Cancella la ricerca per ripristinarle. Chiudi e riapri il grafico: la configurazione viene mantenuta.

## Leggi le dichiarazioni

- `datapath="report"` assegna a questo frame un proprio ambito di stato. La configurazione del grafico è in `report._chart`.
- `storepath=".rows"` legge le righe in quell’ambito. `rowMode="values"` indica che ogni riga è un Bag di valori dei campi.
- `searchOn=True` e `chart='bar3D'` creano i controlli condivisi della barra degli strumenti. L’esempio non crea un campo di ricerca né un pulsante per il grafico.
- `chart_engine` e `chart_captionField` inizializzano il motore e la categoria. Le modifiche successive vengono mantenute in `._chart`, non in un oggetto applicativo separato.
- `frame.grid.struct()` e le sue colonne descrivono come gli stessi dati appaiono nella griglia. Le dichiarazioni numeriche `dtype` forniscono una visualizzazione e una ricerca tipizzate nella griglia.
- Il TYTX adiacente contiene il piccolo dataset e la selezione iniziale della misura. Non servono un database né RPC personalizzati.

## Cosa insegna questo esempio

Regione e Trimestre sono due dimensioni categoriali; Ricavi determina l’altezza. `chart_secondCaptionField` fornisce la seconda dimensione. Questo tipo è implementato con ECharts GL; le barre mesh personalizzate di Plotly non rientrano nell’ambito supportato.
