# Fórmulas de fila · totales, IVA y cadenas

Una columna con una `formula` calcula su campo para cada fila y escribe el resultado en la Bag de fila. Las líneas de orden siguientes calculan el total de línea, el importe del IVA y el importe bruto.

## Pruébalo

- Cambia la cantidad en una fila y sal de la celda. El total, el importe del IVA y el bruto se actualizan en
  esa fila.
- Cambia **IVA %** encima de la cuadrícula mientras escribes (`live=True`). El importe del IVA y el
  importe bruto de cada fila se actualizan; los datos de página `sample.vat` son la entrada.
- Cambia el precio unitario. El total, luego el importe del IVA, luego el bruto se recalculan en este
  orden.
- Abre el Inspector: los resultados de las fórmulas se escriben en los nodos de fila, por lo que cualquier
  otra cuadrícula o formulario en las mismas filas los ve.

## Lee el código

```python
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('tax', dtype='N', formula='total * vat / 100',
         formula_vat='^.vat', calculated=True)
s.column('gross', dtype='N', formula='total + tax', calculated=True)
```

Los nombres de fórmula hacen referencia a campos de fila y a `formula_<name>` parámetros. `formula_vat`
escrito `^.vat` recalcula cuando esos datos cambian; `=path` leería el valor actual sin desencadenar, y cualquier otro valor es un literal. La ruta es relativa al contenedor `datapath`, aquí `sample`.

Las columnas forman una cadena: `gross` depende de `tax`, que depende de `total`. La cuadrícula los evalúa en orden de dependencia, donde sea que se declaren, y rechaza un ciclo. `calculated=True` calcula la fórmula cuando la cuadrícula se configura; de lo contrario, se ejecuta por primera vez cuando cambia una dependencia.

Los precios y el IVA son decimales exactos (`dtype='N'`). Las fórmulas aquí son aritmética simple, por lo que se evalúan sin compilar código y mantienen precisión decimal. Una fórmula se recalcula cuando un valor confirmado llega a la Bag, no mientras se escribe un borrador. También son posibles otras expresiones JavaScript; solo se ejecutan desde una `struct` y necesitan una página que permita evaluación en línea.
