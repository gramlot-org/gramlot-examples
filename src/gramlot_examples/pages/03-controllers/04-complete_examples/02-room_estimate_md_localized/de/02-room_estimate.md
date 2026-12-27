# Zimmerschätzung berechnen

**Probieren Sie das:** Ändern Sie Zimmer, Gäste und Nächte. Verfolgen Sie Tarif, Zwischensumme, Rabatt, Gesamtsumme und Anzahlung; Zusammenfassung vorbereiten erfasst einen Schnappschuss beim Anklicken.

Wählen Sie Classic oder Superior, 1–4 Gäste und 1–30 Nächte. Zwei Gäste sind inbegriffen; jeder zusätzliche Gast kostet €25 pro Nacht. Die beispielhaften Tarife betragen €90 und €140.

Sieben explizite dataFormula-Deklarationen bilden die Kette:

1. Zimmerauswahl bestimmt den Basis-Zimmerpreis.
2. Gäste bestimmen den Zuschlag für zusätzliche Gäste.
3. Tarif + Zuschlag ergibt den Nachtpreis.
4. Nachtpreis × Nächte ergibt die Gesamtsumme für den Aufenthalt.
5. Sieben oder mehr Nächte bringen 10% der Zwischensumme als Rabatt.
6. Zwischensumme − Rabatt ergibt die Gesamtsumme.
7. 30% der Gesamtsumme, auf ganze Euro gerundet, ergibt die Anzahlung.

Für Superior, drei Gäste und sieben Nächte beträgt der Nachtpreis €165, Zwischensumme €1.155, Rabatt €115,50, Gesamtsumme €1.039,50 und Anzahlung €312. Sechs Nächte entfernen den Rabatt: Gesamtsumme €990 und Anzahlung €297.

Erforderliche, minimale und maximale Regeln halten abgelehnte Entwürfe aus den akzeptierten Daten fern. Versuchen Sie fünf Gäste oder 31 Nächte: Der Entwurf bleibt sichtbar und die Berechnung behält die vorherigen akzeptierten Werte bei. Korrigieren Sie das Feld, um die Aktualisierungen fortzusetzen.

Zusammenfassung vorbereiten liest die aktuelle Gesamtsumme mit `=.total` und speichert einen Schnappschuss. Formel-Eingaben verwenden `^` und reagieren auf Änderungen; die Zusammenfassung ändert sich nur beim Anklicken. Dieses Beispiel reserviert keine Zimmer und verarbeitet keine Zahlungen.

Die Python-Seite hält die Felder, die Berechnungskette und die Schnappschuss-Aktion zusammen. Das gekoppelte CSS und die Sammlungs-aktivierte Host-Konfiguration sind getrennt. Kurze Browser-Ausdrücke sind in den Python-Deklarationen sichtbar.

Versuchen Sie drei unabhängige Bearbeitungen, beginnend mit Classic / zwei Gäste / drei Nächte:

- Gäste `validate_max=4` → `6`: fünf Gäste ergeben Gesamtsumme €495 und Anzahlung €149.
- Rabatt `nights >= 7` → `nights >= 5`: fünf Nächte ergeben Gesamtsumme €405 und Anzahlung €122.
- Zuschlag `* 25` → `* 15`: drei Gäste ergeben Gesamtsumme €315 und Anzahlung €95.

Die herunterladbaren Kopien ändern jeweils eine Regel; der erklärende Text wird auch dort aktualisiert, wo er diese Regel wiederholt. Stellen Sie die Basiskonfiguration vor jeder unabhängigen Bearbeitung wieder her.

Die Python-Browserqualifikation in Chromium und WebKit umfasst Auswahl, alle sieben Ergebnisse, die Grenze zwischen sieben/sechs Nächten, ungültige/leere Entwürfe, Korrektur, Click-Snapshots, die drei bearbeiteten Kopien und mobiles Overflow. JavaScript wird separat Mount-Smoke-getestet; es ist kein Ersatz für die Python-Browserprüfungen.

## Inspizieren, Python bearbeiten, neu laden

Öffnen Sie den Galerie-Inspector, wählen Sie Daten → Schätzung, und verfolgen Sie Zwischensumme, Rabatt, Gesamtbetrag und Anzahlung, während Sie die Nächte ändern. Für Classic / zwei Gäste / fünf Nächte gibt die ursprüngliche Regel 450 / 0 / 450 / 135. Ändern `nights >= 7` in `nights >= 5` in Python, speichern, den Entwicklungsserver neu laden, dann die Seite neu laden und erneut fünf Nächte eingeben. Die neuen Ergebnisse sind 450 / 45 / 405 / 122. Der Inspector folgt den Daten; er führt keine in der Live-Source bearbeitete Formel aus. Der vorhandene Aktivierungsvertrag bleibt unverändert.

**Beispieldaten:** `02-room_estimate_data.tytx` liefern den anfänglichen Bag in Python und JavaScript. Schnittstellenstandardwerte initialisieren den UI-Status; Bindings verwalten spätere Bearbeitungen.
