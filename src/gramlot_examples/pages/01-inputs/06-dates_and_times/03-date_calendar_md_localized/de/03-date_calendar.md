# Inline- und Popup-Kalender

**Probieren Sie es aus:** Wählen Sie einen Tag im Inline-Kalender aus und öffnen Sie dann den Popup-Kalender. Beide Kalender und das Textfeld folgen demselben Datum.

Wählen Sie einen Tag oder geben Sie ein Datum ein. Der Inline-Kalender, das Popup und das reine Textfeld teilen denselben Data-Wert. Erfahren Sie, wann Sie einen Kalender neben der Seite oder in einem Datumsfeld verwenden.

**Verwendet:** die 0.3-Eingabesammlung, Labelbox und typisierte Data-Bindings. Keine Endpunkte, Speicher oder Validierungs-Engine.

<details>
<summary>Weitere Details</summary>

```python
fields.dateTextBox(value="^date", lbl="With popup")
fields.dateTextBox(value="^date", lbl="Text only", calendar=False)
fields.dateCalendar(value="^date", lbl="Choose a day")
```

`dateTextBox` hat standardmäßig eine Kalenderschaltfläche (`calendar=True`). `dateCalendar` zeigt denselben Kalender direkt auf der Seite an. Alle drei Deklarationen verwenden denselben Zeiger: Das Auswählen oder Eingeben eines Datums aktualisiert jede Ansicht. Data enthält ein Zivildatum (`D`), niemals die formatierte Beschriftung. **Löschen** schreibt null; **Heute** und die Eingabe in natürlicher Sprache verwenden das heutige lokale Datum im Browser. Der initiale Beispielwert legt den Referenztag nicht fest. Eine Anwendung kann explizit bereitstellen `workdate` wenn ein anderes Arbeitsdatum beabsichtigt ist.

Verwenden Sie die Pfeile zum Durchsuchen von Monaten. Im Tagesraster verschieben Pfeiltasten um Tag/Woche, Pos1/Ende verschieben zum Montag/Sonntag, Bild-Auf/Bild-Ab ändern den Monat, und Eingabe oder Leertaste wählt aus. Die Navigation allein hinterlässt Data unverändert. Alt+Unten öffnet den Kalender des Textfelds; Escape schließt ihn und gibt den Fokus auf das Feld zurück. Eine Popup-Auswahl speichert das Datum sofort. Ungültiger Text bleibt ein Entwurf, bis er korrigiert oder abgebrochen wird.

Der Kalender hat Wochen mit Montag zuerst; Monat-/Tag-Beschriftungen folgen dem Seiten-Gebietsschema (`it-IT` hier). **Schreibgeschützt** sperrt alle drei Steuerelemente. Verwenden Sie Einstellungen (⚙) in der Galerie-Fußzeile, um Labelpositionen zu vergleichen. Der Kalender teilt die `lbl_position`, `lbl_` und `box_` Vertrag der anderen Eingaben. Karten bleiben innerhalb von 24rem und Textfelder innerhalb von 14rem.

**Beispieldaten:** `03-date_calendar_data.tytx` liefert die initiale Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Status; Bindings behandeln spätere Bearbeitungen.

</details>
