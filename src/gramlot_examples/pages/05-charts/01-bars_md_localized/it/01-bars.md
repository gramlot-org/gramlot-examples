# Barre e dati in tempo reale

Modifica North revenue, apri Chart e osserva gli stessi Data nella griglia e nel grafico.

## Prova

Apri **Chart** dalla barra degli strumenti della griglia. Apri **Chart settings** per scegliere motori, tipi e misure compatibili. Cerca nella griglia mentre il grafico mobile resta aperto: il grafico segue le righe filtrate. Cancella la ricerca per ripristinarle. Chiudi e riapri il grafico: la configurazione viene mantenuta.

## Leggi le dichiarazioni

- `datapath="report"` assegna a questo frame un proprio ambito di stato. La configurazione del grafico è `report._chart`.
- `storepath=".rows"` legge le righe in quell’ambito. `rowMode="values"` specifica che ogni riga è un Bag di valori dei campi.
- `searchOn=True` e `chart='bar'` creano i controlli condivisi della barra degli strumenti. L’esempio non costruisce un campo di ricerca né un pulsante per il grafico.
- `chart_engine` e `chart_captionField` inizializzano il motore e la categoria. Le modifiche successive vengono mantenute in `._chart`, non in un oggetto applicativo separato.
- `frame.grid.struct()` e le sue colonne descrivono come gli stessi dati vengono visualizzati nella griglia. Le dichiarazioni numeriche `dtype` forniscono una visualizzazione tipizzata e la ricerca nella griglia.
- Il TYTX adiacente contiene il piccolo dataset e la selezione iniziale delle misure. Non servono un database né un RPC personalizzato.

## Osserva la reattività

Modifica **North revenue** prima o dopo aver aperto Chart. L’input scrive direttamente in `report.rows.north.revenue`; il grafico si aggiorna senza chiamare una funzione di ridisegno. Usa Inspector per modificare lo stesso valore Data o `report._chart.chartType`: entrambi i percorsi usano le stesse sottoscrizioni.

## Cosa insegna

Le barre confrontano i valori preparati per categoria. Modifica le misure selezionate oppure scegli barre orizzontali o impilate nelle impostazioni condivise. Vega supporta le barre di base; le opzioni non supportate non vengono proposte.
