# Publicar una solicitud de cliente

El navegador publica load_customer con un argumento pkey nombrado. Si se omite pageId, se selecciona su propio PageStore. subscribe_load_customer=True activa el controlador de servidor nombrado.

1. Cargar clave 1: aparece Mario Rossi y el estado se vuelve cargado.
2. Cargar clave 2: Anna Bianchi reemplaza el registro y el ID cargado se convierte en 2.
3. Cargar clave 99: el estado se vuelve error, con Cliente no encontrado. Anna y su ID cargado permanecen visibles.
4. Cargar clave 1 nuevamente: el error se borra y el registro cambia.

customer.record contiene el registro. customer?pkey y customer?status son atributos de nodo; customer.error contiene el error comercial. dataBinder asigna esa rama a view.customer. El cliente reacciona a través de enlaces ordinarios.

La publicación ok reconoce la validación y aceptación antes de que se ejecuten los suscriptores; no es el resultado de la búsqueda. Los errores esperados son capturados explícitamente por el controlador y escritos en Data; las excepciones inesperadas se registran en el servidor. No hay ruta de error implícita ni respuesta de finalización.

Los registros fijos mantienen el ejemplo ejecutable sin una base de datos. Reemplazar read_customer con acceso a la base de datos de la aplicación. Los controladores se ejecutan actualmente de forma síncrona; la carga puede ser demasiado breve para ver.


Al tener éxito, PageStore publica customer_loaded al remitente validado page_id. El del navegador subscribe_customer_loaded dataController escribe la rama de notificación mostrada como **Evento del servidor**. En uso entre páginas, esto aparece en el remitente, mientras que el enlazador actualiza al destinatario. La aceptación y este evento son independientes.

El controlador del navegador también lee _subscription_metadata.pageId y muestra
**Evento del servidor — ID de PageStore**. El servidor proporciona la identidad del almacén de origen separada de la carga útil de la aplicación; no es el ID del destinatario del navegador.
