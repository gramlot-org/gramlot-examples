# Totales de pie de página

Una fila de pie de página suma columnas. `footer='Totals'` muestra la fila con un título, y
`totalize=True` en una columna suma su campo.

## Pruébalo

- Lee el pie de página: la cantidad total y el total del pedido, formateados con
  `footer_format='0.00'`.
- Debajo de la cuadrícula, **Total del pedido** es un elemento de página que lee la misma suma de
  `^.totalize.total` en Data.
- Busca `lamp`. La cuadrícula muestra dos filas, pero el pie de página y el total de la página
  no cambian: los totales cubren todas las filas del almacén, no solo las mostradas.
- Abre Inspector y encuentra `sample.totalize`. La cuadrícula escribe una ruta para cada
  columna totalizada.

## Lee el código

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', footer='Totals', searchOn=True, height='340px')
s.column('quantity', dtype='L', totalize=True)
s.column('total', dtype='N', formula='quantity * price', calculated=True,
         totalize=True, footer_format='0.00')
main_content.div().span('^.totalize.total', dtype='N', format='0.00')
```

`footer=True` muestra la fila sin un título. `totalize=True` publica la suma en
`.totalize.<field>` relativa a la Source de la cuadrícula. Un valor de texto, `totalize='.summary.done'`,“da otra ruta de Data. Los totales se publican también cuando no se muestra una fila de pie de página. Los booleanos se cuentan como 0 y 1.

`footer_value` establece un texto de pie de página fijo para una columna. Un total que no puede calcularse se publica como null y se muestra como un guión con el error como información sobre herramientas. Los totales de filas filtradas no se publican.
