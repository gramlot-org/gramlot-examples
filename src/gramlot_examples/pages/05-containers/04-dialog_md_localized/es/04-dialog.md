# Diálogo: edición modal

**Prueba esto:** Abre el diálogo e intenta usar el contador de fondo: está bloqueado hasta que cierres el diálogo. Edita el título, cierra y reabre: el borrador se conserva.

1. Abre el diálogo y edita **Título**. La página y la ventana se vinculan a lo mismo `workspace.title`.
2. Prueba **Título en mayúsculas** en la barra de herramientas superior. Escribe Data; los vínculos actualizan ambas vistas.
3. Mueve, redimensiona, contrae o maximiza la ventana y luego restáurala. El diálogo permanece modal incluso cuando está contraído. El contador de fondo no se puede usar hasta que lo cierres.
4. Cierra con **Hecho** o × y reabre. Cerrar cambia `workspace.open`; conserva Source y el borrador.

Los datos de ejemplo proceden de `04-dialog_data.tytx`. El Bag acompañante también inicializa el contador de demostración en cero. La pantalla del contador usa `"^.clicks"` con `mask="Background clicks: {}"`; las expresiones de puntero pertenecen a atributos, no al texto del nodo. Hacer clic en el botón escribe solo Data local. No hay operación de guardado ni persistencia de servidor en este ejemplo didáctico.

La ventana expone `window.frame.top`, `.center` y `.bottom`: una barra de herramientas arriba, un formulario en el centro y un comando Hecho alineado a la derecha abajo. Todos siguen siendo los mismos componentes durante las operaciones de ventana.

El movimiento, redimensionamiento, contracción y maximización se habilitan explícitamente aquí; los valores predeterminados del diálogo permanecen desactivados.


**Tres regiones de barra de herramientas:** la ventana posee una `framePane`. Su región izquierda contiene una barra de herramientas de iconos vertical, su región superior contiene la barra de herramientas principal y su región inferior contiene las acciones de cierre o Guardar/Cancelar. El centro mantiene los campos editables. Intenta un comando de la mano izquierda y observa cómo se actualiza la misma Data en el centro; el cambio de dirección de la barra de herramientas cambia la presentación, no la propiedad del comando.
