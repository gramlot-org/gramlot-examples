# Vendite australiane

> **Cosa imparerai** — Confrontare le vendite annuali aggiornate in una griglia, su una mappa e in un grafico a barre.

L’host fornisce `SalesCharts` e la geometria degli stati australiani. `load_report` delega al provider già esistente; la query annuale calcola sul server i totali e i confronti. Cerca nella griglia per filtrare entrambi i grafici. Seleziona un anno, quindi fai clic su Ricarica. Un anno vuoto lascia invariata la configurazione; se il confronto non riesce, viene mantenuto l’ultimo report caricato correttamente. Il periodo caricato corrisponde ai dati restituiti, non semplicemente a quello selezionato.

`ChartReportPage` è condiviso da questa pagina e dai due esempi di rappresentazione delle righe. La sua implementazione si trova in `gramlot_examples/base/chart_report.py`; il riutilizzo è intenzionale.
