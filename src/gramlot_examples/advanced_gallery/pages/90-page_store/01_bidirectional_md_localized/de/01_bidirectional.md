# Bidirektionale Bag-Bindung

Zwei dataBinder-Knoten ordnen server.order zu view.order und view.mirror zu. Die Snapshot-Initialisierung geht den Live-Änderungen voraus.

1. Ändern Sie die erste Menge auf 5 und verlassen Sie das Feld: die zweite wird 5 und die Summe wird 62,50.
2. Ändern Sie die zweite Menge auf 3: die erste folgt und die Server-Summe wird 37,50.
3. Geben Sie -1 ein: der Controller schreibt einen Fehlerstatus und behält die vorherige gültige Summe bei.
4. Geben Sie 4 ein, um die Wiederherstellung durchzuführen.

Der separate PageStore erstellt sein Rezept in main. Sein dataController reagiert auf order.quantity und schreibt die Summe und den Status. Kein dataSetter, keine Client-Berechnung oder RPC ist erforderlich. Der ursprüngliche Binder ist vom Change-Echo ausgeschlossen; der andere Binder empfängt es.
