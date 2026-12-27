<a id="ge-db-grid-03"></a>
# Grid bei einer Datenbankabfrage

> **Was Sie lernen** — Legen Sie das Ergebnis einer Serverabfrage in Data ab und zeigen Sie es in einem Grid an: `dataRpc` → `.selection` → Grid gebunden an `.selection.rows`.

Die Seite liest `invc.invoice_row` aus der schreibgeschützten Kopie von `test_invoice_pg_xl`
(60.179 Rechnungen, 410.429 Rechnungspositionen) über das vorhandene Asqueel-Modell.

## Drei Schritte

1. **`dataRpc`** ruft den Endpunkt auf `load_rows` wenn die Seite startet, wenn
   **Max. Zeilen** sich ändert (`limit="^.limit"`) und wenn **Neu laden** ausgelöst wird `.reload`.
   Der Endpunkt führt eine Abfrage aus und gibt einen Bag zurück: `rows`, `count` und `requested`.
2. **`.selection`** empfängt diesen Bag (`result_path=".selection"`). Die Statusleiste
   bindet an `.selection.requested` und `.selection.count`.
3. **Das Grid** ist ein `frameGrid` mit `storepath=".selection.rows"`. Jeder Datensatz ist
   eine Zeile, deren Felder Knotenattribute sind (`rowMode="attributes"`).

Die Spalten stammen aus Relationen der Rechnungsposition: Kundenname und Bundesstaat folgen
`@invoice_id.@customer_id`, Rechnungsnummer und Datum folgen `@invoice_id`, Produktcode und Beschreibung folgen `@product_id`. Menge, Stückpreis und Summe sind die gespeicherten Rechnungspositionswerte.

## Resident Data

Alle zurückgegebenen Zeilen bleiben im Browser. Das Scrollen rendert nur den sichtbaren Ausschnitt; Suche und mehrstufiges Sortieren funktionieren auf jeder geladenen Zeile ohne neue Abfrage. Wählen Sie 100 bis 100.000 Zeilen (Standard 1.000), um zu sehen, wie sich die Größe der Auswahl beim Laden und Suchen ändert. Ein fehlgeschlagenes Neuladen meldet den Fehler und behält die letzte Auswahl bei.

## Code lesen

In **Code**, wählen Sie eine Sprache aus und folgen Sie denselben drei Teilen. Das Grid bindet an die Zeilen, seine untere Symbolleiste zeigt die geladene Anzahl an, und der Endpunkt liest die angeforderte Anzahl von Datensätzen. Die Abfrage folgt den Kunden- und Produktrelationen auf dem Server. Sortierung und Suche funktionieren auf den bereits geladenen Zeilen.
