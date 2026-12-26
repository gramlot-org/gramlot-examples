# Erstellen Sie eine vollständige Ereignisseite

**Probieren Sie es aus:** Verwenden Sie die Seitennavigation, prüfen Sie den Zeitplan und öffnen Sie eine Frage. Diese vollständige statische Seite kombiniert die kleinen HTML- und SVG-Techniken aus den früheren Lektionen.

Eine vollständige Ereignisseite, die die HTML- und SVG-Teile aus diesem Abschnitt kombiniert. Sie lernen, wie Sie eine größere Seite in kleine Aufbaumethoden organisieren. Später **Vollständige Seite mit Bindung** macht die gleiche Seite gemeinsamen Daten folgen.

**Verwendet:** Source und natives HTML/SVG. Keine Datenbindung.

<details>
<summary>Weitere Details</summary>

**Ziel:** Stellen Sie eine vollständige statische Seite aus bereits verstandenen Source-Abschnitten zusammen.

**Vor dieser Lektion:** [e04 · Semantische Seite](../01-html_basics/04-semantic_page.md), [e07 · Native Offenlegung](../02-native_controls/02-native_disclosure.md), [e09 · SVG-Komposition](../03-svg/02-svg_composition.md), [e11 · Statischer Bericht](02-static_report.md). 

## Lesen Sie die Seite

`main` ruft Hilfsfunktionen für Header, Hero, Highlights, Zeitplan, Sprecher, Karte und FAQ auf. Der Zeitplan und die Sprecherkarten lesen lokale Tupel. Native Ankerlinks verbinden die Navigation mit Abschnitts-IDs; die Karte ist eine SVG-Illustration.

Python erstellt Source auf dem Server; sein JavaScript-Pendant erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und jede Logik werden im Browser ausgeführt; Python-Strings, die JavaScript enthalten, werden nicht von Python ausgeführt.

## Probieren Sie es aus und prognostizieren Sie das Ergebnis

1. Folgen Sie dem Zeitplan und zählen Sie drei Sitzungen; Sprecher zeigt Mira und Theo.
2. Öffnen Sie die FAQ zur Karte: Sie sagt, die Karte ist nicht interaktiv. Es gibt keine Buchungsaktion.

## Ändern Sie es und überprüfen Sie sich selbst

Fügen Sie ein viertes Sitzungs-Tupel hinzu, ändern Sie dann die Tabellenüberschrift von „Drei kurze Sitzungen“ in „Vier kurze Sitzungen“.

**Antwort:** vier Zeilen erscheinen nach dem Neuladen; die Bildunterschrift erfordert eine eigene Bearbeitung, da sie wörtlich gemeint ist. Das Hinzufügen eines Sprechers zu einer Sitzung fügt nicht automatisch eine Sprecherkarte hinzu: `SPEAKERS` ist ein separater Datensatz.

## Das gleiche Beispiel über Phasen hinweg

Behalten Sie diese Seite als die frühere Phase. In **0.2.0**, [b11 · Vollständige Seite mit Bindung](../../02-binding/04-complete_page.md) überprüft die Ereignisseite: Ein Datentitel steuert mehrere Texte, eine Sprecherflagge steuert sowohl Zeile als auch Karte, und eine FAQ-Flagge steuert jede Antwort. Diese gemeinsamen Zeiger eliminieren separaten Aktualisierungscode für jedes Ziel; die neuen Steuerelemente machen die spätere Seite reicher, nicht universell kürzer.

## Grenzen und nächster Schritt

„Vollständig“ bedeutet ein zusammengesetztes Beispiel der Funktionen in dieser Phase, keine Buchungsanwendung oder Abdeckung aller Gramlot-APIs.

Fortfahren mit [e13 · Live Source-Spielplatz](../../07-tools/01-live_source.md). Siehe auch [Autorenreferenz](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) erläutert den vollständigen Vertrag.

</details>
