# Mover nodos y ramas con canvasSvg

Los tres grupos son hermanos en un SVG. Cada uno tiene un `moveId`. Los dos `moveParent` valores definen una rama de A a través de B a C. Intenta mover A con Shift para mover todo el diagrama.

La línea y la curva usan `moveFrom` y `moveTo` para seguir sus puntos finales. Cuando B se mueve, el final de la línea y el inicio de la curva lo siguen. El primer punto de control de la curva también viaja con B.

- Arrastra B y elige **Deshacer** para invertir el movimiento. Elige **Rehacer** para aplicarlo de nuevo. Cada comando aparece solo cuando está disponible.
- Activa **Mostrar cuadrícula** y mueve B entre líneas. La cuadrícula sola deja el movimiento libre.
- Habilita **Ajustar a la cuadrícula**, oculta la cuadrícula y arrastra de nuevo. B aún se ajusta al paso de cuadrícula seleccionado. Cambia el paso de 10 a 20 unidades SVG y arrastra de nuevo. Cuando mueves una rama, C mantiene su distancia de B.
- Usa **Ampliar** hasta que el dibujo exceda la ventana gráfica. Arrastra el fondo para desplazarte, luego usa **Alejar** o pellizca para cambiar la escala.
- Elige **Restaurar diseño** para devolver los nodos a sus posiciones iniciales. El zoom, la posición de desplazamiento y la configuración de la cuadrícula permanecen como estaban.

El lienzo proporciona la barra de herramientas. El SVG mantiene los desplazamientos localmente. Vincula `moveOffsets` a una ruta de Data cuando otra parte de la página necesita esos desplazamientos.
