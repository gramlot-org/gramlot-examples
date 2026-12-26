# Iconos de árbol y títulos calculados

**Prueba esto:** Expande Documentos en ambos árboles y alterna el título enriquecido. Ambos leen el mismo Bag; los callbacks nombrados eligen diferentes etiquetas e iconos.

Compara texto calculado, etiquetas HTML estructuradas e iconos elegidos por métodos Logic nombrados.

## Pruébalo

Los callbacks son métodos Logic nombrados síncronos llamados como `method(sourceNode, {item, path, opened, selected})`. `getLabel` reemplaza el cálculo de etiqueta; de lo contrario `labelAttribute` precede `labelCb`. Los callbacks de etiqueta retornan exactamente `{text: string}` o `{html: string}`. HTML se desinfecta con DOMPurify; se eliminan scripts, manejadores de eventos y controles de formulario integrados. Los atributos de etiqueta simples y los valores escalares siempre son texto. `getLabelClass` reemplaza el cálculo de clase predeterminado; las clases seleccionadas aún se agregan. `getIconClass` retorna clases CSS; una cadena vacía oculta el icono. No se admite evaluación de cadena de callback ni centinela HTML. Alterna Documents enriquecidos para ver una actualización de atributo Bag en ambos árboles. Estos ejemplos no implementan insignias, acciones de fila o arrastrar/soltar.

**Datos de ejemplo:** `03-callbacks_and_icons_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de UI; los bindings manejan ediciones posteriores.
