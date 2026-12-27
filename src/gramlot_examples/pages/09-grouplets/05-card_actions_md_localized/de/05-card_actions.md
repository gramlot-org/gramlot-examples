# Kartenaktion

Verwalten Sie die Lieferung für Bestellung SO-1042, zwölf Workshop-Leuchten für North Workshop. Die Bestellungs- und Rechnungsübersicht bietet Kontext; die Lieferkarte gruppiert den Kontakt, das Zeitfenster und die Entladeanweisungen mit einem verschachtelten Adresseditor. Die Versandbesprechung folgt denselben Daten wie beim Bearbeiten.

## Probieren Sie den kompletten Arbeitsablauf aus

1. Öffnen **Aktionen** für Lieferungsregelungen. Wählen Sie **Lieferung am Morgen** und sehen Sie
   das Zeitfenster, die Anweisungen und die Statusänderung. **Kontaktnotiz vorbereiten** verwendet den
   aktuellen Kontakt/Telefon und zeigt eine Notiz in der Besprechung an; es sendet nichts.
2. Bearbeiten Sie die Adressstadt. Aktivieren Sie **Überprüft** und klappen Sie Lieferadresse zu.
3. Wählen Sie **Löschen** für Lieferungsregelungen und dann **Abbrechen**. Jedes Feld bleibt erhalten.
4. Wählen Sie Löschen erneut und **Bestätigen**. Der Kontakt, Telefon, Zeitfenster, Anweisungen
   und die verschachtelte Adresse werden geleert, einschließlich Felder in einer eingeklappten Karte.
5. Prüfen Sie, ob Bestellungsreferenz, Rechnungsadresse, Verfolgungsreferenz, Aktionsnotiz
   und Zustände eingeklappt/überprüft bleiben. Auch das bearbeitbare Bestellungsreferenzfeld in
   der Karte wird beibehalten: seine Bindung liegt außerhalb des Datenbereichs der Karte.
6. Aktivieren Sie **Bestellung in Rechnung gestellt — Löschen sperren**. Löschen ist auf beiden Kartenseiten deaktiviert;
   andere Menüaktionen bleiben nutzbar. Deaktivieren Sie, um es wieder zu aktivieren.
7. Geben Sie eine Adresse erneut ein und verwenden Sie dann den eigenen Löschbutton der verschachtelten Adresskarte: nur das
   Ziel wird gelöscht. **Versandkarten neu laden** erhält die aktuellen Daten.

## Quelle und Besitz

Python `@source shipping_card` deklariert die Karte, ihre gewöhnlichen `menu()`/`menuline`
Einträge und eine verschachtelte Karte. `@source shipping_address` stellt alle sechs Adressfelder bereit. Beide Methoden sind im Code enthalten, mit übereinstimmenden JavaScript-Definitionen. Der vorhandene Remote-Mechanismus lädt diese Fragmente; das Einklappen sendet kein RPC.

`delitem="^.canClear"` aktiviert den integrierten Löschen-Eintrag. Eine dataFormula leitet diesen booleschen Wert aus dem Rechnungskontrollkästchen ab. Auslassung/null blendet Löschen aus; false deaktiviert es. Benutzerdefinierte Header-Einträge werden als einzelnes direktes Popup-Menü erstellt. Menüs tiefer im Text behalten ihr gewöhnliches Verhalten.

Löschen verwendet den gemeinsamen Bestätigungsdialog und schreibt null nur über beschreibbare
`value` Zeiger im aufgelösten Data-Teilbaum der Karte. Es ersetzt die Bag nicht und liest keine Werte aus Browser-Eingaben. Externe Zeiger, `=` Lesebindungen, transformierte Zeiger und Nicht-Feld-Data werden beibehalten. Eine während der Bestätigung, Kartenentfernung oder eines Remote-Body-Austauschs erworbene Sperre bricht das ausstehende Löschen ab. Dies sind lokale Entwurfsaktionen ohne Formular-/Datenbankspeicher- oder Löschverhalten.
