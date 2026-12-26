# Código QR y Códigos de Barras

Cambia el enlace a un mensaje corto y escanea el código QR. Borra el campo para eliminar la imagen.

Elige **EAN2** en el panel de códigos de barras. Su ejemplo es `05`. Elimina el cero y el widget borra el código de barras anterior e informa del valor no válido. Haz clic en **Restaurar ejemplo** para recuperarlo. Cambiar el formato también carga un ejemplo nuevo.

## Cómo funciona la página

Cada panel tiene su propio `datapath`. Ambos cuadros de texto escriben en `^.value` mientras escribes, por lo que editar un panel no afecta al otro. El texto conserva los ceros iniciales.

Gramlot proporciona `qrCode` a través de la colección estándar `drawing` . La página añade la colección opcional `barcodes` para `barCode`. Los dos widgets se renderizan en el navegador con lean-qr y JsBarcode.

Haz clic derecho en el grupo de códigos de barras para ver los mismos formatos en un menú. La marca de verificación y el campo Formato siguen `^.format`. Ambos leen `=_gramlot.widgets.enum?widget=barCode&property=format` del Data del sistema de la página. El resolver lee la definición del widget, por lo que el selector puede preceder al código de barras.

La Bag de Data asociada contiene el enlace QR inicial y un ejemplo para cada formato de código de barras. El controlador lee el ejemplo seleccionado al iniciar, cuando cambia el formato y cuando haces clic en **Restaurar ejemplo**. Editar el código de barras cambia solo el valor de trabajo.
