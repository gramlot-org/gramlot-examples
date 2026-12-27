# Gemeinsame Data mit nativen Feldern bearbeiten

**Probieren Sie es aus:** Bearbeiten Sie ein Feld und verlassen Sie es. Vergleichen Sie die akzeptierte Data unten; aktivieren Sie Live-Bearbeitung, um Updates während der Eingabe zu sehen.

Ein Formular zeigt die Data an, die von jedem Steuerelement geschrieben wird. Schalten Sie **Live** ein und aus: Sie lernen, wann die Eingabe Data aktualisiert und ob jedes Steuerelement Text, eine Zahl oder eine Liste schreibt.

**Verwendet:** Source, Data, Pointer und native Bindung. Keine Endpoint-Aufrufe.

<details>
<summary>Weitere Details</summary>

**Ziel:** Beobachten Sie, wann ein Steuerelement Data schreibt und welchen Typ es schreibt.

**Vor dieser Lektion:** [e06 · Forms](../../00-html_svg/02-native_controls/01-forms.md), [b01 · Pointer](../01-paths_and_updates/01-pointers.md).

## Seite lesen

Text und Textarea schreiben Strings; Number/Range schreiben Zahlen oder null für einen leeren Wert; Daten behalten ihre String-Darstellung. Einfachauswahl schreibt einen Wert, Mehrfachauswahl eine Liste. Das Kontrollkästchen steuert `live` für die anderen Felder.

```python
form.input(type=kind, value=f"^.{key}", live="^.live", id=key)
```

Die Werte auf der rechten Seite lesen dieselben Pfade. Es gibt keinen Application-Input-Scraping-Handler.

Python erstellt Source auf dem Server; sein JavaScript-Pendant erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und jede Logik werden im Browser ausgeführt; Python-Strings, die JavaScript enthalten, werden nicht von Python ausgeführt.

## Probieren Sie es aus und prognostizieren Sie das Ergebnis

1. Wenn Live deaktiviert ist, geben Sie Text ein, ohne ihn zu verlassen: Die Data-Anzeige bleibt "Edit me". Verlassen Sie das Feld: Es aktualisiert sich.
2. Aktivieren Sie Live und geben Sie erneut ein: Die Anzeige folgt jedem Input-Event.
3. Wählen Sie Größe L und ändern Sie Topics: Data speichert einen Wert und eine Liste.

## Ändern Sie es und überprüfen Sie sich selbst

Löschen Sie Number bei aktiviertem Live und geben Sie dann 7 ein.

**Antwort:** Das leere Steuerelement schreibt null (seine Anzeige ist leer), dann numerisch 7. Es schreibt nicht die Strings `"null"` oder `"7"`. Ein Datum ist immer noch ein Datum-String; Bearbeitung macht es nicht zu einem Python-datetime.

## Dasselbe Beispiel über Phasen hinweg

In e06 bearbeitet der Browser nur native Steuerelement-Werte. Hier `value="^.text"` und der Beispiel-Data-Begleiter ersetzt den Literalwert und verbindet die Bearbeitung mit dem Anwendungsstatus. Die gespiegelte Anzeige benötigt nur einen weiteren Pointer; es wird keine Pro-Steuerelement-Kopierroutine eingeführt.

## Grenzen und nächster Schritt

Verwenden Sie `change`/ Verlassen Sie das Feld für den nicht-Live-Test; verlassen Sie sich nicht darauf, dass Enter in jedem nativen Steuerelement identisches Verhalten aufweist. Browser-Validierung und Picker-Präsentation variieren.

Fortfahren mit [b05 · Checkbox und Radio](02-checkbox_radio.md). Das [Datenbindungs-Handbuch](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) erklärt den vollständigen Vertrag.

**Beispieldaten:** `01-native_editing_data.tytx` stellt die initiale Bag in Python und JavaScript bereit. Interface-Defaults initialisieren den UI-Status; Bindings behandeln spätere Bearbeitungen.

</details>
