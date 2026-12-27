# Australische Verkäufe

> **Was Sie lernen** — Vergleichen Sie jährliche Live-Verkäufe in einem Raster, einer Karte und einem Balkendiagramm.

Der Host stellt bereit `SalesCharts` und die Geometrie der australischen Bundesstaaten. `load_report` delegiert an diesen vorhandenen Anbieter; seine jährliche Abfrage berechnet Summen und Vergleiche auf dem Server. Durchsuchen Sie das Raster, um beide Diagramme zu filtern. Wählen Sie ein Jahr und laden Sie dann neu. Ein leeres Jahr behält die Konfiguration bei; ein fehlgeschlagener Vergleich behält den letzten erfolgreichen Bericht. Der geladene Zeitraum gehört zu den zurückgegebenen Daten, nicht nur zum Selektor.

`ChartReportPage` wird von dieser Seite und den zwei Zeilendarstellungsbeispielen gemeinsam genutzt. Ihre Implementierung ist in `gramlot_examples/base/chart_report.py`; diese Wiederverwendung ist beabsichtigt.
