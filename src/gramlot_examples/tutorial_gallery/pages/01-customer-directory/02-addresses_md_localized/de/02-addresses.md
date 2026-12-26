# Ein Adressformular wiederverwenden

Ada möchte Pakete an **Rom** und Rechnungen an **Mailand**. Tragen Sie diese Städte ein. Ändern Sie die Versandstadt in **Turin**. Schauen Sie sich die beiden Vorschau an: eine ändert sich und die andere zeigt immer noch Mailand.

Öffnen **Code**. Derselbe Adresshelfer erstellt beide Editoren. Jeder Aufrufer gibt seinem Formlet einen anderen **datapath**, den Branch, wo relative Bindings beginnen. Das Feld Stadt liest und schreibt daher entweder die Versandstadt oder die Rechnungsstadt. Der Punkt im Pfad macht diese Position relativ zu seinem eigenen Formlet.

**Überprüfen Sie Ihr Verständnis.** Wo würden Sie eine Postleitzahl für beide Adressen hinzufügen? Fügen Sie das Feld einmal im Helper hinzu. Beide Formulare erhalten es und jede Instanz behält ihren eigenen Wert.
