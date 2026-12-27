# Mehrere Kunden

Wählen Sie einen Status aus und öffnen Sie dann **Kunden** und aktivieren Sie mehrere Einträge. Das Popup bleibt offen, und der Absatz zeigt ihre durch Kommas getrennte Schlüssel an. Escape schließt das Popup.

`dbSelect` wählt einen Status aus. `checkBoxText` fordert an **alle** Kunden ab, die entsprechen
`condition`. Der aktuelle Status wird weitergeleitet über `condition_state`. Dies ist ein Asqueel-Beispiel: SQL-Bedingungen sind eine Asqueel-Funktion. Der Server wendet die Datenbankzugriffsregeln an.

Die vollständige Liste ist für begrenzte Auswahlmengen geeignet, nicht zum Durchsuchen einer großen unbegrenzten Tabelle. Dieses Steuerelement bietet keine Remote-Suche oder Pagination.

Das Ändern des Status lädt die Auswahlmöglichkeiten neu. Bereits ausgewählte Codes bleiben erhalten; solche, die in den neuen Optionen fehlen, erscheinen als Codes in der Zusammenfassung. Löschen Sie die Auswahl explizit, wenn die Anwendung dies bei einer Statusänderung erfordert.

`value` enthält Schlüssel, während sein `_dv_displayedValue` Attribut die derzeit verfügbaren Beschriftungen enthält. Dies ist derselbe Wertvertrag wie die lokale Kontrollkästchen-Gruppe. Verwenden Sie für einen Anwendungsendpunkt statt des konfigurierten Datenbankdienstes
`method`: zurückgeben `{rows, identifier, caption}` für die komplette zulässige Liste.
