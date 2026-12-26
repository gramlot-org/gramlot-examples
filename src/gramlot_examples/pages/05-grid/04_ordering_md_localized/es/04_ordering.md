# Ordenamiento multicolumna y arrastre de filas

Ordena valores Bag brutos con múltiples criterios y luego establece un orden de fila manual.

## Pruébalo

Haz clic en Category, luego Mayús+clic en Quantity. Compara categorías iguales. Arrastra una fila para cambiar al orden manual; los indicadores de ordenamiento se borran.

## Lee el código

Los números se ordenan como números Bag brutos, incluyendo 2 y 12. El ordenamiento calcula un índice cuyos valores son los nodos originales en la vista de colección de esta cuadrícula; nunca reordena ni anota el Bag empresarial. Arrastra una fila antes o después de otra: `selfDragRows=True` solicita a la misma vista que actualice su índice y borre su ordenamiento activo. Otra cuadrícula sobre el mismo Bag mantiene su propio índice y criterios.

El `_data.tytx` adyacente proporciona las filas de ejemplo. Las celdas son de solo lectura. Usa la opción Settings de la galería para comparar temas y modo claro/oscuro. Recargar restaura los datos de ejemplo; estos ejemplos no se guardan en un servidor.

Para direcciones mixtas: haz clic en Category (ascendente), Mayús+clic en Quantity (ascendente), luego Mayús+clic en Quantity nuevamente (descendente). Las flechas del encabezado muestran la dirección y los números muestran la prioridad. Estas solicitudes afectan solo esta vista de cuadrícula.
