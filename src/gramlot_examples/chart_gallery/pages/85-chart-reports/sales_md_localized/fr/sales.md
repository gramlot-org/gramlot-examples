# Ventes australiennes

> **Ce que vous apprenez** — Comparez les ventes annuelles en direct dans une grille, une carte et un graphique en barres.

L'hôte fournit `SalesCharts` et la géométrie des États australiens. `load_report` délègue à ce fournisseur existant ; sa requête annuelle calcule les totaux et les comparaisons sur le serveur. Recherchez dans la grille pour filtrer les deux graphiques. Sélectionnez une année, puis Recharger. Une année vide conserve la configuration ; une comparaison échouée préserve le dernier rapport réussi. La période chargée appartient aux données retournées, non pas simplement au sélecteur.

`ChartReportPage` est partagé par cette page et les deux exemples de représentation de lignes. Son implémentation se trouve dans `gramlot_examples/base/chart_report.py`; cette réutilisation est intentionnelle.
