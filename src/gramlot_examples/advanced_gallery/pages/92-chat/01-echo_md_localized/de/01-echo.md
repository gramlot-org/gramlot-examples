# Echo und interaktive Antworten

Schreiben Sie eine Nachricht und drücken Sie **Senden**. Ihre Nachricht und eine leere Antwort werden gleichzeitig angezeigt. Der Server schreibt dann das Echo Wort für Wort, wie ein Modell eine lange Antwort schreibt. Die Feedback-Zeile über der Eingabe zeigt, was der Server tut. Diese Pausen erleichtern nur die Beobachtung der Demo; das Basis-Echo ist sofort.

Wählen Sie **Quellbeispiel** zweimal aus. Jede Antwort ist ein Bestellpanel mit drei Registerkarten.

- **Kunde**: Name (erforderlich), E-Mail (validiert), Lieferdatum, Versandart und Notizen.
- **Artikel**: ein bearbeitbares Raster. `total` ist die Spaltenformel `quantity * price`. Die Fußzeile zeigt die Summe. **Zeile hinzufügen** und **Löschen** (wählen Sie zunächst eine Zeile aus) ändern die Zeilen.
- **Zusammenfassung**: Kundenname, Zeilenanzahl, Summe, Mehrwertsteuersatz und Bruttobetrag. **Bestätigen** markiert das Panel als bestätigt und deaktiviert seine Felder. Es sendet nichts an den Server.

Bearbeiten Sie ein Panel und schauen Sie sich das andere an: Es behält seine eigenen Werte. Jedes Panel hat seinen eigenen relativen Data-Pfad (`.order` unter dem Nachrichtenpfad). Das Senden einer weiteren Nachricht behält beide Panels, ihre Werte und ihr DOM. **Neue Unterhaltung** löscht die Antworten und behält einen ungesendeten Entwurf. Das Schließen der Seite beendet diese speicherinterne Unterhaltung.

Die **+** Schaltfläche akzeptiert Bilder, PDF und UTF-8-Text/Code. Dieses Beispiel zeigt Dateinamen und Bildvorschauoptionen; es interpretiert keine Dateien. Wählen Sie bis zu fünf Dateien aus. Der Upload startet bei Auswahl und wird beim letzten bestätigten 256-KiB-Block fortgesetzt, während die Seite offen ist.

Der Composer sendet eine Anforderung über eine Data-Bindung. Das Async- `process_message`
des PageStore schreibt die Teile der Antwort in `reply_node` durch `run_sync`. Es kann auch reinen Text oder ein komplettes Gramlot-Source-Panel als endgültigen Inhalt zurückgeben. Feedback und Antworten gehen über die gleiche Bindung zurück. Das Source-Panel verwendet gewöhnliche Felder, Formeln und ein Raster, daher können Sie es direkt bearbeiten.

Öffnen Sie **Code** , um zu vergleichen, wie jeder Server das Gespräch aufbaut. Diese Lektion läuft lokal ohne KI-Service oder Anbieteranmeldedaten.
