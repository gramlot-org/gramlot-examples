# Vendite nel tempo

> **Cosa imparerai** — Riprodurre le vendite giornaliere o mensili preparate dal server.

Scegli i dati giornalieri o mensili per eseguire l’aggregazione originale del database. Le righe restituite includono periodo, territorio, ricavi, numero di fatture, unità e clienti. Usa i controlli temporali nelle impostazioni del grafico per riprodurre le istantanee preparate.

Ricavi e conteggi possono usare assi separati. Il numero di clienti è distinto per ciascun periodo e territorio e non va sommato tra periodi. `load_sales` delega il calcolo al provider esistente; il grafico non calcola questi totali. Modificando la granularità dei dati preparati, si aggiorna l’intervallo temporale del grafico.
