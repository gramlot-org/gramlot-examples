# Status und Kunde

Status nach Auswahl eines Kunden ändern. Eine strikte Bedingung behält die alte Auswahl mit einer Fehlermeldung; eine schwache Bedingung ist eine Präferenz. Parameter sind reaktive Data-Bindungen. Status-Bezeichnung zwischen vollständigem Namen und Code umschalten: caption_field aktualisiert die Bezeichnung, während der ausgewählte Schlüssel beibehalten wird.

**Freitext oder Kunde** ist ein `dbComboBox`: sein Wert ist der Text selbst. Eingabe behält den Freitext; Pfeile oder ein Klick wählen einen Vorschlag aus derselben Kundentabelle, und `selected_suburb` kopiert die Ortschaft dieses Kunden in Data.

Der Host bietet einen schreibgeschützten Asqueel-Auswahldienst für die Invoice-PostgreSQL-Datenbank. Die beiden `dbSelect` Steuerelemente und die `dbComboBox` rufen denselben `dbSelect` Endpunkt auf. Ihre ausgewählten Werte und Beschriftungen gehören zum `selection` Data-Zweig dieser Seite.
