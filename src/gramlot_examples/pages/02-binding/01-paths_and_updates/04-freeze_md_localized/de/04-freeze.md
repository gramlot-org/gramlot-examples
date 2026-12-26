# Strukturelle Updates mit Freeze aufschieben

Drücken **Freeze**, erhöht die Data-Anzahl und entfernt das letzte Element zweimal. Die Anzahl wird sofort aktualisiert. Die Liste zeigt immer noch ihre drei ursprünglichen Elemente. Drücken **Thaw** und die Liste zeigt das verbleibende Element.

Die Befehlsleiste ruft die benannten Aktionen der Seite auf. Freeze und Thaw wirken auf die Source-Branch der Liste. Data-Bindungen bleiben aktiv, während der Renderer strukturelle Änderungen an dieser Branch aufschiebt.
