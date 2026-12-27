# HTML e SVG

`root.svg(...)` aggiunge un disegno SVG allo stesso albero Source della pagina HTML.
Il valore restituito da `drawing` è il genitore del cerchio e del rettangolo, dichiarati
con i consueti attributi SVG. `viewBox` ne definisce il sistema di coordinate.

`role` e `aria_label` assegnano al disegno un nome accessibile. Modifica `r` per
ingrandire il cerchio oppure aggiungi un'altra forma: non serve un file SVG separato.

Sono elementi SVG, proprio come `root.div()` dichiara un elemento HTML. I loro
attributi fanno parte di Source; negli esempi successivi potranno essere associati a Data variabili.
