# Seiten in einem einzelnen Stack wechseln

**Probieren Sie es aus:** Verwenden Sie den Schieberegler oberhalb des Stacks, um eine Demo zu besuchen, zu bearbeiten und später zurückzukehren. Es gibt einen zentralen Stack; eine besuchte Seite behält ihren Status bei.

Ein **stackContainer** enthält mehrere Panels, zeigt aber jeweils nur eines an. Im Gegensatz zu einem tabContainer werden keine Tabs hinzugefügt. Hier sitzt ein Schieberegler über einem zentralen Stack: jede Demo hat einen iframe und einen Data-Satz, ohne separate Miniatur.

## Probieren Sie es

Bewegen Sie den Schieberegler und halten Sie auf einer Demo an. Nach 350 Millisekunden wechseln die zentrale Ansicht und ihr Titel zu dieser Demo. Während Sie bewegen, bleibt die vorherige Demo sichtbar.

Fahren Sie schnell über mehrere Einträge. Nur die Auswahl, bei der Sie verweilen, wird geladen; übersprungene Demos starten nicht im Hintergrund.

Wählen Sie eine Demo mit einem Textfeld. Geben Sie etwas ein, besuchen Sie eine andere Demo und kehren Sie zurück. Ihre Bearbeitung ist noch da: der Stack hat die Seite verborgen, ohne sie neu zu laden. Der Schieberegler bleibt auch auf schmalen Bildschirmen oberhalb der vollbreiten Demo.

## Ein Stack, eine Instanz pro Demo

Der obere Bereich des borderContainer enthält den Titel und den Schieberegler. Sein Mittelteil enthält den einzigen stackContainer. Jedes Panel deklariert seinen iframe mit der vom Host bereitgestellten URL. Gramlot wartet, bis das Panel zum ersten Mal angezeigt wird, bevor die URL dem Browser zugewiesen wird. Das Karussell schließt sich selbst aus, um verschachtelte Rekursion zu vermeiden.

Jeder iframe deklariert `src_wrapper="data"` um die anfänglichen Daten des Beispiels ohne die Galerietabs zu laden. Der Standardwert `lazy=True` hält unbesuchte Panels untätig.

Besuchte Panels bleiben bereitgestellt, damit ihre Data und Bearbeitungen bei Auswahländerungen erhalten bleiben. Nur ein Panel ist sichtbar; der Besuch einer anderen Demo erstellt keine zweite Kopie eines vorhandenen.

## So funktioniert die Pause

Der Schieberegler schreibt `.panel`, Standard ist null. Ein dataController beobachtet diesen Index mit `_delay=350`, sucht den Schlüssel und den Titel auf und aktualisiert dann `.active` und `.activeCaption`Der Stack bindet `selectedPage` an `.active`.

Dies ist **Entprellung**: warten Sie, bis der Benutzer pausiert, und handeln Sie dann nach seiner endgültigen Auswahl. Es hält die aktuelle Seite sichtbar, während sich der Schieberegler bewegt, und vermeidet das Laden von Demos, über die der Benutzer nur vorbeifährt.

## Anfangsauswahl

Zwei Data-Setter wählen die erste Demo und ihren Titel aus. Der Schieberegler startet bei null. Jede Lektion hat ihre eigenen Daten und der iframe verwaltet sein erstes Laden.
