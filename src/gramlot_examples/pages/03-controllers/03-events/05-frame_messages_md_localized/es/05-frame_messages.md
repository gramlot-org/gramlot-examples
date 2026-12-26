# Intercambiar mensajes entre marcos

**Prueba esto:** Envía un mensaje al hijo y luego responde desde él. Compara los dos registros para ver qué marco recibió cada mensaje.

Envía un mensaje a la página incrustada y luego responde desde esa página. El ejemplo reutiliza el receptor de tema de página de **Publicar y suscribirse** y añade un destino a `publish`.

**Utiliza:** Source, Data, Logic con nombre, referencias de iframe creadas y relación directa padre/hijo `postMessage`. Sin llamadas a puntos finales ni mensajería de servidor.

**Pruébalo:** edita el Mensaje externo y presiona Enviar a hijo una vez que el botón esté habilitado. Ambos resúmenes cambian: la publicación es local primero, luego llega al hijo seleccionado. Edita el Mensaje del hijo y presiona su Responder al padre. El hijo publica localmente primero y el padre recibe la respuesta.

<details>
<summary>Más detalles</summary>

El iframe `src` está enlazado a `^.frame_url` y su tamaño proviene de la clase `frame-preview` de la hoja de estilos de la lección. El controlador de configuración escribe `.frame_url` con la misma página y el `#child` hash, por lo que la página se abre a sí misma dentro del iframe. El iframe establece `src_wrapper="data"` para cargar los datos de ejemplo sin repetir el encabezado de la galería y las pestañas. En esa página hijo el controlador oculta la sección padre y no escribe URL, por lo que el anidamiento se detiene después de un hijo. El hash de URL es solo el selector de modo de este ejemplo; no es una dirección de mensajería.

Tanto Python como JavaScript pasan el Source del iframe como `target`. Logic utiliza `{topic: 'message', iframe: target}`. El hijo utiliza `{topic: 'message', parent: true}`. Todas las llamadas entre marcos utilizan postMessage, incluidas las páginas del mismo origen; cada página receptora activa su subscribe_message controlador ordinario.

Enviar a hijo comienza deshabilitado. Cuando el hijo está listo para recibir mensajes, el manejador del iframe `onStarted` establece `.childReady` en verdadero y el enlace habilita el botón. Si la conexión se interrumpe, el remitente muestra el error de entrega. No hay cola automática ni difusión. Los objetos Source/DOM permanecen locales: la referencia del iframe selecciona un destino local, mientras que solo los datos del mensaje cruzan la conexión. Recargar el hijo establece una nueva conexión.

**Ejercicio:** añade otro hijo propio y envía solo a su referencia. **Respuesta:** la entrega local sigue ocurriendo, pero solo el hijo seleccionado recibe la copia remota. No hay difusión recursiva en esta versión.

**Datos de ejemplo:** `05-frame_messages_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan las ediciones posteriores.

</details>
