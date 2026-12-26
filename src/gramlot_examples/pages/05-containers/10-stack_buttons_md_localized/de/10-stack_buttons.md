# Ein Stack, drei Steuerelemente

Geben Sie eine Notiz ein. Wählen Sie **Überprüfen** in der Leiste innerhalb **Notizen**. Diese Leiste verschwindet mit ihrer Seite. Die obere und untere Leiste zeigen weiterhin **Überprüfen** als ausgewählt an. Wählen Sie **Startseite** um zur gleichen Notiz zurückzukehren.

Öffnen Sie **Entwurf** in der unteren Leiste. Klicken Sie auf das Kreuz, brechen Sie einmal ab, bestätigen Sie dann. Alle drei Leisten verlieren die Schaltfläche „Entwurf“. Startseite und der aktuelle Seitenname bleiben an Ort und Stelle, da sie separate Steckplätze sind.

## Welches Widget sollte ich verwenden?

| Was Sie möchten | Was zu verwenden ist |
| --- | --- |
| Eine Reihe von Registerkarten, die an den Feldern angebracht sind | `tabContainer` |
| Ein Schieberegler oder Daten wählen die sichtbare Seite | `stackContainer`, wie in der Schieberegler-Lektion |
| Seitenschaltflächen zwischen festen Symbolleistenaktion | `stackButtons` in der Frame-Symbolleiste |
| Navigation innerhalb einer Seite | `parentStackButtons` findet den nächstgelegenen umschließenden Stack |
| Ein zweites Steuerelement außerhalb des Frames | Übergeben Sie den Stack-Quellknoten an den eigenständigen `stackButtons` |

## Folgen Sie der Auswahl

Das obere Menü liest `home,|,stackButtons,*,current`. Der Frame stellt den zentralen Stack bereit. Die Seite stellt die Startseite-Schaltfläche und die aktuelle Seitenbeschriftung bereit. Der Separator und der flexible Bereich gehören zum Menü.

Nur der Stack bindet `selectedPage` an `^.page`. Die Schaltflächen folgen den titulierten Feldern der Reihe nach. **Startseite** schreibt den Seitennamen `notes` in denselben Datenpfad. Das Schließen von Entwurf entfernt sein Feld. Laden Sie neu, um das anfängliche Beispiel wiederherzustellen.
