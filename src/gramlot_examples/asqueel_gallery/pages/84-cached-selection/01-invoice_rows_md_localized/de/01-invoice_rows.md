<a id="ge-db-grid-cached-01"></a>
# Nur Asqueel · zwischengespeicherte Rechnungszeilen

Das Gitter liest Rechnungszeilen, die mit Kunden, Rechnungen und Produkten aus der lokalen XL-Basiskopie verknüpft sind. Wählen Sie bis zu 500.000 Zeilen; die Fixture enthält 410.429.

Bis zur im Gitter angezeigten Schwelle wird die Auswahl vollständig geladen. Darüber hinaus materialisiert Asqueel einen nummerierten Snapshot in seinem Cache-Schema. Der Browser behält normalerweise nur 200 Zeilen bei. Eine Scroll-Anforderung lädt ein anderes Fenster; Antworten ersetzen den kleinen Bag. Header und Zeilennummern beschreiben die Serversumme.

Klicken Sie auf einen Spaltenkopf zum Sortieren; klicken Sie erneut, um die Richtung umzukehren. Shift-Klick auf einen anderen Header fügt ein Kriterium hinzu. Pfeile und Zahlen zeigen Richtung und Priorität an. Die Suche erfordert, dass alle Wörter in den Textspalten vorkommen; sie wird auf dem Server ausgeführt und unterscheidet sich von eingegeben numerischer/Datum-searchOn. Beide setzen den Scroll auf den Anfang zurück.

Zeitangaben zeigen Anzahl, Materialisierung, erstes Fenster bereit, Server-Fensterlese, Scroll-zu-bereit, Server-Suche, Suche-zu-bereit und Server-Sortierung. Client-bereit schließt Rendering aus; Suche gesamt umfasst das 200-ms-Debounce. Die Latenz des ersten Fensters ist nicht die vollständige Auswahlübertragungszeit. Die JSONL-Lektion bleibt für vollständige ansässige Auswahlen verfügbar.

Der Cache erfolgt pro Seite und wird beim Schließen gelöscht; Neu laden erstellt den Snapshot neu. Ein abrupter Server-Exit erfordert explizite Cache-Bereinigung. Nicht geladene Zeilenhöhen werden geschätzt. Dieses Experiment deaktiviert manuelle Zeilengröße/Neuanordnung und hat keine Bearbeitungen.

## Erkunden Sie die gleiche Auswahl nach Gruppe

Wählen Sie 1.000 Zeilen und öffnen Sie **Gruppierte Ansicht** auf der linken Seite. Wählen Sie einen Bundesstaat, um seine Rechnungszeilen anzuzeigen. Schließen Sie das Panel, um den Branch-Filter zu löschen. Wählen Sie **Flach**, ziehen Sie einen Datumskopf vom primären Gitter auf das gruppierte Gitter und wählen Sie Jahr und Monat. Ziehen Sie einen numerischen Betrag und wählen Sie **Summe**.
Verschieben Sie den Monat vor den Bundesstaat, wechseln Sie zu **Hierarchisch** und erweitern Sie einen Monat. Verwenden Sie das Menü Einstellungen des gruppierten Gitters, um den Plan in diesem Browser zu speichern. Kleine Auswahlen unter der Cache-Schwelle zeigen nur eine Zusammenfassung.
