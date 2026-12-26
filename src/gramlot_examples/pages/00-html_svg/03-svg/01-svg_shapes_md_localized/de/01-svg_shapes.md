# HTML und SVG

`root.svg(...)` fügt eine SVG-Zeichnung zum selben Source-Baum wie die HTML-Seite hinzu. Das zurückgegebene `drawing` ist das Parent des Kreises und des Rechtecks, deklariert mit their vertrauten SVG-Attributen. `viewBox` definiert ihr Koordinatensystem.

`role` und `aria_label` geben der Zeichnung einen zugänglichen Namen. Ändern Sie `r` um den Kreis größer zu machen, oder fügen Sie eine andere Form hinzu: es ist keine separate SVG-Datei erforderlich.

Dies sind SVG-Elemente, genau wie `root.div()` deklariert ein HTML-Element. Ihre Attribute gehören zu Source; spätere Beispiele können sie an wechselnde Data binden.
