# Linee e aree

Confronta i campioni numerici come linee o aree; per le linee, prova uPlot.

## Prova

Apri **Chart** nella barra degli strumenti della griglia. Apri **Chart settings** per scegliere motori, tipi e misure compatibili. Cerca nella griglia mentre il grafico flottante è aperto: il grafico segue le righe filtrate. Cancella la ricerca per ripristinarle. Chiudi e riapri il grafico: la configurazione viene mantenuta.

## Leggi le dichiarazioni

- `datapath="report"` assegna a questo frame un proprio ambito di stato. La configurazione del grafico è `report._chart`.
- `storepath=".rows"` legge le righe in quell’ambito. `rowMode="values"` indica che ogni riga è un Bag di valori dei campi.
- `searchOn=True` e `chart='line'` creano i controlli condivisi della barra degli strumenti. L’esempio non costruisce un campo di ricerca né un pulsante per il grafico.
- `chart_engine` e `chart_captionField` inizializzano il motore e la categoria. Le modifiche successive vengono mantenute in `._chart`, non in un oggetto applicativo separato.
- `frame.grid.struct()` e le relative colonne descrivono come gli stessi dati vengono visualizzati nella griglia. Le dichiarazioni numeriche `dtype` forniscono una visualizzazione tipizzata nella griglia e la ricerca.
- Il TYTX adiacente contiene il piccolo set di dati e la selezione iniziale della misura. Non serve un database né un RPC su misura.

## Cosa insegna

Usa le posizioni dei campioni numerici sull’asse X. Confronta linee e aree in ECharts o Plotly; uPlot accetta solo linee. Una linea collega i campioni forniti: il grafico non inventa misurazioni mancanti.
