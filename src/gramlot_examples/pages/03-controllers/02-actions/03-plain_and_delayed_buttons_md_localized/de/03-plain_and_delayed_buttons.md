# Verzögerte Aktionen

**Probieren Sie das:** Klicken Sie mehrmals schnell hintereinander auf eine verzögerte Schaltfläche und warten Sie dann. Vergleichen Sie ihre einzelne gruppierte Ausführung mit der sofortigen Aktion und dem nativen Formular-Reset.

Setzen Sie ein gewöhnliches HTML-Formular zurück und vergleichen Sie dann die gleiche Gramlot-Aktion mit und ohne Verzögerung. Mehrere schnelle Klicks werden zu einer Ausführung, wobei die Größe der Gruppe unten angezeigt wird.

**Verwendungen:** Source, Data und Schaltflächenaktionen/Controller; core 0.2.19 Ergänzungen: `html_button` und Schaltfläche `_delay`. Keine Web Components oder Endpoint-Aufrufe. Frühere Lektionen behalten ihren ursprünglichen Release-Umfang.

**Probieren Sie es:** Bearbeiten Sie Native value und drücken Sie Native reset. Klicken Sie zweimal auf Immediate action: Executions erhöht sich zweimal. Klicken Sie dreimal schnell auf Delayed action: Nach 600 ms vom letzten Klick erhöht sich Executions um eins und Clicks zeigt 3. Eine neue Gruppe beginnt wieder bei 1. Delayed controller macht dasselbe mit einer benannten Methode. Delayed confirmation öffnet eine Frage nach der Gruppe; Cancel führt die Aktion nicht aus.

<details>
<summary>Weitere Details</summary>

`html_button` rendert ein natives `<button>` ohne impliziten Typ oder Gramlot-Klick-Mechanismus. Hier `type="reset"` ermöglicht dem Browser, ein ungebundenes Feld zurückzusetzen. Verwenden Sie `type="button"` für eine einfache Schaltfläche, die kein Formular absenden darf; explizite Ereignisse verwenden `connect_onclick`. `action`, `ask`, `fire` und `_delay` gehören zu `button`,nicht `html_button`.

Sowohl sofortige als auch verzögerte Schaltflächen rendern als `<button>`. Das verzögerte Beispiel fügt nur hinzu `_delay=600`; die Aktion bleibt gleich. Jeder Klick setzt den Timer neu. Das letzte Ereignis liefert Modifizierer und die verzögerte Aktion liest ihre Argumente bei der Ausführung. `_counter` ist die Gruppenanzahl; ein verschachtelter Controller erhält sie als `button_counter`. Ohne Verzögerung zählt der vorhandene Zähler die gesamte Lebensdauer der Schaltfläche.

Ein Container kann vererbte `_delay`liefern; eine explizite Null auf einer Schaltfläche macht sie sofort. Die Verzögerung der Schaltfläche geht vor Aktion, Frage, Feuer und dem verschachtelten Provider. Eine Controller-eigene `_delay` verzögert separat ihre Data-/Abonnement-Trigger. Explizite native Ereignis-Listener werden weiterhin bei jedem Klick ausgeführt. Das Entfernen der Schaltfläche oder das Schließen ihrer Seite bricht ausstehende Arbeiten ab. Die alte Legacy-Schutzfunktion von 200 ms für sofortige Klicks wird nicht eingeführt.

**Übung:** ändern Sie nur `_delay` von 600 auf 1200. **Ergebnis:** der letzte Klick verschiebt die gleiche Aktion um 1,2 Sekunden; die Aktion und ihre Zähllogik ändern sich nicht.

**Beispieldaten:** `03-plain_and_delayed_buttons_data.tytx` liefert das anfängliche Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Status; Bindungen verwalten spätere Bearbeitungen.

</details>
