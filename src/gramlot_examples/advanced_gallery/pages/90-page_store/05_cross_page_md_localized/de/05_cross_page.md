# Auf eine andere Seite veröffentlichen

Der Absender ist ein verbundenes Kinderfenster. Der Empfänger ist ein benachbartes iframe mit eigenem PageStore. Beide gehören zum gleichen Besitzer und nutzen den Socket der Galerie gemeinsam.

1. Öffnen **Absenderfenster öffnen**.
2. Kopieren **Diese Seiten-ID** vom Empfänger-iframe in den Absender
   **Auf eine andere Seite veröffentlichen → Empfänger-Seiten-ID** Feld.
3. Geben Sie im Absender Kunde 1 ein und klicken Sie auf **Auf Empfängerseite laden**.
   Der Empfänger zeigt Mario Rossi. Der Absender zeigt **Akzeptiert**, aber sein eigener
   Datensatz und Status bleiben unverändert.
   **Veröffentlicht von Seite** beim Empfänger wird die Seiten-ID des Absenderfensters angezeigt.
4. Senden Sie Taste 99: Die Veröffentlichung wird akzeptiert, während der Controller des Empfängers
   schreibt **Kunde nicht gefunden** in seinen Bag und behält den vorherigen Datensatz bei.
5. Ersetzen Sie die Empfänger-ID durch eine nicht vorhandene ID: Der Absender zeigt eine Ablehnung.
   Stellen Sie die gültige ID wieder her und senden Sie Taste 2, um zu überprüfen, dass die Verbindung weiterhin nutzbar ist.

Der vorhandene Deskriptor wählt den Remote-Store aus:

```javascript
gramlot.publish(
    {topic: 'load_customer', server: true, pageId: targetPageId},
    {pkey}
);
```

Der Transport bewahrt die pageId des Absenders getrennt von der targetPageId. Die Akzeptanz-/Fehlerantwort kehrt zum Absender zurück; Datensatz-/Status-/Fehleränderungen erreichen den Empfänger über seinen Binder. Der Server überprüft die Eigentümerschaft vor der Verteilung der Veröffentlichung.

Der abonnierte Controller empfängt den validierten Absender getrennt vom Payload:

```python
def load_customer(self, node, pkey, *, _subscription_metadata):
    sender_page_id = _subscription_metadata["pageId"]
    customer = self.data.get_node("customer")
    customer.set_attr({"status": "loading", "sender_page_id": sender_page_id})
    # Read the record and write the result to customer.record.
```

Das Beispiel zeigt customer?sender_page_id über seinen gewöhnlichen Binder. Die Metadaten identifizieren das Kind, das veröffentlicht hat, nicht sein Hauptfenster oder der Empfänger. Ein Client-Payload kann diesen vom Server bereitgestellten Kontext nicht ersetzen.

Die Empfängereingabe ist ein explizites Lehrmittel, keine Eigentümeranmeldedaten. Die Eigentümergrenze gilt auch über unabhängige primäre Verbindungen hinweg. Unbekannte, abgelaufene und nicht im Besitz befindliche Ziele erhalten die gleiche Ablehnung, um die Existenz einer anderen Eigentümerseite nicht offenzulegen.


Nach dem Laden des Datensatzes veröffentlicht der Server-Controller zurück zum Absender:

```python
self.publish(
    "customer_loaded", {"pkey": pkey, "record": record},
    page_id=_subscription_metadata["pageId"],
)
```

Der Absender hat einen gewöhnlichen Browser-Controller, der dieses Thema abonniert hat:

```python
pane.dataController(
    """
    this.SET('.notification.record', record);
    this.SET('.notification.pkey', pkey);
    this.SET('.notification.sender', _subscription_metadata.pageId);
    """,
    subscribe_customer_loaded=True,
)
```

**Server-Ereignis** zeigt diesen separaten Benachrichtigungszweig. Der gebundene Kundendatensatz des Absenders bleibt unberührt. Dieses Ereignis ist unabhängig von der anfänglichen Akzeptanz und den Binder-Updates des Empfängers; es nutzt den gleichen primären Socket. Taste 99 sendet keine customer_loaded Ereignis, daher bleibt die vorherige Benachrichtigung erhalten. Die umgekehrte Veröffentlichung stellt die Zustellung in die Warteschlange; sie wartet nicht auf Browser-Subscriber.


**Server-Ereignis — PageStore-ID** im untergeordneten Fenster muss übereinstimmen **Diese Seiten-ID**
des Empfänger-iFrame. Der Server generiert metadata.pageId aus dem PageStore, der publish ausführt; die äußere pageId des Ereignisses bleibt das Browser-Ziel. Der Controller liest _subscription_metadata unabhängig von Nutzlastfeldern.
