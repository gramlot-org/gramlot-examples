# Publicar en otra página

El remitente es una ventana secundaria conectada. El destinatario es un iframe hermano con su propio PageStore. Ambos pertenecen al mismo propietario y comparten el socket de la galería.

1. Abrir **Abrir ventana del remitente**.
2. Copiar **Este ID de página** del iframe del destinatario al del remitente
   **Publicar en otra página → ID de página del destinatario** campo.
3. En el remitente, ingrese cliente 1 y haga clic en **Cargar en la página del destinatario**.
   El destinatario muestra Mario Rossi. El remitente muestra **Aceptado**, pero su propio
   registro y estado permanecen sin cambios.
   **Publicado por página** en el destinatario se muestra el ID de página de la ventana del remitente.
4. Enviar clave 99: la publicación se acepta, mientras que el controlador del destinatario
   escribe **Cliente no encontrado** en su Bag y preserva el registro anterior.
5. Reemplace el ID del destinatario con un ID inexistente: el remitente muestra un rechazo.
   Restaure el ID válido y envíe la clave 2 para verificar que la conexión sigue siendo utilizable.

El descriptor existente selecciona el almacén remoto:

```javascript
gramlot.publish(
    {topic: 'load_customer', server: true, pageId: targetPageId},
    {pkey}
);
```

El transporte preserva el pageId del remitente separado del targetPageId. La respuesta de aceptación/error regresa al remitente; los cambios de registro/estado/error llegan al destinatario a través de su binder. El servidor verifica la propiedad antes de enviar la publicación.

El controlador suscrito recibe el remitente validado separado de la carga:

```python
def load_customer(self, node, pkey, *, _subscription_metadata):
    sender_page_id = _subscription_metadata["pageId"]
    customer = self.data.get_node("customer")
    customer.set_attr({"status": "loading", "sender_page_id": sender_page_id})
    # Read the record and write the result to customer.record.
```

El ejemplo muestra customer?sender_page_id a través de su binder ordinario. Los metadatos identifican el hijo que publicó, no su ventana principal ni el destinatario. Una carga útil del cliente no puede reemplazar este contexto proporcionado por el servidor.

La entrada del destinatario es un auxiliar de enseñanza explícito, no una credencial de propietario. El límite de propietario también se aplica en todas las conexiones primarias independientes. Los destinos desconocidos, expirados y sin propietario comparten el mismo rechazo para evitar revelar la existencia de la página de otro propietario.


Después de cargar el registro, el controlador del servidor publica de nuevo al remitente:

```python
self.publish(
    "customer_loaded", {"pkey": pkey, "record": record},
    page_id=_subscription_metadata["pageId"],
)
```

El remitente tiene un controlador de navegador ordinario suscrito a ese tema:

```python
pane.dataController(
    """
    this.SET('.notification.record', record);
    this.SET('.notification.pkey', pkey);
    this.SET('.notification.sender', _subscription_metadata.pageId);
    """,
    subscribe_customer_loaded=True,
)
```

**Evento del servidor** muestra esta rama de notificación separada. El registro de cliente vinculado del remitente permanece intacto. Este evento es independiente de la aceptación inicial y las actualizaciones del binder del destinatario; utiliza el mismo socket primario. La clave 99 no emite customer_loaded evento, por lo que la notificación anterior permanece. La publicación inversa pone en cola la entrega; no espera a los suscriptores del navegador.


**Evento de servidor — ID de PageStore** en la ventana secundaria debe coincidir **Este ID de página**
del iframe del destinatario. El servidor genera metadata.pageId a partir de PageStore que ejecuta publish; el pageId externo del evento permanece como destino del navegador. El controlador lee _subscription_metadata, independientemente de los campos de payload.
