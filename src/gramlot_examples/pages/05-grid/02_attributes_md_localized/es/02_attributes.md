# Filas como atributos

Lee el mismo tipo de registros de atributos de nodo, con celdas numéricas y booleanas tipificadas.

## Pruébalo

Inspect Data: el valor de la fila está vacío y sus campos son atributos. El cero y falso permanecen visibles.

## Lee el código

`rowMode='attributes'` lee campos de los atributos de cada nodo de fila. `dtype='L'`, `dtype='N'` y `dtype='B'` declara enteros, números y booleanos. El formato de precio cambia solo la visualización: la ordenación sigue usando el número original. Compara la cantidad cero y la bandera de disponibilidad falsa con Data.

El adyacente `_data.tytx` proporciona las filas de ejemplo. Las celdas son de solo lectura. Usa la configuración de la galería para comparar temas y modo claro/oscuro. Recargar restaura los datos de ejemplo; estos ejemplos no se guardan en un servidor.
