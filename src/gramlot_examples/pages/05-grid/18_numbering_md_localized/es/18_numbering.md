# Numeración y sumas acumuladas

Tres fórmulas no se almacenan en las filas. Cada cuadrícula las calcula por sí sola en sus propias filas visibles, en su propio orden:

- `#` es el número de fila, a partir de 1.
- `+=total` es la suma acumulada de `total`.

`%=total` es diferente: es el porcentaje de cada fila del total de la columna sobre todas las filas, y se escribe en la Bag de filas como una fórmula normal.

## Pruébalo

- Lee la **#** columna y la **Suma acumulada** columna: la suma acumulada crece
  fila a fila y termina en el total del pedido.
- Ordena Precio unitario descendente. Los números se reinician desde 1 en el nuevo orden y la
  suma acumulada se acumula en ese orden.
- Escribe `lamp` en el campo de búsqueda. Las dos filas visibles se numeran 1 y 2 y la
  suma acumulada se reinicia. Las celdas de estas dos columnas tienen un
  fondo diferente: numeran solo las filas visibles. Los números del encabezado de fila de una
  cuadrícula con `rowHeaders=True` se comportan de la misma manera.
- Borra la búsqueda. Los números vuelven a 1..8 y el fondo desaparece.
- **% del total** no cambia con la búsqueda: cubre todas las filas.

Ordenar o buscar por `#` o por la suma acumulada es un error, porque estos valores se derivan del orden y no son campos almacenados; hacer clic en sus encabezados no ordena.

## Lee el código

```python
s.column('position', name='#', formula='#')
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('running', dtype='N', formula='+=total')
s.column('share', dtype='N', formula='%=total', calculated=True)
```

Una fórmula que depende de un valor de vista es también un valor de vista. El fondo distintivo es el color del tema `--gramlot-grid-filtered-numbering-background`. Dos cuadrículas en las mismas filas mostrarían cada una su propia numeración.
