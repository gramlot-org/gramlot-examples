# Kundenrechnungen durchsuchen

Die Baumstruktur listet bis zu 25 Kunden mit Rechnungen auf, sortiert nach Name. Jeder Kunde erscheint einmal, auch wenn er mehrere Rechnungen hat. Öffnen Sie einen Kunden und dann eine seiner Rechnungen. Erweitern Sie eine Zeile, um ihr Produkt anzuzeigen. Vergleichen Sie zwei Rechnungen, um zu sehen, welche Zeilen zu welcher gehören. Die Baumstruktur liest Datensätze aus PostgreSQL, wenn Sie ihre Zweige öffnen.

Öffnen **Code → Logik** um zwei Arten von Beziehungen zu folgen. Ein Kunde kann viele Rechnungen haben und eine Rechnung kann viele Zeilen haben. Für beide `relManyResolver` verwendet die übergeordnete ID. Eine Zeile bezieht sich auf ein Produkt. Hier `relOneResolver` liest `product_id` wenn Sie die Zeile öffnen. Zum Beispiel bedeutet „Zeile 2 · Menge 79“ 79 Einheiten des darunter angezeigten Produkts.

Diese schreibgeschützte Baumstruktur zeigt eine Relation pro Zeile an. Der Server prüft den vollständigen Pfad vor der Rückgabe eines Produkts. Produkte sind Blätter.
