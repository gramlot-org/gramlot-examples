# Grafici a torta e a ciambella

Mostra quattro totali regionali preparati come parti di un totale.

## Prova

Apri **Chart** nella barra degli strumenti della griglia. Apri **Chart settings** per scegliere motori, tipi e misure compatibili. Cerca nella griglia mentre il grafico mobile è aperto: il grafico si aggiorna in base alle righe filtrate. Cancella la ricerca per ripristinare tutte le righe. Chiudi e riapri il grafico: la configurazione viene mantenuta.

## Esamina le dichiarazioni

- `datapath="report"` assegna a questo frame un proprio ambito di stato. La sua configurazione del grafico è `report._chart`.
- `storepath=".rows"` legge le righe in quell'ambito. `rowMode="values"` indica che ogni riga è un Bag di valori dei campi.
- `searchOn=True` e `chart='pie'` creano i controlli condivisi della barra degli strumenti. L'esempio non crea un campo di ricerca né un pulsante per il grafico.
- `chart_engine` e `chart_captionField` inizializzano il motore e la categoria. Le modifiche successive vengono memorizzate in `._chart`, non in un oggetto applicativo separato.
- `frame.grid.struct()` e le sue colonne descrivono come gli stessi dati vengono visualizzati nella griglia. Le dichiarazioni numeriche `dtype` forniscono una visualizzazione e una ricerca tipizzate nella griglia.
- Il TYTX adiacente contiene il piccolo set di dati e la selezione iniziale della misura. Non serve alcun database né un RPC personalizzato.

## Cosa insegna questo esempio

Ogni riga rappresenta una parte preparata di un totale. Confronta i grafici a torta e a ciambella usando ECharts o Plotly; Vega offre il grafico a torta. Il filtro modifica le parti visualizzate, non le righe originali.
