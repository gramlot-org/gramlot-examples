# Grupos de columnas y alturas de filas

Agrupa columnas, muestra notas multilínea y redimensiona filas individuales.

## Pruébalo

Arrastra un borde de columna o un borde de número de fila. Mueve columnas entre posiciones visuales: mantienen su pertenencia al grupo.

## Lee el código

`struct().colgroup(...)` declara grupos de columnas con nombre. Los colores utilizan variables de tema. La columna de notas utiliza `white_space='pre-wrap'`. `rowHeaders=True` genera números de fila; `rowResize=True` permite cambios de altura individual. Arrastra un borde de columna para cambiar su ancho en la estructura Data, o arrastra una columna para moverla; se retiene su pertenencia al grupo original. Arrastra el borde inferior de un número de fila para cambiar la altura; haz doble clic para restablecerla.

El adyacente `_data.tytx` proporciona las filas de ejemplo. Las celdas son de solo lectura. Utiliza la configuración de galería para comparar temas y modo claro/oscuro. Recargar restaura los datos de ejemplo; estos ejemplos no se guardan en un servidor.
