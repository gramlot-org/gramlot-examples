# Spaltenfilter

Öffnen Sie den Trichter daneben **Stadt**. Zunächst hat Mailand 2 Kunden, Turin 2, Rom 1 und Leer 1. Alle Werte sind erlaubt, bis Sie die Auswahl ändern.

## Versuchen Sie die Zusammensetzung

1. Drücken Sie **Keine**, dann überprüfen Sie **Mailand** und **Turin**: Werte innerhalb einer Spalte kombinieren sich mit ODER.
2. Öffnen Sie **Kategorie**, wählen Sie nur **Einzelhandel**: verschiedene Spalten kombinieren sich mit UND.
3. Öffnen Sie Stadt erneut: Die Anzahl beträgt jetzt Mailand 1, Turin 1, Rom 0, Leer 1. Sie respektieren die Kategorie, ignorieren aber absichtlich die eigene Auswahl der Stadt. Sie können eine weitere Stadt hinzufügen, ohne den aktuellen Filter zu löschen.
4. Wählen Sie **John e Fred** um die beiden ID-Mengen ebenfalls zu schneiden. Suchen Sie nach einem Kundennamen, um die gleiche Ansicht weiter einzugrenzen.
5. Wählen Sie **Tutti**: nur die Mengenbeschränkung verschwindet; Suche und Spaltenuswahlen bleiben erhalten.

**Zurücksetzen** löscht nur die offene Spalte. **Keine** ist ein aktiver Filter, der keine Zeilen entspricht, keine Anforderung zum Löschen. **Alle** wählen die aufgelisteten Werte explizit aus. Ausgewählte Werte bleiben im Menü selbst bei Anzahl null oder wenn kein entsprechender Datensatz in der Bag verbleibt. Der Trichter und die Kopfzeilenkante markieren einen aktiven Filter. Escape schließt das Popup und gibt den Fokus an die Schaltfläche zurück.

## Lesen Sie den Code

`columnFilters=True` aktiviert die gemeinsamen Rasterheader-Menüs; das Beispiel erstellt keine Menüs, zählt Zeilen oder verdrahtet Browserereignisse. `frameGrid` stellt das normale Suchsteuerelement bereit. `setFilter` verwendet die externen John/Fred-Kontrollkästchen-Spalten, die in Kundensätze eingeführt wurden. Ihre abgekürzten Beschriftungen behalten vollständige `title` Bezeichnungen bei.

Der benachbarte `_data.tytx` stellt sechs erfundene Kunden und die anfänglichen Mitgliedschaftszeichenfolgen bereit. Alle sechs Zeilen befinden sich bereits in der ansässigen Bag. Ein Raster mit `windowInfo` lehnt ab `columnFilters=True`: Ein geladenes Fenster kann nicht vollständige unterschiedliche Werte und Anzahlen bereitstellen.

## Was ein Count bedeutet

Jede Anzahl wendet Basisfilter UND Suche UND Mengen UND alle anderen Spaltenfilter an. Sie schließt nur den Filter der aktuellen Spalte aus. Das Bearbeiten einer Zeile oder einer Menge berechnet Anzahlen und sichtbare Zeilen neu, einschließlich Änderungen an derzeit ausgeblendeten Datensätzen. Filter schreiben niemals Datensätze um oder löschen Mitgliedschaften.

Auswahlen vergleichen eingegebene Werte statt formatierte Beschriftungen. Leerer Text und Null-Werte teilen die **Leer** Option; Null und falsch sind gewöhnliche Werte. Zahlen, boolesche Werte und Daten behalten ihre Typen. Aggregierte Zellen, Remote-Facetten und Massen-Datensatzänderungen sind außerhalb dieses Beispiels.

### Suchen Sie im Popup

Das Popup verwendet frameGrid mit denselben searchBox- und Theme-CSS wie das äußere Grid. Sein gemeinsames Gramlot-Grid zeigt: Kontrollkästchen, Wert und Zeilenanzahl. Die gemeinsame searchBox (Wert und Lupe) grenzt nur dieses innere Grid ein, mit literaler Groß-/Kleinschreibung-unabhängiger Suche. Verborgene Auswahlen bleiben ausgewählt; das Löschen dieser Suche stellt die Liste wieder her, ohne die Hauptgrid-Suche oder ihre Kriterien zu ändern. Alle und Keine wirken auf alle Werte der Spalte ein, einschließlich Werte, die durch die Popup-Suche verborgen sind; Zurücksetzen entfernt nur dieses Spaltenkriterium. Klicken Sie auf Wert oder Zeilen, um die Auswahlmöglichkeiten zu sortieren. Das Popup verwendet seine Grid-Instanz wieder, wenn es erneut geöffnet wird.

## Daten und Zeiträume

Öffnen **Beigetreten**. Eingeben **März 2026** in **Von** (**marzo 2026** mit italienischem Gebietsschema): Der gemeinsame Datums-Editor füllt Von mit 1. März und Bis mit 31. März. Drei Kunden bleiben. Sie können auch den Kalender, ein lokalisiertes Datum oder einen relativen Zeitraum wie **letzten Monat** (bezogen auf heute) verwenden. Dies benötigt nur `dtype="D"` auf der Spalte: Bereichssteuerelemente werden vom Grid bereitgestellt.

Beide Endpunkte sind einschließlich; das Leerlassen eines Endpunkts bedeutet ein offenes Ende. Leere Daten stimmen nicht mit einem Bereich überein. Das Ändern eines gültigen Bereichs wählt alle Daten in diesem Bereich aus; einzelne Kontrollkästchen verfeinern ihn dann. Das erneute Überprüfen aller Daten kehrt zum reinen Bereich zurück, sodass neue Daten darin auch übereinstimmen. Die Zähler schließen immer noch das gesamte Kriterium „Beigetreten“ aus und berücksichtigen alle anderen Filter.

Das Löschen von Von löscht auch Bis und behält die überprüften Daten als explizite Auswahl bei. **Zurücksetzen** entfernt stattdessen sowohl den Bereich als auch die Datumauswahl. Ungültiger oder unvollständiger Text und umgekehrte Endpunkte behalten den zuletzt akzeptierten Filter bei und zeigen einen Fehler an. Für Datetime-Spalten ist der gesamte Endpunkt-Tag enthalten, wobei die gleiche Zeitzonen-Konvention wie bei ihrer Anzeige verwendet wird.

Das Popup verwendet `dateTextBox(value="^.from", period_to=".to")`: `period_to` ist das relative Datenziel für das Ende eines akzeptierten Zeitraums. Ohne es akzeptiert eine dateTextBox ein einzelnes Datum. Die Seite selbst hat keine Datums-Analyse oder Filter-Handler.

Die Suchbeschriftung befindet sich außerhalb der Eingabekapsel. Sein kleines Chevron öffnet das gemeinsame Labelbox-Menü (`lbl_value`/`lbl_values`), auch von Gruppenüberschriften verwendet; das Grid-Popup verwendet die gleiche searchBox und das gleiche CSS.
