# Rahmen-Events und Controller

**Probieren Sie dies aus:** Öffnen oder schließen Sie eine Schublade und passen Sie eine Region an. Vergleichen Sie die Event-Zähler und Payloads, um die von Controllern empfangenen Benachrichtigungen zu sehen.

Angenommen, Sie möchten jedes Mal eine kurze Statusmeldung erhalten, wenn jemand ein Bedienfeld schließt. Sie müssen nicht den HTML-Code des Browsers beobachten oder einen zweiten Click-Handler für die Schublade schreiben. Der Container kann die Änderung ankündigen, und Ihre Seite kann darauf reagieren.

Diese Ankündigungen sind **Events**. Ein **dataController** ist ein kleines Stück Seitenlogik, das ausgeführt wird, wenn ein Event, das es abonniert hat, ankommt. Hier wandeln Controller Schublade- und Splitter-Events in Zähler und lesbare Meldungen um.

## Probieren Sie es aus

Schließen Sie Filter und sehen Sie sich an **Sichtbarkeitsereignisse**. Der Zähler erhöht sich und die Meldung sagt, dass die linke Region geschlossen ist. Öffnen Sie sie erneut: Sie erhalten eine weitere Änderung.

Ziehen Sie den linken oder unteren Trenner langsam, oder konzentrieren Sie sich auf einen und verwenden Sie die Pfeiltasten. Das Bedienfeld folgt Ihrer Hand sofort, aber **Abgeschlossene Größenänderungen** ändern sich, wenn Sie mit dem Ziehen fertig sind. Dies ist nützlich, wenn Ihre Anwendung auf die endgültige Größe reagieren soll, anstatt auf jede kleine Bewegung.

Verwenden Sie **Filter aus Daten ausblenden**. Die Region verschwindet und der Sichtbarkeitsbericht wird ebenfalls aktualisiert. Ein Event beschreibt eine Änderung der Benutzeroberfläche, nicht nur einen bestimmten Mausklick. Deaktivieren Sie es, um die Sichtbarkeit wiederherzustellen. Die eigene Einstellung zum Öffnen oder Schließen der Schublade ist eine separate Einstellung.

## Die zusätzlichen Details lesen

Der strukturierte Text unter jeder Meldung ist das Event **payload**: die mit der Ankündigung gesendeten Details. Suchen Sie bei Sichtbarkeit nach der Region und ob sie offen ist. Vergleichen Sie bei der Größenänderung die vorherige Größe mit der neuen Größe. Sie müssen sich das gesamte Objekt nicht merken.

## Ihren eigenen Controller verbinden

Der Bereich Filter hat eine nodeId von eventFilters. Der Parameter des Controllers subscribe_eventFilters_closable_change horcht auf seine Ankündigung der Sichtbarkeit. Das andere Abonnement heißt eventWorkspace, der Container, und splitter_resize, sein completed-resize-Event.

Lesen Sie den Namen in drei Teilen: Abonnieren, die Identität der Komponente und das Event. Der Controller empfängt die Details und schreibt sein Ergebnis in Data. Die Zähler auf dem Bildschirm aktualisieren sich dann durch normale Bindungen.

Kein Ereignis wird gezählt, nur weil die Seite startet. Probieren Sie eine Aktion aus und beobachten Sie das Ergebnis: Dies ist ein Gespräch zwischen vorhandenen Komponenten, kein Ersatz für ihr normales Verhalten.

**Beispieldaten:** `06-border_events_data.tytx` stellt die initiale Bag in Python und JavaScript bereit. Schnittstellenstandards initialisieren den UI-Status; Bindings verwalten spätere Bearbeitungen.
