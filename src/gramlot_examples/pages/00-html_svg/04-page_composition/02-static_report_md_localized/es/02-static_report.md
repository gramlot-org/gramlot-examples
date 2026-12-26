# Informe estático

**Prueba esto:** Lee el informe de resumen a detalle. Sigue cómo las filas y totales se convierten en tablas y gráficos; estos son resultados de muestra fijos, no un servicio en vivo.

Un informe con resumen, gráfico y tabla, todos construidos a partir de los mismos datos. Aprendes cómo reutilizar esos valores para crear vistas coherentes.

**Usos:** Source y HTML/SVG nativos. Sin vinculación de datos.

<details>
<summary>Más detalle</summary>

**Objetivo:** Mantener un resumen, gráfico y tabla coherentes con un conjunto de datos.

**Antes de esta lección:** [e05 · Tablas](../01-html_basics/05-tables.md), [e08 · Formas SVG](../03-svg/01-svg_shapes.md), [e09 · Composición SVG](../03-svg/02-svg_composition.md). 

## Lee la página

`REGIONS` impulsa el resumen, barras SVG, leyenda y tabla. Inicialmente North = 12, South = 9 y West = 15, total 36. El ancho de cada barra es `value * 23`; la posición de la etiqueta también utiliza ese valor. El título SVG es texto literal separado.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los vinculamientos, acciones y cualquier Logic se ejecutan en el navegador; las cadenas de Python que contienen JavaScript no son ejecutadas por Python.

## Pruébalo y predice el resultado

1. Verifica el total 36 y el número de regiones 3.
2. Compara la barra más larga con la tabla: West tiene 15, por lo que su barra mide 345 unidades de viewBox de ancho.

## Cámbialo y verifica tu respuesta

Cambia North de 12 a 14. Actualiza el título SVG literal de «North 12» a «North 14», luego recarga.

**Respuesta:** total 38, aún tres regiones, y el ancho de la barra de North 322. La tabla/gráfico visible se recalcula a partir de la tupla; la descripción accesible requería una edición explícita porque es literal.

## Límites y próximo paso

Este es un informe estático. No lo llames servicio de datos en vivo, y no dejes la descripción accesible obsoleta al cambiar su conjunto de datos.

Continúa con [e12 · Página completa](03-complete_page.md). Consulta también [la referencia de autoría](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explica el contrato completo.

</details>
