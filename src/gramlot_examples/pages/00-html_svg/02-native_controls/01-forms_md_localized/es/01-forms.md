# Etiquetas y cuadros

> **Lo que aprenderás**
>
> Dale a cualquier elemento HTML una etiqueta y estiliza su cuadro exterior, utilizando el mismo
> mecanismo Labelbox que los componentes de Gramlot.

`input` y `div` son elementos HTML ordinarios. Añadir `lbl` le pide a Gramlot que presente el elemento dentro de un Labelbox con esa etiqueta. El `div` mantiene su párrafo como elemento hijo: un Labelbox puede rodear contenido, no solo una entrada.

`box_width`, `box_padding`, `box_border` y `box_border_radius` estilizan el Labelbox externo. Ambos cuadros tienen el mismo ancho; `box_max_width="100%"` permite que Summary se ajuste a paneles más pequeños. El borde utiliza el color del tema actual. Son separados de `color` o `padding` en el elemento mismo. Intenta cambiar el ancho o el relleno, o añade `lbl_position="L"` para colocar una etiqueta a la izquierda.

Este es el mismo Labelbox utilizado por los componentes de Gramlot, que se presentan en el siguiente capítulo. `html_button` selecciona explícitamente el botón HTML nativo; `button`
selecciona el componente más rico de Gramlot. El botón nativo en este ejemplo no tiene acción.
