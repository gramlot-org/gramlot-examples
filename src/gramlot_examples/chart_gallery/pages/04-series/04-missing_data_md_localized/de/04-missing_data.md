# Fehlende Daten

Unterbrechen Sie eine Linie oder verbinden Sie die Beobachtungen auf beiden Seiten einer fehlenden Messung.

## Probieren Sie es aus

Folgen Sie der Linie von Sekunde 3 bis Sekunde 6. Aktivieren Sie **Fehlende Messwerte überbrücken**. Ein Segment verbindet nun die beiden beobachteten Punkte. Suchen Sie nach Markierungen bei Sekunde 4 und 5. Beide fehlen weiterhin.

## So funktioniert es

Die Zeilen behalten ihre Zeitstempel und enthalten explizite Nullmesswerte. Das Kontrollkästchen bearbeitet `.styles.signal.spanGaps` über die Serienoptionen Bag. Das Überbrücken ändert nur die Zeichnung. Es fügt den Zeilen keine Messwerte hinzu.
