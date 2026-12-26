# Bundesstaaten und Vororte

> **Das lernen Sie** — Klicken Sie auf einen australischen Bundesstaat, um seine Vororte zu untersuchen, ohne Jahr, Kennzahl oder Suche zu verlieren.

Klicken Sie auf einen Staat auf der Karte, um seine ABS-Vorortgrenzen und Verkaufszeilen zu laden. Verwenden Sie Australien zum Zurückgehen. Ändern Sie Jahr oder Kennzahl und durchsuchen Sie das Gitter: Diese Optionen bleiben bei der Drilldown-Navigation erhalten.

`selectedTerritory` treibt das bestehende RPC an. Der Provider verbindet Kundenorte mit ABS-SAL-2021-Grenzen. Nicht zugeordnete Orte bleiben in der Tabelle und Summen sichtbar; sie werden keinem anderen Vorort zugeordnet. Graue Bereiche haben keine abgeglichenen Verkäufe. Zähler zeigen Grenzen, abgeglichene Verkaufsflächen und nicht zugeordnete Orte.

Die zurückgegebene Geometrie aktualisiert den Bag der Konfiguration. Sowohl das Gitter als auch das Diagramm beobachten weiterhin die Ergebniszeilen. Diagrammeinstellungen enthalten 2D-Karten und ECharts-3D-Balken auf einer Karte mit konfigurierbarem Basiskennwert. Grenzen sind statistische Näherungen, keine rechtlichen Grenzen.
