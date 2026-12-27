# Chat de IA con imágenes

Escribe un mensaje y presiona **Enviar**. PageStore envía la conversación al modelo de Anthropic elegido en **Chat** y escribe la respuesta en la conversación vinculada. Pídele que dibuje una imagen. El servidor usa el modelo de OpenAI elegido en **Imagen** para generar un PNG.
`/image <description>` solicita una imagen directamente.

Abre el engranaje para cambiar el título, las instrucciones o las notas de fondo. Cambian la siguiente solicitud. **Nueva conversación** borra el historial y la configuración. Tus selecciones de modelo se conservan.

El **+** botón adjunta imágenes, PDF y archivos de código/texto UTF-8. Elige hasta cinco archivos. El navegador los carga en bloques de 256 KiB, luego envía sus referencias de propiedad de página con el mensaje. El proveedor puede usar su contenido en turnos posteriores dentro de su presupuesto de contexto.

El panel de chat comparte su conversación con PageStore a través de un enlace de datos. PageStore llama a los proveedores y devuelve texto o un origen que contiene la imagen generada. Las credenciales permanecen en el servidor.

El servidor verifica cada opción nuevamente. Un modelo que no se ofrece se rechaza antes de cualquier llamada al proveedor. Cuando el servidor establece `GRAMLOT_AI_MODELS`, solo se ofrecen esos modelos. En la galería pública, cada sesión de página puede enviar un número limitado de mensajes y generar un número limitado de imágenes; el aviso encima de la entrada indica cuándo se alcanza el límite. Sin claves de API, la lección muestra «Los ejemplos de IA no están configurados en este servidor».

No se implementa transmisión, cancelación ni archivo persistente. Cerrar la página finaliza la conversación.
