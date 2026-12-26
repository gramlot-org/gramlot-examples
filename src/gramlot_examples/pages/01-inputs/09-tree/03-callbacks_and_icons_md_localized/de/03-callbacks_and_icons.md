# Baumzonen und berechnete Beschriftungen

**Probieren Sie es aus:** Erweitern Sie „Documents“ in beiden Bäumen und schalten Sie die umfangreiche Beschriftung um. Beide lesen den gleichen Bag; die benannten Callbacks wählen unterschiedliche Beschriftungen und Symbole.

Vergleichen Sie berechneten Text, strukturierte HTML-Beschriftungen und Symbole, die von benannten Logic-Methoden gewählt werden.

## Probieren Sie es

Callbacks sind synchrone benannte Logic-Methoden, aufgerufen als `method(sourceNode, {item, path, opened, selected})`. `getLabel` überschreibt die Beschriftungsberechnung; ansonsten `labelAttribute` geht voraus `labelCb`. Beschriftungs-Callbacks geben genau zurück `{text: string}` oder `{html: string}`. HTML wird mit DOMPurify bereinigt; Skripte, Event-Handler und eingebettete Formularsteuerelemente werden entfernt. Einfache Beschriftungsattribute und Skalarwerte sind immer Text. `getLabelClass` ersetzt die Standardklassenberechnung; gewählte Klassen werden weiterhin hinzugefügt. `getIconClass` gibt CSS-Klassen zurück; eine leere Zeichenfolge blendet das Symbol aus. Die Evaluierung von Callback-Zeichenfolgen oder HTML-Sentinels wird nicht unterstützt. Wechseln Sie „Documents“ um zu sehen, wie ein Bag-Attribut beide Bäume aktualisiert. Diese Beispiele implementieren weder Badges noch Zeilenaktionen oder Drag/Drop.

**Beispieldaten:** `03-callbacks_and_icons_data.tytx` liefert den ursprünglichen Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Status; Bindings verwalten spätere Bearbeitungen.
