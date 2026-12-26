# Boolesche Werte und Einzelauswahl

**Probieren Sie das aus:** Aktivieren Sie das Kontrollkästchen, wählen Sie dann eine Funkoption aus. Die Anzeige zeigt den booleschen Wert und den in Data gespeicherten ausgewählten Code.

Kontrollkästchen und Optionsschaltflächen steuern boolesche Werte. Sie erfahren, wie Sie Ja/Nein-Auswahlmöglichkeiten darstellen und wie Optionsschaltflächen eine einzelne Auswahl beibehalten.

**Verwendet:** Source, Data, Zeiger und native Bindung. Keine Endpunktaufrufe.

<details>
<summary>Weitere Details</summary>

**Ziel:** Modellieren Sie Kontrollkästchen und eine Optionsschaltflächengruppe als boolesche Data.

**Vor dieser Lektion:** [b04 · Natives Bearbeiten](01-native_editing.md).

## Lesen Sie die Seite

Der gebundene Wert eines Kontrollkästchens `value` ist boolesch. Jede Funkoption hat einen separaten booleschen Pfad; `group="plan"` macht sie sich gegenseitig ausschließend. Die Runtime stellt den Namen der DOM-Gruppe bereit.

```python
row.input(type="radio", group="plan", value=f"^.plan.{key}", id=key)
```

Nur `.plan.plus` beginnt wahr. Basic und Team beginnen null; wenn man eine auswählt, wird sie wahr geschrieben und der zuvor ausgewählte Pfad falsch geschrieben.

Python erstellt Source auf dem Server; sein JavaScript-Pendant erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und jede Logic werden im Browser ausgeführt; Python-Strings mit JavaScript werden nicht von Python ausgeführt.

## Probieren Sie es aus und prognostizieren Sie das Ergebnis

1. Newsletter ist aktiviert, Papierrechnung ist aus und Plus ist ausgewählt.
2. Wählen Sie Team: Plus wird falsch, Team wird wahr, Basic bleibt leer.
3. Wählen Sie Basic: Basic wird wahr, Team wird falsch, Plus bleibt falsch.

## Ändern Sie es und überprüfen Sie sich selbst

Fügen Sie `("pro", "Pro")` zu `PLANS` hinzu und schließen Sie `plan.pro` in die angezeigte Schlüsselliste ein.

**Antwort:** die neue Funkoption tritt der gleichen Gruppe bei. Bei Auswahl wird sie wahr und die alte Auswahl wird falsch. Keine manuelle Schleife, die alle Funkoptionspfade löscht, ist erforderlich.

## Grenzen und nächster Schritt

Der gebundene Wert einer Funkoption ist keine String-Enumeration. Nicht ausgewählte Pfade müssen nicht alle falsch geschrieben worden sein. Verwenden Sie den vorhandenen `group` Vertrag statt manuell einen gemeinsamen nativen Namen zuzuweisen.

Fahren Sie fort mit [b06 · Stil und Sichtbarkeit](../03-presentation/01-style_and_visibility.md). Das [Datenbindungs-Handbuch](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) erklärt den vollständigen Vertrag.

**Beispieldaten:** `02-checkbox_radio_data.tytx` liefern die anfängliche Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Zustand; Bindungen handhaben spätere Bearbeitungen.

</details>
