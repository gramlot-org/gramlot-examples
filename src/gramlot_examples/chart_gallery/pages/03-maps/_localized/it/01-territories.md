# Territori

Associa le righe a una piccola mappa GeoJSON immaginaria e modifica i valori visualizzati.

## Prova

Apri **Chart** nella barra degli strumenti della griglia. Apri **Chart settings** per scegliere motori, tipi e misure compatibili. Cerca nella griglia mentre il grafico flottante è aperto: il grafico segue le righe filtrate. Cancella la ricerca per ripristinarle. Chiudi e riapri il grafico: la configurazione viene mantenuta.

## Leggi le dichiarazioni

- `datapath="report"` assegna a questo frame un proprio ambito di stato. La sua configurazione del grafico è `report._chart`.
- `storepath=".rows"` legge le righe in quell'ambito. `rowMode="values"` specifica che ogni riga è un Bag di valori dei campi.
- `searchOn=True` e `chart='map'` creano i controlli condivisi della barra degli strumenti. L'esempio non costruisce un campo di ricerca né un pulsante per il grafico.
- `chart_engine` e `chart_captionField` inizializzano il motore e la categoria. Le modifiche successive vengono mantenute in `._chart`, non in un oggetto applicativo separato.
- `frame.grid.struct()` e le sue colonne descrivono come gli stessi dati vengono visualizzati nella griglia. Le dichiarazioni numeriche `dtype` forniscono una visualizzazione e una ricerca tipizzate nella griglia.
- Il TYTX adiacente contiene il piccolo dataset e la selezione iniziale della misura. Non servono né un database né un RPC personalizzato.

## Cosa impari

Questa è una mappa immaginaria di tre territori. Il testo JSON si trova in Data; `dataFormula` lo analizza nel campo di configurazione GeoJSON esistente. La regione di ogni riga deve corrispondere a un `properties.name`. `chart_mapValueField` sceglie la misura. Prova le mappe 2D con ECharts o Plotly; ECharts offre anche la visualizzazione geografica 3D. Non è necessario alcun servizio di confini né scaricare dati dalla rete.
