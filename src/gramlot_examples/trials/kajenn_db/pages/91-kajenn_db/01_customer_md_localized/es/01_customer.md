# Cargar y guardar un cliente

La clave de solicitud está enlazada a `request.pkey` en PageStore. Su controlador lee
`app.customer` a través de `self.db()` y coloca el registro en `customer.record`. El nodo cliente lleva `pkey` y `status` atributos. Guardar publica
`save_customer`; su controlador valida el borrador, actualiza Asqueel y confirma.

La página se abre con un cliente ya cargado. Cuando PageStore se inicia, su
`_onStart` controlador lee los primeros 20 clientes por clave, los ofrece por nombre en
**Cliente a cargar**, y coloca la clave del primer nombre en `request.pkey`. Elige otro nombre para cargarlo o escribe una clave en **ID de cliente a cargar**.

En la galería pública el anfitrión asigna `app.customer` a `invc.invc_customer` en
**test_invoice_pg_xl**; `name` asigna a `account_name`. Las claves son cadenas de 22 caracteres como `UOoM_JZuPLyFcrTUxRxEIQ`. Estos son registros de demostración inventados compartidos con las cuadrículas de base de datos. Guardar cambios del nombre y correo electrónico de ese cliente.

Una búsqueda fallida conserva el registro anterior e ID cargado. Guardar utiliza ese ID cargado, no una clave de solicitud fallida. Se rechaza un nombre o correo electrónico vacío. Corrígelo y guarda de nuevo: el borrador permanece disponible después de un error.

El ejecutor SQLite independiente opcional inicializa claves **1** y **2**. Ese es un accesorio local, no la base de datos utilizada por la galería pública.

La publicación reconoce la aceptación; `saved` en Bag confirma la confirmación. Recargar lee la base de datos nuevamente. Esta es una base de datos de demostración dedicada, no un marco de autorización de aplicaciones o resolución de conflictos colaborativos.

Carga el mismo cliente en otro marco o ventana conectada. Guarda aquí, luego recarga allá: ambos usan la misma base de datos, mientras que cada PageStore retiene su propio borrador. El último guardado exitoso gana.
