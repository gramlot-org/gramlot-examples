# Zwei Gitter, unabhängige Ansichten

Die Gitter zeigen die **gleichen Bag-Knoten** durch zwei unabhängige Sammlungsansichten an. Die erste beginnt nur mit Furniture, sortiert nach Kategorie aufsteigend und Menge absteigend. Die zweite beginnt mit Menge >= 2, sortiert nach Menge absteigend und Einzelpreis aufsteigend.

## Probieren Sie es

- Suchen, sortieren oder ziehen Sie Zeilen in einem Gitter. Das andere behält seinen eigenen Filter und seine Sortierung bei.
- Klicken Sie **Menge von Leinen-Stuhl umschalten**. Beide Ansichten sehen den gleichen aktualisierten Datensatz:
  Bei null bleibt er in Furniture und verlässt die mengenfiltrierte Ansicht. Umschalten Sie
  wieder, um ihn zurückzubringen. Kein Datensatz wurde durch Filtern kopiert oder gelöscht.
- Größe einer Zeile ändern: ihre Höhe gehört auch zu diesem Gitter.
- Löschen Sie eine Suche: Nur diese Ansicht zeigt alle Zeilen an und behält ihre aktuelle Sortierung bei.

## Gemischte aufsteigende und absteigende Sortierung

1. Klicken Sie **Kategorie**: aufsteigend, Priorität 1.
2. Umschalt+Klick **Menge**: aufsteigend, Priorität 2.
3. Umschalt+Klick **Menge** erneut: absteigend, immer noch Priorität 2.

Das Ergebnis ist **Kategorie ↑ 1, Menge ↓ 2**. Ein einfacher Klick wählt eine einzelne Sortierspalte; Umschalt+Klick behält die anderen bei. Jeder aktive Header zeigt seinen Pfeil und seine Prioritätsnummer. Eingabe/Leertaste auf einem fokussierten Header hat das gleiche Verhalten, einschließlich Umschalt. Das Ziehen einer Zeile wechselt nur diese Ansicht zur manuellen Sortierung.

## Code lesen

Beide frameGrid-Deklarationen verwenden `.rows`. Jede Grid-Source besitzt einen
`BagCollectionView`; das übergeordnete Element `BagCollectionStore` liefert die ursprünglichen Knoten und ihre Änderungsbenachrichtigungen. Sortierindizes und Filter werden nicht auf den gemeinsam genutzten Geschäftsknoten gespeichert. Die Grid-Struktur bleibt normale Data.

`sortedBy` und `filter` sind deklarative Anfragen. Das Beispiel liefert unterschiedliche Anfangswerte; reaktive Bindungen können später Anfragen stellen, indem diese Werte geändert werden. Aktuelle interaktive Kriterien gehören zur Ansicht und schreiben nicht auf diese Parameter zurück. Die Filterung numerischer/Datumswertanalyse erbt das Browser-Gebietsschema.

Die Zellen bleiben schreibgeschützt. Die Schaltfläche verwendet eine normale Logic-Methode, um den gemeinsamen Bag zu ändern. Neu laden stellt die Beispielzeilen und die zwei anfänglichen Ansichten wieder her; es gibt keine Datenbankenspeicherung oder Remote-Filterung in diesem Beispiel.
