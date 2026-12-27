# Data laden und abspielen

Ändern Sie den Kundennamen. Die Vorschau wird während der Eingabe aktualisiert. Wählen Sie einen anderen Akzent, um die Vorschaufarbe zu ändern.

Der Entwurf startet leer. Verwenden Sie **Abspielen · Beispiel ausfüllen**. Der Name wird sofort angezeigt und die Stadt folgt nach einer kurzen Pause. Ändern Sie jetzt den Entwurfsnamen und vergleichen Sie ihn mit dem Kunden. Der Entwurf ist eine separate Kopie des eingegebenen Datensatzes mit seinen Knoteneigenschaften.

Drücken Sie Abspielen, gefolgt unmittelbar von **Entwurf löschen**. Die ausstehende Stadtaktualisierung wird abgebrochen. Ein erneutes Abspielen erstellt eine neue Momentaufnahme des aktuellen Kunden.

Der ursprüngliche Kunde stammt aus der angrenzenden Data-Datei, die von allen drei Sprachversionen gemeinsam genutzt wird. Das Neuladen der Seite stellt diesen Kunden wieder her.

Die Entwurfsfelder und Befehle verwenden relative Pfade. Die Befehle lesen den gemeinsamen Kundendatensatz und veröffentlichen das ausstehende Beispiel im UI-Status der Seite, damit Clear eine verzögerte Aktualisierung abbrechen kann.
