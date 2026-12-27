# Medidores

Muestra un valor en una aguja de marcador, un anillo de progreso o un arco de semicírculo.

## Pruébalo

Mover **Valor**. Los tres medidores en la parte superior lo siguen. Establece **Valor** por encima de **Máx** o por debajo de **Mín**: la aguja se detiene en su final, el texto sigue mostrando el valor real. Cambia **Mín** y **Máx** para redimensionar la aguja.

Editar **Umbrales**. Cada par `value:color` comienza un color en ese valor y se aplica hacia arriba. Por debajo del primer valor, el medidor usa el acento del tema. Un color es un nombre o un código hexadecimal, porque las comas separan los pares. Escribe `0:#67c23a,65:#e6a23c,85:#c23531` para un inicio verde.

Editar **Máscara**. `{}` representa el valor: `{} %`, `{} of 100`, `CPU {}`.

Elige **Presentación**. Establece la presentación del medidor inferior. Los tres medidores en la parte superior fijan las suyas: `needle`, `ring` y `arc`.

El medidor inferior lee `^.cpu?percent`: el valor es el atributo `percent` del nodo Data `.cpu`, y su deslizador escribe ese atributo.

## Lee las declaraciones

- `gauge('^.value', ...)` toma el valor del nodo como su primer argumento, como `span`. El medidor nunca escribe Data.
- `min`, `max`, `mask`, `thresholds`, `presentation` y `caption` aceptan `^` enlaces de datos. Un cambio redibuja el medidor.
- `^.cpu?percent` señala un atributo de un nodo Data. `gauges_data.tytx` establece su valor inicial a 38.
- Data vacío muestra un aviso de información, Sin valor, con Más información; nunca un cero.
- Los colores, fondo y texto siguen el tema claro u oscuro.

## Lo que esto enseña

Un valor no necesita filas ni almacén. El elemento lee la misma sintaxis de puntero que cualquier otro nodo y mantiene su configuración en Data, por lo que un controlador o un formulario pueden cambiarlas.
