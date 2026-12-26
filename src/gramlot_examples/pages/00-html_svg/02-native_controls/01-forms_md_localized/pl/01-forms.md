# Etykiety i pola

> **Czego się nauczysz**
>
> Nadaj dowolnemu elementowi HTML etykietę i stylizuj jego zewnętrzne pole, używając tego samego
> Mechanizmu Labelbox co komponenty Gramlot.

`input` i `div` to zwykłe elementy HTML. Dodanie `lbl` prosi Gramlot, aby przedstawił element wewnątrz Labelbox z tą etykietą. `div` zachowuje swoją akapit jako element potomny: Labelbox może otaczać zawartość, nie tylko dane wejściowe.

`box_width`, `box_padding`, `box_border` i `box_border_radius` stylizuj zewnętrzny Labelbox. Oba pola mają tę samą szerokość; `box_max_width="100%"` pozwala Summary pasować do mniejszych paneli. Obramowanie używa koloru bieżącego motywu. Są rozdzielone od `color` lub `padding` na samym elemencie. Spróbuj zmienić szerokość lub wypełnienie, lub dodaj `lbl_position="L"` aby umieścić etykietę po lewej stronie.

To jest ten sam Labelbox używany przez komponenty Gramlot, które są wprowadzane w następnym rozdziale. `html_button` jawnie wybiera natywny przycisk HTML; `button`
wybiera bogatszy komponent Gramlot. Natywny przycisk w tym przykładzie nie ma żadnego działania.
