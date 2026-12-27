# Durchsuchen Sie das Kundenverzeichnis

Das Verzeichnis enthält jetzt mehrere Kunden. Wählen Sie **Ada**, dann wählen Sie **Lin**. Das Gitter zeigt die Versandstadt. Lesen Sie die Rechnungsstadt im Detailformular und überprüfen Sie, dass sie sich von **Mailand** zu **Oslo**.

Der anfängliche Data Bag enthält eine Zeile pro Kunde. Das Gitter liest diese Sammlung und veröffentlicht die Werte der ausgewählten Zeile in einen separaten Data-Branch. Das Detailformular liest aus diesem Branch. Es kann ein Feld wie die Rechnungsstadt anzeigen, auch wenn dieses Feld keine Spalte im Gitter hat.

**Überprüfen Sie Ihr Verständnis.** Wo würden Sie einen vierten Kunden hinzufügen? Fügen Sie der anfänglichen Sammlung eine Zeile mit denselben drei Feldern hinzu. Die Spalten und das Formular können unverändert bleiben. Diese Detailansicht ist eine Anzeige der ausgewählten Zeile; das Bearbeiten und Speichern eines Datenbankdatensatzes beinhaltet eine separate Anwendungsentscheidung.

Für native Gitteroptionen fahren Sie fort in **Base → Grid**. Für Kunden, die auf dem Server gespeichert sind, fahren Sie fort in **Advanced → DB Record → Customer record**.
