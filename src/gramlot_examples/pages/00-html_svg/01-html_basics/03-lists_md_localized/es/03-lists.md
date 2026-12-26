# Elementos secundarios y estilos

> **Lo que aprenderás**
>
> Construye un contenedor con elementos secundarios, genera una lista con un bucle y estiliza el
> resultado a través de atributos separados.

## Un contenedor y sus elementos secundarios

`section = root.section(...)` crea un contenedor. Llamar a `section.h2(...)`
añade su encabezado; `section.ul()` añade su lista. El `items` devuelto permite añadir elementos secundarios dentro de esa lista.

En Inspector, abre Source: el encabezado y la lista pertenecen a la sección; los tres elementos de la lista pertenecen a la lista.

## Una declaración, tres elementos

El bucle llama a `items.li(name)` una vez para cada nombre. Añade otro nombre y recarga: obtienes otro elemento de lista sin otra declaración.

El bucle construye Source cuando se crea la página. No observa cambios posteriores en Data como los enlaces de la lección anterior.

## Estilos como atributos

En la sección, `padding` proporciona espaciado interno, `border_radius` redondea las esquinas y `background` le da al grupo una superficie visible. En el encabezado,
`color` cambia solo el título. Gramlot traduce estos atributos a CSS.

Intenta cambiar el color del encabezado de `steelblue` a `seagreen`. Recarga y verifica que la lista mantenga su propio color de texto.

## Compara el ejemplo y el código lado a lado

Arrastra la etiqueta de pestaña Ejemplo, Explicación o Código fuera de la barra para abrir ese panel en una ventana flotante. Mueve la ventana por su barra de título y redimensiónala desde su esquina para organizar el ejemplo junto a estas instrucciones o su código.

Cierra la ventana flotante con **×** para devolver el mismo panel a su pestaña. Desacoplar y acoplar preservan el estado del ejemplo en ejecución.
