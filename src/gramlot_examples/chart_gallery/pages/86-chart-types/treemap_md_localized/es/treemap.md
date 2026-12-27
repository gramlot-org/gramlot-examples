# Treemap

Mostrar un presupuesto de empresa, departamento > equipo > elemento de costo, como rectángulos anidados.

## Pruébalo

Elige un elemento principal en el selector. La cuadrícula muestra los elementos secundarios de ese elemento principal. Edita un **Importe** de un elemento de costo: su rectángulo y el rectángulo de cada elemento principal por encima de él cambian.

Vacía un importe: ese elemento de costo se omite. Un equipo cuyos elementos están todos vacíos también se omite.

Elige **Engineering** e introduce un importe en una fila de equipo. El área del gráfico muestra un error que nombra el equipo: el valor de un elemento principal es la suma de sus elementos secundarios, por lo que un elemento principal no puede llevar la medida. Vacía la celda y el gráfico se restaura.

Haz clic en un rectángulo para explorar. La ruta de acceso en la parte inferior sube de nuevo.

## Lee las declaraciones

- `rowMode='attributes'` es obligatorio. Cada nodo lleva `name` y `amount` como atributos. `rowMode='values'` muestra un error.
- Un nodo cuyo valor es un Bag es un elemento principal y sus nodos anidados son sus elementos secundarios, a cualquier profundidad. Cualquier otro nodo es una hoja.
- `measure='amount'` nombra la única medida. Solo las hojas la llevan. Una hoja negativa muestra un error.
- Los nodos de nivel superior toman un color cada uno y sus descendientes lo heredan.
- El gráfico lee el Bag anidado completo. Un cambio a cualquier profundidad lo redibuja.
- Solo el motor ECharts dibuja un treemap.

## Qué enseña esto

Una jerarquía es un Bag anidado. El gráfico suma las ramas. La cuadrícula edita una rama a la vez, por lo que cada rama tiene su propia cuadrícula y el selector muestra una de ellas.
