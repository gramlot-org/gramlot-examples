<a id="ge-grid-10"></a>
# Bearbeitung · Entwürfe und Validierung

Ein FrameGrid zeigt 1.000 resident Zeilen an, deren Werte Bags sind. Es teilt eine Formularsitzung mit der Eingabe für den Chargennamen. Die Designeinstellungen der Galerie gelten normalerweise.

1. Doppelklicken Sie auf Quantity und geben Sie ein `-` ohne die Zahl zu vervollständigen. Scrollen Sie weg
   und zurück, dann öffnen Sie die Zelle erneut: der Entwurf bleibt nach dem Verwerfen des Editors erhalten.
2. Drücken Sie Enter `-3` und bestätigen Sie mit Enter. Der ungültig eingegebene Wert bleibt in arbeitsrelevanten Daten
   und die Sitzung blockiert die Annahme. Scrollen löscht den Fehler nicht. Verwenden Sie `3`
   um ihn zu korrigieren.
3. Geben Sie ein `taken` in Referenz ein und bestätigen Sie. Der schreibgeschützte Validierungsendpunkt wartet
   1,5 Sekunden vor der Ablehnung der Referenz. Scrollen Sie während des Wartens: Ausstehend
   wird auch ohne Editor zum Fehler, selbst ohne Editor. Das erneute Öffnen wiederholt die Anfrage nicht.
   Geben Sie ein `available` und warten Sie, bis die Prüfung beendet ist.
4. Lokale Annahme erstellt einen neuen lokalen Snapshot. Wiederherstellen setzt alle Felder
   und Zeilen auf diesen Snapshot zurück. Es wird keine Datenbanksicherung durchgeführt.

Der Sitzungsstatus wird über dem Raster angezeigt. Unvollständige Entwürfe, ausstehende Prüfungen und Fehler blockieren die lokale Annahme. Beschreibung und Chargennamen sind erforderlich. Notizen haben variable natürliche Höhen bis zu einer Inhaltsbegrenzung von 96px und verwenden den normalen mehrzeiligen Editor. Data, Source-Eingaben, Validierungsregeln und Bearbeitungsstatus verwenden den gemeinsamen Kern; es gibt keine anwendungsspezifische Scroll-, Eingabe- oder Validierungszustandsmaschinerie.


Die Schaltflächen „Fehler“ und „Änderungen“ lesen diese gleiche Sitzung. „Änderungen“ listet ausstehende Original- → aktuelle Werte auf, einschließlich des Chargennamens; es ist keine chronologische Historie. Wählen Sie einen Eintrag aus, um seine Zelle anzuzeigen oder seinen Formulareingabefokus zu setzen. Gefilterte Zeilen werden durch Änderung des Filters nicht stillschweigend angezeigt. Berichte werden aktualisiert, wenn asynchrone Prüfungen beendet werden, auch während ihre Editoren unmountet sind.

In einem einzeiligen Editor bewegen Auf/Ab den Cursor in der gleichen Spalte in die vorherige/nächste sichtbare Zeile und behalten Entwürfe und Fehler in der Sitzung. Links/Rechts bewegt den Cursor innerhalb des Texts; ohne Auswahl öffnet Links am Anfang die vorherige bearbeitbare Zelle und Rechts am Ende die nächste, einschließlich gefüllter Felder. Umschalt-/Strg-/Alt-/Meta-Pfeile behalten das Editor-Verhalten. Tab/Umschalt+Tab wechselt bearbeitbare Zellen. Notizen und Auswahl-/Datums-/Uhrzeit-Steuerelemente behalten ihr eigenes Pfeil-Verhalten. Versuchen Sie, eine ungültige Menge mit Ab zu hinterlassen, wegzuscrollen und über die Fehlerliste zurückzukehren.


Die erste Zeile hat eine zwölfseitige Liefernote. Ihre Spalte erklärt
`white_space='pre-wrap', max_height='96px', edit=dict(tag='textBoxArea')`. Scrollen Sie in Notizen, bevor Sie sie öffnen, doppelklicken Sie dann und scrollen Sie in der Textarea: beide verwenden das gleiche Maximum von 96px, während der vollständige Text erhalten bleibt. Machen Sie die Zeile mit seinem Zeilenkopf-Griffelement größer: die begrenzte Notiz/der Editor bleibt 96px hoch. Andere Zeilen behalten ihre natürliche Höhe. Dies ist Kern-Spaltenverhalten, keine seitenbezogene CSS oder Input-/Scroll-Event-Verkabelung.


Vollständige Überprüfung: **Ungeöffnete Zelle testen** gibt eine negative Menge in Zeile 801 ein, ohne sie zu öffnen. Klicken Sie **Lokal akzeptieren**: Validierung umfasst alle 1.000 Zeilen, meldet diese Zelle und lehnt die Annahme ab. Wählen Sie den Fehler, um die Zelle zu öffnen und zu korrigieren, und bestätigen Sie dann erneut. Der normale Grid-Filter verengt die Validierungsabdeckung nicht.

Der benannte Logic-Handler wartet auf `formState.validate()` vor `accept()`. Überprüfungen verwenden die gemeinsame Sitzung und deklarierten Eingaberichtlinien; für ungeöffnete Zellen wird kein Editor erstellt. Der Demo-Endpunkt verzögert den reservierten Wert `taken` um 1,5 Sekunden; andere Werte werden sofort zurückgegeben, sodass ein vollständiger Scan praktikabel bleibt. Alle zutreffenden Zeilen werden remote überprüft; dies ist kein Ergebnis-Cache oder eine DB-Speicherung.
