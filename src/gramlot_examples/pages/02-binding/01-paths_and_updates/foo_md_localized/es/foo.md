# Cargar y reproducir datos

Cambiar el nombre del cliente. La vista previa se actualiza mientras escribes. Elige un acento diferente para cambiar el color de la vista previa.

El borrador comienza vacío. Utiliza **Reproducir · rellenar muestra**. El nombre aparece inmediatamente y la ciudad se muestra después de una breve pausa. Ahora cambia el nombre del borrador y compáralo con el cliente. El borrador es una copia separada del registro escrito, incluidos sus atributos de nodo.

Presiona Reproducir seguido inmediatamente por **Borrar borrador**. Se cancela la actualización pendiente de la ciudad. Si intentas Reproducir de nuevo, se obtiene una instantánea reciente del cliente actual.

El cliente inicial proviene del archivo Data adyacente compartido por las tres versiones de idioma. Recargar la página restaura ese cliente.

Los campos y comandos del borrador utilizan rutas relativas. Los comandos leen el registro de cliente compartido y publican la muestra pendiente en el estado de UI de la página para que Borrar pueda cancelar una actualización retrasada.
