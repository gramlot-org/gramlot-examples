# Zeilenformeln · Summen, Mehrwertsteuer und Abhängigkeiten

Eine Spalte mit einer `formula` berechnet ihr Feld für jede Zeile und schreibt das Ergebnis in den Zeilen-Bag. Die Positionen unten berechnen die Zeilensumme, den Mehrwertsteuerbetrag und den Bruttobetrag.

## Probieren Sie es aus

- Ändern Sie die Menge in einer Zeile und verlassen Sie die Zelle. Summe, Mehrwertsteuerbetrag und Brutto folgen in
  dieser Zeile.
- Ändern Sie **Mehrwertsteuer %** über dem Raster während Sie eingeben (`live=True`). Der Mehrwertsteuerbetrag und der
  Bruttobetrag jeder Zeile folgen; die Seite Data `sample.vat` ist die Eingabe.
- Ändern Sie den Stückpreis. Summe, dann Mehrwertsteuerbetrag, dann Brutto werden in dieser
  Reihenfolge neu berechnet.
- Öffnen Sie den Inspector: Die Formelergebnisse werden in die Zeilenknoten geschrieben, sodass jedes
  andere Raster oder Formular auf denselben Zeilen sie sieht.

## Den Code lesen

```python
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('tax', dtype='N', formula='total * vat / 100',
         formula_vat='^.vat', calculated=True)
s.column('gross', dtype='N', formula='total + tax', calculated=True)
```

Formelnamen beziehen sich auf Zeilenfelder und auf `formula_<name>` Parameter. `formula_vat`
geschrieben `^.vat` berechnet neu, wenn diese Data sich ändert; `=path` würde den aktuellen Wert lesen, ohne auszulösen, und jeder andere Wert ist ein Literal. Der Pfad ist relativ zum Container `datapath`, hier `sample`.

Die Spalten bilden eine Abhängigkeitskette: `gross` hängt von `tax`ab, das von `total`abhängt. Das Raster wertet sie in Abhängigkeitsreihenfolge aus, wo immer sie deklariert sind, und lehnt einen Zyklus ab. `calculated=True` berechnet die Formel, wenn das Raster konfiguriert; andernfalls läuft sie zuerst, wenn sich eine Abhängigkeit ändert.

Die Preise und die Mehrwertsteuer sind genaue Dezimalzahlen (`dtype='N'`). Die Formeln hier sind einfache Arithmetik, daher werden sie ohne Code-Kompilierung ausgewertet und behalten Dezimal- genauigkeit. Eine Formel wird neu berechnet, wenn ein festgeschriebener Wert den Bag erreicht, nicht während ein Entwurf eingegeben wird. Andere JavaScript-Ausdrücke sind auch möglich; sie laufen nur aus einem Inline- `struct` und benötigen eine Seite, die Inline-Auswertung zulässt.
