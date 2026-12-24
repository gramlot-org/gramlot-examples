# Punti e superfici

Confronta un reticolo numerico come superficie, punti 3D o linee 3D.

## Provalo

Apri **Chart** nella barra degli strumenti della griglia. Apri **Chart settings** per scegliere motori, tipi e misure compatibili. Cerca nella griglia mentre il grafico mobile è aperto: il grafico segue le righe filtrate. Cancella la ricerca per ripristinarle. Chiudi e riapri il grafico: la configurazione viene mantenuta.

## Leggi le dichiarazioni

- `datapath="report"` assegna a questo frame un proprio ambito di stato. La configurazione del grafico è `report._chart`.
- `storepath=".rows"` legge le righe in quell’ambito. `rowMode="values"` indica che ogni riga è un Bag di valori dei campi.
- `searchOn=True` e `chart='surface'` creano i controlli condivisi della barra degli strumenti. L’esempio non crea un campo di ricerca né un pulsante per il grafico.
- `chart_engine` e `chart_captionField` inizializzano il motore e la categoria. Le modifiche successive vengono mantenute in `._chart`, non in un oggetto applicativo separato.
- `frame.grid.struct()` e le relative colonne descrivono come gli stessi dati vengono visualizzati nella griglia. Le dichiarazioni numeriche `dtype` forniscono una visualizzazione e una ricerca tipizzate nella griglia.
- Il TYTX adiacente contiene il piccolo dataset e la selezione iniziale della misura. Non servono né un database né un RPC su misura.

## Cosa insegna

X e Y sono coordinate numeriche su un piccolo reticolo completo; Height è il valore Z fornito. Confronta Surface, Scatter 3D e Line 3D con Plotly o ECharts. Surface mostra i campioni forniti, non un’aggregazione aziendale.
