# Selección · ninguna, única y múltiple

Una cuadrícula selecciona filas según `selectionMode`. El grupo de opciones encima de la cuadrícula escribe el modo en Data, y la cuadrícula lo lee. La lista debajo de la cuadrícula muestra lo que publica la cuadrícula.

## Pruébalo

- Elegir **Múltiple** (el predeterminado). Haz clic en una fila, luego Ctrl/Cmd+clic en otra para alternar
  la selección, y Mayús+clic para seleccionar el rango desde la primera. Ctrl/Cmd+A selecciona
  todas las filas visibles.
- Leer **selectedPkeys**: las identidades de las filas seleccionadas, en el orden de la
  selección. **selectedId** es la fila actual. **selected_description** enumera las
  descripciones distintas. **selectionLength** cuenta las filas seleccionadas.
- Elegir **Única**. Un clic selecciona una fila y Arriba/Abajo mueven la fila actual.
  Las filas ya seleccionadas permanecen seleccionadas hasta el siguiente clic.
- Elegir **Ninguna**. La selección se borra, los clics no seleccionan nada y la lista
  permanece vacía.
- Ordena una cabecera o busca con un filtro que excluya una fila seleccionada: un ordenamiento mantiene la selección, mientras que una fila que sale de la vista pierde la selección.

## Lee el código

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', rowHeaders=True,
    selectionMode='^.mode', selectedId='^.id', selectedPkeys='^.keys',
    selected_description='^.names', height='300px')
```

La etiqueta del nodo identifica cada fila (`r1`, `r2`, …). La cuadrícula solo escribe en las rutas de publicación que declara. Aquí se usan `selectedId`, `selectedPkeys` y la familia `selected_<field>`. La cuadrícula siempre escribe `selectionLength` junto a las demás rutas. Otras rutas como `selectedIndex`, `selectedRowidx`, `selectedNodes` y `selectedRowData` funcionan del mismo modo.

La cuadrícula declara `selectionMode` y `selected_<field>`, por lo que `frameGrid` las encamina a la cuadrícula sin prefijo. Las rutas son relativas al contenedor
`datapath`, por lo que la página debajo de la cuadrícula las lee con `^.id`, `^.keys`, `^.names`
y `^.selectionLength`. La selección nunca se cuenta como un cambio de edición.
