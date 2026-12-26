# Eine Kundenanfrage veröffentlichen

Der Browser veröffentlicht load_customer mit einem benannten pkey-Argument. Das Weglassen von pageId wählt seinen eigenen PageStore. subscribe_load_customer=True aktiviert den benannten Server-Controller.

1. Schlüssel 1 laden: Mario Rossi erscheint und Status wird geladen.
2. Schlüssel 2 laden: Anna Bianchi ersetzt den Datensatz und die geladene ID wird 2.
3. Schlüssel 99 laden: Status wird Fehler mit „Customer not found“. Anna und ihre geladene ID bleiben sichtbar.
4. Schlüssel 1 erneut laden: Der Fehler wird gelöscht und der Datensatz ändert sich.

customer.record enthält den Datensatz. customer?pkey und customer?status sind Knotenattribute; customer.error enthält den Geschäftsfehler. dataBinder ordnet diesen Zweig view.customer zu. Der Client reagiert durch gewöhnliche Bindings.

Publication ok bestätigt Validierung und Akzeptanz, bevor Subscriber ausgeführt werden; es ist nicht das Lookup-Ergebnis. Erwartete Fehler werden explizit vom Controller abgefangen und in Data geschrieben; unerwartete Ausnahmen werden vom Server protokolliert. Es gibt keinen impliziten Fehlerpfad oder Fertigstellungsantwort.

Die festen Datensätze halten das Beispiel ohne Datenbank lauffähig. Ersetzen Sie read_customer mit Anwendungsdatenbankzugriff. Controller werden derzeit synchron ausgeführt; das Laden kann zu kurz sein, um es zu sehen.


Bei Erfolg veröffentlicht der PageStore customer_loaded an den validierten Sender page_id. Das subscribe_customer_loaded dataController des Browsers schreibt den Benachrichtigungszweig, der als angezeigt wird **Server-Ereignis**. Bei seitenübergreifender Verwendung wird dies im Sender angezeigt, während der Binder den Empfänger aktualisiert. Akzeptanz und dieses Ereignis sind unabhängig.

Der Browser-Controller liest auch _subscription_metadata.pageId und zeigt an
**Server-Ereignis — PageStore-ID**. Der Server stellt die Quellspeicher-Identität separat von der Anwendungs-Payload bereit; es ist nicht die Browser-Empfänger-ID.
