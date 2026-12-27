# Herramientas de filas · agregar, duplicar y eliminar

Tres interruptores más de `frameGrid` cambian las filas del almacén Bag:
`addrow`, `duprow` y `delrow`. Necesitan una columna editable, y `duprow` y
`delrow` también necesitan un modo de selección. `gridsemaphore` muestra el estado de edición.

## Pruébalo

- Seleccionar **Agregar fila**. Una fila aparece al final con la descripción `New item` y
  cantidad 1, los valores de `addrow_defaults`. Haz doble clic en una celda para editarla.
- Selecciona dos filas (Ctrl/Cmd+clic) y elige **Duplicar**. Cada fila seleccionada se
  copia en una nueva fila con una nueva identidad.
- Selecciona una fila y elige **Eliminar**. Las filas seleccionadas se eliminan.
- Observa los contadores de **Errores** y **Cambios** al final de la barra de herramientas. Agregar,
  duplicar o eliminar una fila incrementa **Cambios**; un valor inválido en una
  celda editada incrementa **Errores**.

## Lee el código

```python
frame = main_content.frameGrid(
    datapath='sample', storepath='.rows', rowMode='attributes',
    selectionMode='multi', addrow=True,
    addrow_defaults={'description': 'New item', 'quantity': 1},
    duprow=True, delrow=True, gridsemaphore=True, height='340px')
```

Cada herramienta es un comando de barra de herramientas del `grid` espacio de nombres: `grid:addrow`,
`grid:duprow` y `grid:delrow`. Cambian el Bag de filas, por lo que las fórmulas, los totales y la sesión de edición ven las nuevas filas como cualquier otro cambio.

`gridsemaphore=True` agrega un `editingStatus` a la barra de herramientas. El marco se convierte en el formulario cuya sesión utiliza la cuadrícula, por lo que el marco necesita su propio `datapath`; aquí es
`sample`. Sin una columna editable, o sin un modo de selección para `duprow` y
`delrow`, la cuadrícula reporta un error cuando se configura. Recargar el ejemplo restaura los datos de muestra: nada se guarda en una base de datos.
