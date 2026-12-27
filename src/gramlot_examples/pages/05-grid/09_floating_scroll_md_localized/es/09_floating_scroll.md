<a id="ge-grid-09"></a>
# Cuadrícula flotante · redimensionar y desplazar

El panel flotante se abre con 1000 registros ya en una Bag residente. Su centro utiliza diseño flexible con relleno de 5 píxeles en los cuatro lados. FrameGrid llena el espacio restante sin altura fija. Su propia región superior contiene la barra de búsqueda; su centro contiene la Grid. El panel flotante no tiene barra de herramientas de contenido separada. La ventana y la cuadrícula utilizan componentes compartidos, sin controladores de redimensionamiento o desplazamiento específicos del ejemplo.

1. Arrastre la esquina inferior derecha de la ventana para hacerla más corta y más alta. La barra de búsqueda
   y los encabezados de columna permanecen encima del cuerpo desplazable.
2. Amplíe la ventana e inspeccione las notas de entrega multilínea. Estréchela de nuevo:
   los anchos de columna declarados se mantienen, con desplazamiento horizontal cuando sea necesario.
3. Arrastre el borde inferior de un número de fila para agrandar esa fila. Redimensione la ventana,
   desplácese y regrese: esa fila mantiene su altura manual.
4. Enfoque el cuerpo desplazable y presione Fin para llegar a **F1000**, luego Inicio para regresar.
   Solo se montan las filas visibles y un margen.
5. Búsqueda **F0999**, borre el filtro, luego ordene una columna. Cierre y reabre el
   panel flotante: la cuadrícula mantiene su vista y alturas de fila.

El controlador de redimensionamiento también acepta teclas de flecha (10 píxeles, o 1 con Mayús). Las alturas de fila natural no vistas se estiman hasta que se miden; la extensión de la barra de desplazamiento puede ajustarse a medida que las filas entran en la ventana gráfica. Los datos permanecen completamente residentes.
