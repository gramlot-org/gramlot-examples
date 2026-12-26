# Flotante: mantener la página usable

**Prueba esto:** Abre la ventana flotante y luego usa el contador de fondo. Ambos permanecen usables. Edita el título y observa cómo se actualiza la página; cierra y reabre para mantener el mismo borrador.

1. Abre la ventana flotante y edita **Título**. La página y la ventana se vinculan al mismo `workspace.title`.
2. Prueba **Título en mayúsculas** en la barra de herramientas superior. Escribe en Data; los vinculantes actualizan ambas vistas.
3. Mueve, redimensiona, colapsa o maximiza la ventana y luego restáurala. La ventana flotante no es modal: el contador de fondo permanece usable, incluso mientras editas o colapsa la ventana.
4. Cierra con **Hecho** o × y reabre. Cerrar cambia `workspace.open`; conserva Source y el borrador.

Los datos de ejemplo provienen de `05-floating_data.tytx`. El Bag complementario también inicializa el contador de demostración a cero. La pantalla del contador utiliza `"^.clicks"` con `mask="Background clicks: {}"`; las expresiones de puntero pertenecen a atributos, no al texto del nodo. Hacer clic en el botón escribe solo Data local. No hay operación de guardado ni persistencia de servidor en este ejemplo didáctico.

La ventana expone `window.frame.top`, `.center` y `.bottom`: una barra de herramientas arriba, un formulario en el centro y un comando Hecho alineado a la derecha abajo. Todos permanecen como los mismos componentes durante las operaciones de ventana.

El movimiento, redimensionamiento y colapso están habilitados por defecto para floatingPane; la maximización está habilitada explícitamente aquí.


**Tres regiones de barra de herramientas:** la ventana posee una `framePane`. Su región izquierda contiene una barra de herramientas de iconos vertical, su región superior contiene la barra de herramientas principal y su región inferior contiene las acciones de cierre o Guardar/Cancelar. El centro conserva los campos editables. Prueba un comando de lado izquierdo y observa la misma Data actualizarse en el centro; el cambio de dirección de la barra de herramientas cambia la presentación, no la propiedad del comando.
