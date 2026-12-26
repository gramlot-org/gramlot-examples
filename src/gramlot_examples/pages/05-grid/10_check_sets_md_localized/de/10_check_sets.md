# Kundensätze

Drücken **John hinzufügen**, **Mark hinzufügen** und **Fred hinzufügen**. Jede Schaltfläche fügt dem gleichen Raster eine Kontrollkästchenspalte hinzu. Markieren Sie einen Kunden für John und Fred: die Sätze sind unabhängig. Erneutes Drücken von Hinzufügen behält die vorhandenen Mitgliedschaften bei.

## Die Daten

Die Begleitdatei `_data.tytx` enthält drei Kundendatensätze, eine anfängliche Kundenspalte und drei leere Zeichenfolgen unter `sample.sets`. Das Beispiel verwendet keine Datenbank oder keinen Endpunkt. Jeder Satz speichert Kunden-IDs als kommagetrennte Text; eine leere Zeichenfolge bedeutet keine Mitglieder. Die Werte unter dem Raster zeigen diese Zeichenfolgen durch gewöhnliche Bindungen.

## Spalte hinzufügen

Sowohl die Python- als auch die JavaScript-Seiten verwenden die gemeinsame `addSet` Logic-Methode auf der JavaScript-Begleitseite. Sie ändert die **Struktur Bag**, die das Raster bereits überwacht. Es wird das Raster nicht neu erstellt oder Kundendatensätze nicht geändert.

Kontrollkästchenspalten stehen an erster Stelle mit kompakten Beschriftungen J, M und F. Ihre `title` behält den vollständigen Namen für QuickInfos und barrierefreie Bezeichnungen bei.

Die Spaltenattribute sind:

- `check='multiple'`: unabhängige Mitgliedschaftskontrollkästchen.
- `checked='^.sets.john'`: die von dieser Spalte gelesene und aktualisierte Data-Zeichenfolge, relativ zum Datenpfad des Rasters.
- `checkedField='id'`: das Zeilenfeld, das einen Kunden identifiziert; es ist nicht der angezeigte Name.

Eine deklarative Rasterstruktur kann die gleichen Attribute verwenden:

```python
struct.column('john', name='John', check='multiple',
              checked='^.sets.john', checkedField='id')
```

Das Hinzufügen oder Entfernen einer ID ersetzt die Data-Zeichenfolge, sodass auch Bindungen und andere Raster, die den gleichen Satz überwachen, aktualisiert werden. Die Mitgliedschaft verwendet wörtlich `(',' + value + ',').includes(',' + id + ',')`: `C1` stimmt nicht überein `C10`, und Interpunktion ist kein regulärer Ausdruck. IDs müssen nicht leere Zeichenfolgen ohne Kommas sein.

## Umfang

Diese Lektion ändert jeweils die Mitgliedschaft eines sichtbaren Kunden; es müssen nicht alle Datensätze geladen sein. IDs, die in den aktuell geladenen Zeilen fehlen, bleiben in dem Satz. Das Entfernen einer Spalte aus der Struktur löscht die Data-Zeichenfolge nicht. Diese externen Spalten sind keine Zeilenfelder und werden von gewöhnlicher Feldsortierung und Suche ausgeschlossen. Massenzuweisung, Vereinigungen und Unterschiede liegen außerhalb dieser Lektion.

## Sätze mit Suche kombinieren

Fügen Sie zunächst die Spalten hinzu und geben Sie Acme an John und Fred, Birch nur an John und Cedar nur an Fred.

- **John** zeigt Acme und Birch, einschließlich Kunden, die mit anderen Verkäufern geteilt werden.
- **John und Fred** zeigt nur Acme: Schnittmenge, keine Vereinigung.
- **Alle** entfernt nur den Satzfilter; Mitgliedschaften und alle Suchvorgänge bleiben unverändert.

Typ `Birch` im Suchfeld des Gitters. John zeigt weiterhin Birch an, während John und Fred keine Zeilen anzeigt. Wählen Sie Tutti: Birch bleibt sichtbar, da die Suche noch immer aktiv ist. Löschen Sie die Suche, um alle Kunden erneut anzuzeigen.

Das gewöhnlich gebundene `setFilter` Parameter enthält Kontrollkästchen-Spaltenfelder: `john`, `john,fred`oder eine leere Zeichenkette. Die `filterSets` Methode stellt sicher, dass diese Spalten vorhanden sind, bevor sie geändert wird. Das Gitter löst ihre `checked` Pfade auf und kombiniert ihre ID-Zugehörigkeiten mit AND. Ihre Basis `filter`, Suche und Set-Beitrag bleiben separat; das Löschen oder Ersetzen des einen löscht die anderen nicht.

Wenn Sie John abwählen, während John angezeigt wird, verschwindet diese Zeile sofort aus der Ansicht, bleibt aber in der Kunden-Bag. Externe Änderungen an den Set-Zeichenketten aktualisieren auch die Ansicht. Keine Zeilen werden durch Filterung kopiert, gelöscht oder umgeschrieben.

Set-Filterung erfordert derzeit eine vollständige resident Bag. Ein Gitter mit `windowInfo` lehnt einen nicht leeren `setFilter` ab, anstatt so zu tun, als wären geladene Zeilen das vollständige Ergebnis. Remote-Set-Filterung erfordert einen zukünftigen Anbietervertrag.
