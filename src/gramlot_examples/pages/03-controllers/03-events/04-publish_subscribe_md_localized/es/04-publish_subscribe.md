# Publicar y suscribirse a mensajes

**Prueba esto:** Ejecuta el controlador directo, luego Publica. Ambos alcanzan el mismo resumen; los receptores independientes muestran dónde se entregó cada mensaje.

Revisar **Controlador de botón**: un botón llama directamente a un controlador, otro publica un mensaje al mismo comportamiento. Luego dirige a dos receptores independientes sin buscar sus IDs, y recopila un mensaje en un diálogo.

**Usa:** Source, Data, Logic con nombre, suscripciones de página/self, referencias creadas y nativas `ask`. Sin llamadas de endpoint. Las lecciones anteriores permanecen en la fase 0.2.0.

**Pruébalo:** edita Message, presiona Controlador directo, luego Publica. El resumen es el mismo excepto por la razón del disparo. Enviar a la izquierda: solo el receptor izquierdo cambia. Preguntar, luego publicar te permite editar el mensaje saliente; Cancelar deja el resumen sin cambios.

<details>
<summary>Más detalle</summary>

El controlador de publicación mantiene el mecanismo de clic c06. El controlador de publicación conoce el tema `saved`; `subscribe_saved=True` conecta el receptor. El publicador no necesita una ruta de disparo de Data para activar ese receptor. Repetir el mismo mensaje aún lo entrega.

Cada receptor declara `selfsubscribe_refresh=True`. Python pasa ese controlador como `target`; Gramlot resuelve la referencia creada en el navegador. `target.publish('refresh', {text})` dirige solo ese nodo. La página JavaScript hace la misma declaración, y ambas usan la clase Logic compartida.

`_ask` añade recopilación de campos nativos al controlador existente. Ejecuta el controlador una vez después de la confirmación y nunca después de la cancelación. Este ejemplo usa métodos con nombre en todas partes; no necesita evaluación de JavaScript en línea. Para una confirmación condicional usa una cadena `_ask` con `_ask_if`; esas condiciones en línea necesitan la política CSP correspondiente.

**Ejercicio:** suscribe un segundo controlador a `saved`, escribiendo otra ruta de Data. Predice si ambos se ejecutan cuando se presiona Publica. **Respuesta:** ambos se ejecutan, en orden de registro; cada uno debe escribir su propio resultado. Una auto-suscripción no se suscribe también al tema de página simple.

**Datos de ejemplo:** `04-publish_subscribe_data.tytx` suministra la Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la interfaz; los bindings manejan ediciones posteriores.

</details>
