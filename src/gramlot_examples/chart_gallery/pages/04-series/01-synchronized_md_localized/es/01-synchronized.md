# Gráficos sincronizados

Lee dos mediciones en el mismo segundo con un cursor X compartido.

## Pruébalo

Muévete a través del gráfico superior al segundo 6. El gráfico inferior sigue en la misma posición X. Lee 16 m/s y 89 W en sus escalas separadas. Elige **Separado** y muévete de nuevo. Elige **Vinculado** para restaurar el seguimiento.

## Cómo funciona

Ambas vistas leen las mismas filas. La primera vincula sus opciones de motor a `^.options`, la segunda a `^.peer`. El selector cambia solo `.peer.syncKey`. Las claves coincidentes vinculan los cursores X. Cada gráfico mantiene su propia escala Y.
