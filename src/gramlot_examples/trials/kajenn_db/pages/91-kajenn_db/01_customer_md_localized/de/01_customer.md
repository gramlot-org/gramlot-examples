# Kunde laden und speichern

Der Request-Key ist gebunden an `request.pkey` im PageStore. Sein Controller liest
`app.customer` durch `self.db()` und legt den Datensatz in `customer.record`. Der Customer-Knoten trägt `pkey` und `status` Attribute. Speichern veröffentlicht
`save_customer`; sein Controller validiert den Entwurf, aktualisiert Asqueel und speichert.

Die Seite wird mit einem bereits geladenen Kunden geöffnet. Wenn der PageStore startet, liest sein
`_onStart` Controller die ersten 20 Kunden nach Key, bietet sie nach Name in
**Zu ladender Kunde**, an und legt den Key des ersten Namens in `request.pkey`ein. Wählen Sie einen anderen Namen, um ihn zu laden, oder geben Sie einen Key in **Zu ladende Kundennummer**.

ein. In der öffentlichen Galerie ordnet der Host `app.customer` zu `invc.invc_customer` in
**test_invoice_pg_xl**; `name` entspricht `account_name`. Keys sind 22-stellige Zeichenfolgen wie `UOoM_JZuPLyFcrTUxRxEIQ`. Dies sind erfundene Demo- Datensätze, die mit den Datenbankgittern geteilt werden. Das Speichern ändert den Namen und die E-Mail dieses Kunden.

Eine fehlgeschlagene Suche behält den vorherigen Datensatz und die geladene ID bei. Speichern verwendet diese geladene ID, nicht einen fehlgeschlagenen Request-Key. Ein leerer Name oder leere E-Mail wird abgelehnt. Korrigieren Sie es und speichern Sie erneut: Der Entwurf bleibt nach einem Fehler verfügbar.

Der optionale eigenständige SQLite-Runner setzt Keys **1** und **2**. Das ist eine lokale Fixtur, nicht die von der öffentlichen Galerie verwendete Datenbank.

Die Veröffentlichung bestätigt die Annahme; `saved` im Bag bestätigt den Commit. Neu laden liest die Datenbank erneut. Dies ist eine dedizierte Demo-Datenbank, keine Anwendungsautorisierung oder Rahmen zur Zusammenarbeit bei der Konfliktlösung.

Laden Sie denselben Kunden in einem anderen Frame oder verbundenen Fenster. Speichern Sie hier und laden Sie dann dort neu: Beide verwenden dieselbe Datenbank, während jeder PageStore seinen eigenen Entwurf behält. Der letzte erfolgreiche Speichern gewinnt.
