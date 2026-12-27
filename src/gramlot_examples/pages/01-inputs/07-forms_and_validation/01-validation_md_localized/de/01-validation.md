# Erforderliche Werte und Länge

**Probieren Sie das aus:** Geben Sie einen Namen mit einem Zeichen ein und verlassen Sie das Feld. Der ungültige Entwurf bleibt sichtbar, während der akzeptierte Wert darunter unverändert bleibt; korrigieren Sie ihn auf zwei oder mehr Zeichen.

Versuchen Sie einen fehlenden, kurzen oder langen Namen. Sie lernen den Unterschied zwischen dem im Feld sichtbaren Entwurf und dem zuletzt akzeptierten Wert in Data.

**Verwendet:** die 0.3-Eingabesammlung, gemeinsame Validierung, Labelbox und Data-Bindings. Kein Formular-/Speicherdienst, Callbacks oder Remote-Validatoren.

<details>
<summary>Weitere Details</summary>

```python
fields.textbox(value="^name", lbl="Name", validate_notnull=True,
               validate_len="2:8", validate_len_error="Use 2 to 8 characters.")
```

Typ `A`, dann verlassen Sie das Feld: die Nachricht erscheint, während der akzeptierte Name bleibt `Ada`. Versuchen Sie mehr als acht Zeichen: nichts wird gekürzt. Geben Sie ein `Grace` und verlassen Sie das Feld: beide Data-Ansichten aktualisieren sich und die Nachricht verschwindet. Leeren Sie das Feld: die erforderliche Nachricht erscheint und Data bleibt `Grace`.

Aktivieren Sie **Während der Eingabe validieren** um zu verwenden `live=True`. Die gleichen Regeln werden jetzt bei jeder Bearbeitung ausgeführt, nachdem die IME-Zusammensetzung beendet ist. Andernfalls validieren Textfelder bei ihrem normalen Änderungs-/Blur-Ereignis; getippte Zahlen-/Datums-/Zeitbearbeiter bestätigen auch mit der Eingabetaste.

`validate_notnull` lehnt null und die leere Zeichenkette ab. Null und false sind Werte. `validate_len="2:8"` akzeptiert 2–8 Zeichen, `"2:"` setzt nur ein Minimum, `":20"` nur ein Maximum, und `"4"` erfordert eine genaue Länge. Die Länge zählt JavaScript-String-Einheiten, wie im bestehenden PoC; es ist kein Grapheme-Zähler. Optionaler leerer Text erfüllt die Längenregel, wie die Anmerkung zeigt. Es wird kein Trimmen oder Normalisierung hinzugefügt.

Die Fehlermeldungen können mit angepasst werden `validate_notnull_error` und `validate_len_error`; sie werden als lokalisierbare Zeichenketten für den zukünftigen Lokalisierungsdienst gekennzeichnet. Regeln und Nachrichten können Data-Zeigern folgen. Die nächste Bearbeitung verwendet die aktuellen Regeln. Das Ändern einer Bezeichnung verwirft einen ungültigen Entwurf nicht; ein anderer externer Data-Wert ersetzt ihn. Die Validierung filtert nicht die von Anwendungslogik direkt durchgeführten Schreibvorgänge.

Die gemeinsame Nachricht steuert auch ARIA und native benutzerdefinierte Gültigkeit. Gramlot bleibt der Regelinhaber; `maxlength` wird nicht erzwungen, da dies verhindern würde, dass der ungültige Entwurf eingegeben und inspiziert wird. Die erforderliche Menge zeigt, dass das Löschen eines getippten Editors abgelehnt wird, während Null akzeptiert wird.

**Beispieldaten:** `01-validation_data.tytx` stellt die initiale Bag in Python und JavaScript bereit. Schnittstellenstandards initialisieren den UI-Status; Bindings handhaben spätere Bearbeitungen.

</details>

Ein ungültiges Feld behält einen hellroten Hintergrund. Die Meldung schwebt, ohne die anderen Felder zu verschieben, und verblasst dann nach etwa zwei Sekunden (keine Animation bei reduzierter Bewegung). Fokussieren oder Hovern Sie das Feld, um die Meldung erneut zu lesen; Escape schließt sie. Der Fehler und der zuletzt akzeptierte Data-Wert bleiben erhalten, bis sie korrigiert werden.
