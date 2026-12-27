# Tablas con encabezados y totales

**Prueba esto:** Comprueba un total de fila y los totales finales. En tu propia copia, añade una región a ROWS: el bucle y los cálculos la incluyen automáticamente.

Una tabla con encabezados, filas y un total. Aprenderás cómo convertir un pequeño conjunto de datos en una tabla legible sin repetir las declaraciones de fila.

**Usos:** Source y HTML/SVG nativos. Sin vinculación de datos.

<details>
<summary>Más detalle</summary>

**Objetivo:** Derivar filas y totales de un único conjunto de datos fijo.

**Antes de esta lección:** [e03 · Listas](03-lists.md). 

## Lee la página

`ROWS` contiene North (12, 8), South (9, 11) y West (15, 6). `thead`, `tbody` y `tfoot` dan la estructura de la tabla; `scope` identifica encabezados de fila/columna. Python calcula `q1 + q2` antes de escribir cada celda.

```python
for value in (q1, q2, q1 + q2):
    row.td(str(value))
```

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Las vinculaciones, acciones y cualquier Lógica se ejecutan en el navegador; Python no ejecuta las cadenas de Python que contienen JavaScript.

## Pruébalo y predice el resultado

1. Comprueba los totales de fila: 20, 20 y 21.
2. Comprueba el pie de página: Q1 = 36, Q2 = 25, total = 61. Explica por qué ambos totales usan las mismas tuplas.

## Cámbialo y compruébate a ti mismo

Añade `("East", 2, 3)` a `ROWS` y recarga.

**Respuesta:** los nuevos totales de fila 5; el pie de página se convierte en 38, 28 y 66. No es necesario editar ninguna aritmética específica de celda, porque el bucle y las sumas leen el conjunto de datos ampliado.

## El mismo ejemplo en diferentes etapas

En la lección c01 0.2.0 posterior, la misma idea de un total calculado se convierte en `dataFormula`: los cambios de entrada modifican Data y el marco programa la recomputación. El antiguo cálculo estático sigue siendo válido para un informe fijo.

## Límites y siguiente paso

Los totales se fijan en el Source construido. Editar una constante requiere una reconstrucción/recarga; no establece fórmulas activas.

Continúa con [e06 · Formularios](../02-native_controls/01-forms.md). Consulta también [la referencia de autoría](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explica el contrato completo.

</details>
