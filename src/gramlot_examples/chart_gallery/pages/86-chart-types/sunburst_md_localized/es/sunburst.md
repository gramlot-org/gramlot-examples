# Gráfico de anillo

Muestra un presupuesto de empresa, departamento > equipo > partida de costo, como anillos concéntricos.

## Pruébalo

Elige un elemento padre en el selector. La cuadrícula muestra los elementos secundarios de ese padre. Edita un **Importe** de una partida de costo: su arco y los arcos de cada padre superior cambian.

Vacía un importe: esa partida de costo se omite. Un equipo cuyos elementos están todos vacíos también se omite.

Elige **Engineering** y escribe un importe en una fila de equipo. El área del gráfico muestra un error que nombra el equipo: el valor de un padre es la suma de sus elementos secundarios, por lo que un padre no puede llevar la medida. Vacía la celda y el gráfico se restaura.

Haz clic en un arco para ampliar. Haz clic en el centro para volver atrás.

## Lee las declaraciones

- `rowMode='attributes'` es obligatorio. Cada nodo lleva `name` y `amount` como atributos. `rowMode='values'` muestra un error.
- Un nodo cuyo valor es un Bag es un padre y sus nodos anidados son sus elementos secundarios, a cualquier profundidad. Cualquier otro nodo es una hoja.
- `measure='amount'` nombra la única medida. Solo las hojas la llevan. Una hoja negativa muestra un error.
- Los nodos de nivel superior toman un color cada uno y sus descendientes lo heredan. El nivel superior es el primer anillo, el centro contiene la raíz.
- El gráfico lee el Bag anidado completo. Un cambio en cualquier profundidad lo redibuja.
- Solo el motor ECharts dibuja un gráfico de anillo.

## Lo que esto enseña

El mismo Bag anidado dibuja un mapa de árbol o un gráfico de anillo: solo cambia el elemento, `chartTreemap` o `chartSunburst`La jerarquía pertenece a los datos, no al gráfico.
