# Analisi delle vendite locali in Australia

Questa composizione Python riceve dati aggregati delle fatture e un valore GeoJSON.
Usa ChartPane, FrameGrid, Data Bags e i binding standard condivisi. Non gestisce
connessioni al database, trasporto, DOM del browser né implementazioni di rendering.

L'host fornisce `sales_insights(root, dataset, geojson)`:

- `summary`: fatture, totale, clienti, first_date, last_date;
- `rows`: conteggio completo delle righe delle fatture;
- `monthly`: mese (YYYY-MM), ricavi, fatture;
- `states`: territorio (nome completo), ricavi, fatture, clienti;
- `state_year`: anno, territorio, ricavi, fatture;
- `products`: i primi dieci per codice, prodotto, ricavi, unità, ordinati per ricavi decrescenti.

Lo snapshot locale del 2026-11-04 legge tutte le 410,429 righe e le 60,179 fatture in
`gramlot_base_asqueel`, all'interno di una transazione repeatable-read di sola lettura. I totali
delle fatture, delle righe, mensili, per stato e per anno/stato coincidono
esattamente alla precisione decimale dei dati sorgente. Gli importi dei grafici
sono arrotondati ai milioni per la visualizzazione; la mappa mostra il conteggio
delle fatture in migliaia. La valuta di origine non è dichiarata. Non vengono
inclusi dettagli dei clienti, credenziali o dati dello snapshot.

La pagina offre l'andamento mensile, i volumi per territorio australiano, i totali
per stato, i prodotti principali con una griglia di dettaglio e una griglia per
anno/stato che alimenta barre 3D raggruppate. Quest'ultima segue il filtro di
ricerca standard della griglia. Ogni grafico usa il pannello di configurazione
condiviso. Si tratta di uno snapshot, non di interrogazioni live al database né
di una voce del catalogo pubblico. Per aggiornarlo, l'host deve rileggere il database.

I confini amministrativi Natural Earth 1:50m forniscono i dati geografici (dominio pubblico).
I nomi completi degli stati corrispondono alle proprietà name. Jervis Bay non ha
righe di fattura corrispondenti e non le vengono attribuite vendite inventate.
L'inquadratura 3D automatica del renderer condiviso e il contrasto delle etichette
geografiche restano limitazioni; questa pagina non introduce correzioni locali.

Verificato localmente in Chromium e WebKit: tutti i grafici si caricano senza
errori di runtime, il filtro per anno aggiorna la griglia e il grafico condiviso,
e il configuratore cambia il tipo di grafico. Nessuna pubblicazione o distribuzione.


## Confronto coropletico 2D — 2026-11-04

La mappa australiana ora usa per impostazione predefinita la mappa 2D condivisa.
La misura della mappa seleziona il totale fatturato nel 2025, i clienti distinti
nel 2025, il fatturato per cliente distinto nel 2025 oppure la variazione
percentuale rispetto al 2024. L'host fornisce in state_year il conteggio dei
clienti distinti per stato/anno; territory_measures calcola ciascun rapporto a
partire dai totali annuali espliciti. Le basi di confronto mancanti o pari a zero
e i denominatori dei clienti pari a zero vengono rifiutati, anziché essere
presentati come variazione nulla. Gli altri grafici mantengono l'intero periodo
2022–2025.

La mappa usa le abbreviazioni degli stati come etichette, i nomi completi per
l'abbinamento e i tooltip, una legenda cromatica numerica, bordi a contrasto e
proporzioni mantenute. Le misure con segno usano una scala rosso/bianco/blu
centrata sullo zero. I rapporti usano righe Individual, non la somma dei rapporti.
map3D e la relativa griglia multi-misura restano disponibili separatamente;
scegliere una misura 2D non modifica le selezioni di quella griglia.
