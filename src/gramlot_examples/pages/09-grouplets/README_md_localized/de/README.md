# Grouplets in realen Bearbeitungsworkflows

- [Kundenintegration: Kundendetails anpassen](01-remote_fragment.md): Kundentyp ändern, Kontaktdetails bearbeiten und zum vorherigen Typ zurückkehren: Der Entwurf bleibt verfügbar.
- [Bestelladressen: einen Editor zweimal wiederverwenden](02-independent_instances.md): Lieferadresse für eine Bestellung bearbeiten, während ihre Rechnungsadresse unverändert bleibt.
- [Serviceeinsatz: Ortsdossier zusammenstellen](03-nested_fragments.md): Ortskontakt, Adresse und Zugangsinformationen bearbeiten, dann den zusammengestellten Bereich neu laden, ohne den Entwurf zu verlieren.

Basierend auf den Legacy-Adress-/Kontakt- und verschachtelten Grouplet-Tests. Jede Seite enthält vollständige Python @source-Methoden, ein JS-Pendant und Beispiel-Data. Verwenden Sie den entsprechenden Grouplets-Core-Entwicklungs-Build. Entwurfbearbeitung impliziert nicht das Speichern in der Datenbank.

## Bestellübersicht mit Karten (g04)

Ein vollständiges Kunden-/Rechnungs-/Lieferdossier demonstriert groupletCard-Header, unabhängige Überprüfungskontrollkästchen, verschachtelte Einblendung, alle Header-Seiten, gemeinsame Adresse @source und eine Remote-Aktualisierung, die den Entwurf erhält. Siehe 04-order_cards.md.


## Versandschalter mit Kartenfunktionen (g05)

Eine vollständige Versandwerkbank fügt benutzerdefinierte Header-Menüaktionen und bestätigtes Löschen hinzu. Versuchen Sie Löschen für übergeordnete/verschachtelte Elemente, Abbrechen und die Rechnungssperre; überprüfen Sie erhaltene Bestellung, Rechnung, Verfolgung und Zustand von Faltung/Überprüfung. Python @source shipping_card und
shipping_address sind im Code enthalten, mit einer Schritt-für-Schritt-Erklärung.


## Kundenübergabe mit Inline-Leitfäden (g06)

Vollständige Kunden-, Liefer- und verschachtelte Adressformulare enthalten aussagekräftige Markdown-Leitfäden. Lieferinstruktionen nennen den aktuellen Kontakt/Ziel über Data. Versuchen Sie Tastaturöffnung, Leitfäden auf eingeklappten Karten, Ausblenden und Neuladen unter Beibehaltung des Entwurfs. Die drei erforderlichen Python @source-Methoden sind im Code enthalten.
