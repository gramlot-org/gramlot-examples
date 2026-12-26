# Dos grillas, vistas independientes

Las grillas muestran **los mismos nodos Bag** a través de dos vistas de colección independientes. La primera comienza solo con Furniture, ordenada por Category ascendente y Quantity descendente. La segunda comienza con Quantity >= 2, ordenada por Quantity descendente y Unit price ascendente.

## Pruébalo

- Busca, ordena o arrastra filas en una grilla. La otra mantiene su propio filtro y orden.
- Haz clic **Alterna la cantidad de Linen chair**. Ambas vistas ven el mismo registro actualizado:
  en cero permanece en Furniture y sale de la vista filtrada por cantidad. Alterna
  de nuevo para recuperarlo. Ningún registro fue copiado o eliminado por filtrado.
- Redimensiona una fila: su altura también pertenece a esa grilla.
- Borra una búsqueda: solo esa vista revela todas las filas, reteniendo su orden actual.

## Orden ascendente y descendente mixto

1. Haz clic **Category**: ascendente, prioridad 1.
2. Mayús+clic **Quantity**: ascendente, prioridad 2.
3. Mayús+clic **Quantity** de nuevo: descendente, aún prioridad 2.

El resultado es **Category ↑ 1, Quantity ↓ 2**. Un clic simple elige una única columna de ordenamiento; Mayús+clic preserva las otras. Cada encabezado activo muestra su flecha y número de prioridad. Intro/Espacio en un encabezado enfocado tiene el mismo comportamiento, incluido Mayús. Arrastrar una fila cambia solo esa vista a orden manual.

## Lee el código

Ambas declaraciones frameGrid usan `.rows`. Cada Source de grilla posee un
`BagCollectionView`; el elemento padre `BagCollectionStore` suministra los nodos originales y sus notificaciones de cambio. Los índices de ordenamiento y filtros no se almacenan en los nodos de negocio compartidos. La estructura de grilla permanece como Data ordinaria.

`sortedBy` y `filter` son solicitudes declarativas. El ejemplo suministra valores iniciales diferentes; los bindings reactivos pueden emitir solicitudes posteriores cambiando esos valores. Los criterios interactivos actuales pertenecen a la vista y no se escriben nuevamente en estos parámetros. El análisis numérico/de fecha del filtro hereda la locale del navegador.

Las celdas permanecen de solo lectura. El botón usa un método Logic normal para cambiar el Bag compartido. Recargar restaura las filas de ejemplo y las dos vistas iniciales; no hay almacenamiento de base de datos ni filtrado remoto en este ejemplo.
