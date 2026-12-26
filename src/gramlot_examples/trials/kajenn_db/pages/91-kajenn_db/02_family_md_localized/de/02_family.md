# Kundenbearbeitung über mehrere Fenster

Direkte und verschachtelte iframe-Seiten sowie verbundene Fenster verwenden ihre eigenen PageStores mit einem physischen WebSocket in der primären Galerie. Jede Seite kann lesen und speichern.

Wählen Sie denselben Kunden in **Zu ladender Kunde** im direkten Frame und in einem verbundenen Fenster. Ändern Sie den Namen und speichern Sie im Fenster, dann laden Sie im Frame neu, um den bestätigten Wert anzuzeigen. Wiederholen Sie dies vom verschachtelten Frame aus. Eine Seite überschreibt den Entwurf einer anderen Seite nicht, wenn sie speichert: Datenbankänderungen werden dort beim Neuladen sichtbar. Der letzte erfolgreiche Speichern gewinnt; dieses Beispiel bietet keine automatische Synchronisierung oder Konfliktlösung zwischen Entwürfen. Das Schließen eines übergeordneten Fensters schließt verbundene nachgelagerte Fenster.
