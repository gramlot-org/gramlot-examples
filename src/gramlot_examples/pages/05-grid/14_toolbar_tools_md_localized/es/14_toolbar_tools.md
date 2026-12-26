# Herramientas de barra de herramientas · exportar, imprimir y números de línea

Un FrameGrid sobre ocho líneas de pedido. Tres conmutadores booleanos añaden herramientas de barra de herramientas:
`export=True`, `printRows=True` y `advancedTools=True`. Cada herramienta es un comando de barra de herramientas que accede a la cuadrícula de su marco.

## Pruébalo

- Escribe `lamp` en el campo de búsqueda. Permanecen dos filas.
- Abre el icono de descarga (su tooltip es **Exportar**) y elige **CSV**. El navegador descarga `grid.csv` con las dos
  filas visibles en orden de vista, los títulos de columna primero y los valores como los muestra la cuadrícula.
  los muestra.
- Ordena Precio unitario en orden descendente, borra la búsqueda y exporta **JSON**. El archivo
  es una matriz de objetos indexados por campo, con valores sin procesar, en orden ordenado.
- Exporta **TYTX**, **XML** y **Excel**. TYTX y XML conservan las etiquetas de fila. Excel
  escribe números como celdas numéricas.
- Selecciona **Imprimir**. El navegador imprime las filas visibles como una tabla simple.
- Abre el **…** menú (**Herramientas avanzadas**) y selecciona **Números de línea**. Aparecen los números de fila;
  selecciónalo de nuevo para ocultarlos. El menú repite Exportar e Imprimir.

## Lee el código

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True,
    export=True, printRows=True, advancedTools=True, height='340px')
```

`export=True` ofrece CSV, JSON, TYTX, XML y Excel. Una lista como
`export='csv,json'` restringe los formatos. El nombre del archivo es la etiqueta de cuadrícula más la extensión de formato. Solo se exportan las filas visibles y las columnas visibles, por lo que una búsqueda, un orden o un filtro de columna cambia el archivo.

`printRows` y `advancedTools` siguen el mismo patrón que `searchOn`: un conmutador en el marco compone una barra de herramientas `menuline` cuyo comando pertenece al `grid`
namespace. `grid:lineNumbers` alterna `rowHeaders`. Un valor literal cambia la Source de la cuadrícula; un `^` puntero escribe Data en su lugar.

Las filas de ejemplo están en el `_data.tytx`adyacente, con precios Decimal exactos. Nada se envía a un servidor.
