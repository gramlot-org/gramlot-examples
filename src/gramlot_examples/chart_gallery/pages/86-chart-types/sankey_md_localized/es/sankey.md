# Sankey

Mostrar un presupuesto mensual como flujos entre nodos.

## Pruébalo

Cambiar un **Cantidad**. El enlace se ensancha o se estrecha. Renombrar un **Para** valor: el nodo se renombra o aparece un nodo nuevo.

Hacer un bucle, por ejemplo establecer **Para** de la `Savings` → `Pension` fila a `Salary`. El área del gráfico muestra un error al nombrar el ciclo. Deshacer el cambio y el gráfico se restaura.

Vaciar una cantidad: ese enlace se omite, nunca se dibuja como cero.

## Lee las declaraciones

- `captionField='source'` es el origen de un enlace y `secondCaptionField='target'` su destino. La medida única `amount` es su ancho.
- Los nodos son los nombres distintos encontrados en ambas columnas. No se declaran en ningún otro lugar.
- Un ciclo no puede ser dibujado por un sankey. El gráfico lo reporta en lugar de permanecer en blanco.
- Una cantidad negativa también es un error.
- Solo el motor ECharts dibuja un sankey.

## Lo que esto enseña

Un gráfico puede construirse a partir de filas que describen relaciones. La cuadrícula edita las relaciones y el gráfico deriva los nodos.
