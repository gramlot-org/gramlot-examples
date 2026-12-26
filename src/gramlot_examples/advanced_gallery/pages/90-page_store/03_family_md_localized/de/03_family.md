# Aus einer Seitenfamilie veröffentlichen

Die gleiche Kundenlektion wird in einem direkten iframe, in einem verschachtelten iframe und in unabhängig geöffneten verbundenen Fenstern ausgeführt. Die Galerie ist die primäre Seite: Sie besitzt den einzigen physischen WebSocket. Geöffnete Fenster behalten ihren Öffner durch rel="opener"; sie gehören zur gleichen Gramlot-Familie.

1. Laden Sie Kunde 1 im direkten iframe.
2. Laden Sie Kunde 2 im verschachtelten iframe. Der direkte iframe zeigt immer noch Kunde 1.
3. Öffnen Sie ein verbundenes Kundenfenster und laden Sie dort Kunde 2.
4. Verwenden Sie „Eine verbundene Kopie im verschachtelten iframe öffnen“, dann im neuen Fenster,
   um eine weitere Generation zu erstellen. Laden Sie Kunde 1 und versuchen Sie dann 99.
5. Schließen Sie ein zwischengeordnetes Fenster: Seine eigenen untergeordneten Fenster schließen sich; die gleichgeordneten Frames
   bleiben nutzbar. Das Schließen der primären Galerie schließt alle verbundenen Nachkommen.

Jede Kundenseite hat eine eigene pageId und einen eigenen PageStore Bag. Die Schaltfläche verwendet gramlot.publish({topic: 'load_customer', server: true}, {pkey}) unverändert. Das gemeinsame Familienprotokoll leitet die Veröffentlichung über die übergeordneten Elemente zum Primären und dann zum Server weiter. Das Auslassen von pageId zielt auf den Speicher des Absenders ab, nicht auf den Speicher des Primären. Akzeptanz und Binderänderungen kehren zum richtigen untergeordneten Element zurück.

Der PageStore des Kunden und sein abonnierter Controller befinden sich in der vorherigen Lektion, 02_customer_lookup.py. Der zwischengeordnete Container ist 04_nested_branch.py; er fügt keinen Transport- oder Anwendungs-Messaging-Code hinzu. Alle UI ist gewöhnliches Gramlot Source. Kein Worker, manuell erstellter WebSocket oder paralleles postMessage-Protokoll wird verwendet.

Zum Inspizieren des Transports öffnen Sie das Netzwerk-Panel des Browsers für den Primären: Es gibt einen WebSocket zu gramlot/store. Untergeordnete Seiten öffnen ihre eigenen Sockets nicht.
