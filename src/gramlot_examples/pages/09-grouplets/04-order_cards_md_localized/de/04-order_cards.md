# Bestellkarten

Bereiten Sie eine Bestellung für zwölf Workshop-Leuchten vor: bestätigen Sie den Kundenkontakt, prüfen Sie die Rechnungsadresse und arrangieren Sie die Lieferung zum Workshop. Jede Karte bietet eine erkennbare Grenze für eine zusammenhängende Gruppe von Feldern. Ihre Kopfzeile bleibt verfügbar, wenn die Felder eingeklappt werden. Die nachstehende Anleitung folgt immer denselben Daten.

## Versuchen Sie den vollständigen Workflow

1. Ändern Sie den Kundennamen; der Kartentitel und die Anleitung werden zusammen aktualisiert.
2. Korrigieren Sie die Workshop-Stadt und die Entladehinweise. Die Rechnungsadresse bleibt
   unverändert, da jede Karte einen eigenen Datenpfad hat.
3. Ankreuzen **Überprüft** in jeder Kunden-, Rechnungs- und Lieferkopfzeile nach Überprüfung
   dieses Abschnitts. Die Beschriftung wird deklariert mit `checkboxLabel="Reviewed"`.
   Der Zähler meldet die drei überprüften Abschnitte. Das externe Delivery reviewed
   Kontrollkästchen bearbeitet denselben Status wie die Lieferkopfzeile.
4. Falten Sie die Workshop-Adresse, dann das übergeordnete Delivery-Element. Öffnen Sie das übergeordnete Element erneut: die
   Adresse bleibt eingeklappt. Enter oder Leertaste aktiviert das Chevron; durch Klicken auf den eingeklappten
   Titel wird die Karte erweitert. Das externe Fold delivery Kontrollkästchen funktioniert auch.
5. Laden Sie Bestellkarten neu. Source wird erneut abgerufen, aber Entwürfe, Überprüfungsmarkierungen und Foldstatus
   befinden sich in Data und werden wiederhergestellt. Das Falten allein führt zu keiner Anfrage.

## Source und Eigentümerschaft

`order_cards` gibt die Kundenkarte mit verfassten Feldern und zwei remote gefüllte Adress-/Lieferkarten zurück. `order_delivery_fields` setzt die verschachtelte Workshop-Karte zusammen. `order_address_fields` wird für Rechnungs- und Versandadresse wiederverwendet. Alle Python
`@source` Definitionen befinden sich in Code, mit einer entsprechenden JavaScript-Seite.

Die Kundenkopfzeile ist oben; die Rechnungskopfzeile ist links und die Lieferkopfzeile rechts. Eingeklappte Seitenkopfzeilen werden in einer Zeile angeordnet. `title` verwendet eine gewöhnliche Datenbindung; keine kartenspezifische Titelvorlage ist erforderlich. `collapsed` und `checkbox`
verwenden schreibbare ^-Zeiger, relativ zum Datenpfad jeder Karte. Schreibgeschützte/wörtliche Parameter erhalten keinen separaten lokalen Status. Sample Data wird durch den Standard-Namen `_data.tytx` initialisiert.

## Referenz und Umfang für ältere Versionen

Basierend auf `projects/gnrcore/packages/test/webpages/gnrwdg/test_grouplet_card.py`besonders test_0_plain, test_3_sides, test_4_bound_state und test_5_nested, sowie
`gnrjs/tests/grouplet_card.test.js` und `gnrpy/tests/web/grouplet_card_test.py`. Im Gegensatz zu den relativen Zustandspfaden des Anrufers folgen alle Karteparameter der gewöhnlichen Gramlot-Datenpfadauflösung. Verwenden Sie boolean collapsible/collapsed, nicht 'closed'.

Überprüfungsmarkierungen sind eine lokale Checkliste, keine Validierung oder ein Datenbankcommit. Dieses Increment enthält noch nicht menu/Clear, Inline-Dokumentation, useForm, Autospeichern oder das Laden von Ressourcenprofilen. Dies sind separate geplante Increments.
