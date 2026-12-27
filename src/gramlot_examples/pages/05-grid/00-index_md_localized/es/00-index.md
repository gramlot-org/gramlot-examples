# Grid

Un pedido tiene una fila por artículo. Una grid puede mostrar el producto, la cantidad y el precio unitario en columnas separadas. En Gramlot las filas viven en una Data Bag. Las columnas describen qué campos mostrar y cómo mostrarlos.

## Elegir una grid

Usa **grid** cuando una tabla encaja en un diseño que ya tienes. Usa **frameGrid** cuando las personas necesitan trabajar con las filas. Coloca la misma grid en un marco donde puedes añadir un campo de búsqueda, comandos de fila o un botón de exportación.

## Un conjunto de filas, dos vistas

En **Dos grids, vistas independientes**, una grid muestra muebles y la otra muestra artículos con al menos dos unidades. Cambia la cantidad de la silla de lino a cero. La silla permanece en la grid de muebles y desaparece de la grid filtrada por cantidad. Ambas leen el mismo registro. Cada grid decide qué filas mostrar y en qué orden.
