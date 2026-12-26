# Cargar un fragmento remoto de Source

**Prueba esto:** Elige Lámpara, Escritorio o Silla. El servidor construye el fragmento de detalle seleccionado; la página reemplaza solo esa sección.

Una elección carga un fragmento de página construido por el host. Aprendes cuándo solicitar estructura con `remote` en lugar de un valor con `dataRpc`. El método del fragmento permanece fijo; sus parámetros pueden cambiar.

**Utiliza:** Data binding y Source remoto declarativo.

<details>
<summary>Más detalle</summary>

**Objetivo:** Elige reemplazo de Source cuando el servidor posee la estructura del contenido.

**Antes de esta lección:** [c09 · Endpoint](../01-server_calls/01-endpoint.md), [c11 · Llamar al hacer clic](../01-server_calls/03-call_on_click.md).

## Lee la página

El `filteringSelect` escribe `.record_id`. `remote` pertenece al elemento details, y su parámetro prefijado sigue ese valor. Python `@source` / JS `Page.registerSource('details')` declara un método de fragmento que rellena una raíz.

```python
details = pane.section("Waiting for the server", class_="card stack", id="details")
details.remote("details", record_id="^.record_id")
```

El fragmento contiene un encabezado y párrafo de stock. Reemplaza el **contenido**, del elemento, no la sección contenedora. El contenido anterior permanece mientras un reemplazo está pendiente.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los métodos Endpoint/fragment se ejecutan allí también; los bindings y cualquier Logic se ejecutan en el navegador. Un Worker no es un servidor privado.

## Pruébalo y predice el resultado

1. Después de la primera respuesta espera Lámpara y «3 en stock».
2. Elige Silla: espera Silla y «12 en stock». Elige Escritorio: espera «0 en stock».
3. En HTTP inspecciona `contentType: "source"`, `name: "details"`; no hay código de búsqueda de aplicación o inserción en DOM presente.

## Cámbialo y compruébate a ti mismo

Cambia el stock de Silla en `RECORDS` de 12 a 7 y recarga, luego selecciona Silla.

**Respuesta:** el fragmento devuelto dice «7 en stock». Alterar la constante fuente requiere recarga del host; no es una base de datos compartida editable.

## El mismo ejemplo en diferentes etapas

En 0.2.14, `dataRpc` llevaba un valor a una pantalla predeclarada. En 0.2.16, `remote` puede pedir a la Page que construya el contenido de esa pantalla. Elimina la coordinación explícita de solicitud/montaje de fragmento del código de página. No es automáticamente más corto para cada problema: mantén `dataRpc` para un valor cuando el cliente ya posee la estructura.

## Práctica avanzada

Después de la prueba básica, selecciona un registro inválido editando el valor de una opción en tu **archivo source** y recargando. Primero monta un registro válido, luego elige uno inválido. Espera que el contenido anterior permanezca y un fallo en consola. Restaura la opción después. No inventes una devolución de llamada de error en remoto. El nombre del método se fija aquí; si viniera de Data, un nombre vacío o nulo rechazaría la solicitud con un error, y `_if` (por ejemplo `_if="record_id"`) es cómo una página no hace solicitud mientras nada está elegido.

Para fragmentos anidados, el método propietario puede declarar otro `.remote(...)` en la Source devuelta. Cada fragmento tiene su propio tiempo de vida; esta página no pretende ser un ejercicio completo de fragmentos anidados.

## Límites y siguiente paso

Un fragmento es de tipo Source, no un punto final que devuelve texto HTML. Una solicitud está en vuelo para el elemento y su respuesta siempre se monta: el primer cambio durante el vuelo espera con sus parámetros y se envía cuando llega la respuesta, y cambios posteriores no hacen nada mientras se espera. Una respuesta lenta puede dejar el contenido una opción atrás de la selección hasta la siguiente respuesta. Eliminar el elemento propietario cancela su solicitud. Un fallo retiene contenido ya montado y se reporta a la consola; remoto no tiene `_onError` función de retorno de estilo dataRpc.

Continúa con [c13 · Remoto en caché](02-cached_remote.md). Véase también [guía de contenido remoto](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) explica el contrato completo.

**Datos de ejemplo:** `01-remote_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan ediciones posteriores.

</details>
