# Obtener datos con dataRemote

**Prueba esto:** Compara el menú en vivo con Leer valor actual. Cambiar la tabla actualiza la vista vinculada; la instantánea explícita permanece sin cambios hasta que leas de nuevo.

Un menú se carga cuando se lee su ruta de datos. Aprenderás cómo `dataRemote` proporciona valores bajo demanda. El botón de lectura copia el valor que devuelve la lectura. Después de que caduca la caché de cinco segundos, la siguiente lectura llama de nuevo; la caducidad sola no realiza ninguna llamada.

**Utiliza:** Vinculación de datos y un resolvedor respaldado por un endpoint. Un ejemplo en memoria, no un servicio de base de datos.

<details>
<summary>Más detalle</summary>

**Objetivo:** Distinguir instalación del resolvedor, primera lectura, respuesta y actualización posterior.

**Antes de esta lección:** [c09 · Endpoint](../01-server_calls/01-endpoint.md), [c10 · Llamar al cambiar](../01-server_calls/02-call_on_change.md), [c13 · Remoto en caché](02-cached_remote.md).

## Lee la página

`dataRemote` instala un resolvedor en `.menu`. La instalación sola no envía ninguna llamada: la llamada ocurre cuando se lee la ruta, y el `^.menu` del párrafo la lee al inicio.

```python
pane.dataRemote(".menu", "load_menu", cacheTime=5, table="^.table")
```

`sync` es verdadero de forma predeterminada, como en el legado. En HTTP, la lectura entonces espera: una solicitud síncrona devuelve la respuesta, y el valor se almacena en la ruta sin anunciarlo a los consumidores, porque el lector ya lo tiene. La página se bloquea hasta que llega la respuesta, y los navegadores deprecan la solicitud síncrona en el hilo principal. En un Worker sin servidor, o con `sync=False`, una lectura nunca espera: devuelve el valor almacenado (nulo antes de la primera llamada), inicia la llamada, y la respuesta se escribe en la ruta y se anuncia a los `^` consumidores. El botón Leer valor actual llama a Lógica nombrada: `node.GET('.menu')` lee la ruta y `node.SET('.read_value', ...)` muestra esa instantánea. Una respuesta posterior actualiza Menú; no cambia retroactivamente una instantánea ya copiada. Lee `readMenu` en la pestaña **logic.js** de la galería (la clase Lógica de `03-data_remote.js`) junto a la fuente de Python.

Python construye Source en el servidor; su contraparte JavaScript la construye en Node/Bun o en un Worker independiente. Los métodos Endpoint/fragment se ejecutan allí también; los bindings y cualquier Lógica se ejecutan en el navegador. Un Worker no es un servidor privado.

## Pruébalo y predice el resultado

1. Al abrir, el párrafo lee y luego muestra «Sopa, Risotto, Pescado». La instantánea de lectura está vacía hasta que presiones el botón.
2. Presiona Leer valor actual dentro de cinco segundos de cargar: la instantánea muestra el menú almacenado; no se necesita ninguna llamada adicional.
3. Elegir Bebidas: como el resolutor anterior ya había llamado, su reemplazo llama inmediatamente, de forma asincrónica, y Menú se convierte en “Agua, Limonada, Café“. La instantánea anterior permanece sin cambios hasta otra lectura explícita.

## Cámbialo y verifica por ti mismo

Para aislar **la instalación de la primera lectura**, elimina temporalmente la `result.p("^.menu", id="menu")` declaración en tu copia editable. Mantén el botón y la `.read_value` visualización.

**Respuesta:** la apertura instala el resolutor pero no llama `load_menu`. En HTTP el primer clic del botón llama de forma sincrónica y muestra el menú cargado inmediatamente. En un Worker, o con `sync=False`, devuelve el valor vacío actual e inicia una llamada, y un segundo clic después de la respuesta muestra el menú. No se añadió ningún fetch o await explícito a la página.

## El mismo ejemplo en diferentes etapas

de la versión 0.2.14 `dataRpc` dispara explícitamente un cálculo de Página y coloca su resultado en Data. En 0.2.16, una lectura de una ruta Data declarada puede ser dueña de esa carga a través de un resolutor: ya no necesitas redactar la coordinación “si está ausente o expirado, llama y almacena“. El método del punto final sigue siendo el mismo tipo de método Page.

Esta es una variación de Data respaldada por servidor, no un reemplazo automático para cada RPC. Elige dataRpc para una acción/devolución de llamada de error comandada, remote para contenido Source, y dataRemote para valores impulsados por lectura. Los ejercicios avanzados modifican esta misma página de menú en lugar de introducir un sistema paralelo de solicitud/estado.

## Práctica avanzada

Comienza cada prueba desde una recarga e inspecciona solo `load_menu` llamadas en Red en HTTP. En un entorno Worker las llamadas equivalentes son mensajes.

- **Vencimiento y luego lectura (5).** Espera la primera respuesta, luego espera más de cinco segundos sin cambiar nada. Espera ninguna llamada impulsada por temporizador. Pulsa Leer valor actual: en HTTP llama de forma sincrónica y muestra el nuevo valor; con `sync=False`, o en un Worker, muestra inmediatamente el valor antiguo e inicia una actualización. Lee de nuevo dentro de la ventana de caché: no se necesita ninguna llamada adicional. Con `sync=False`, lee dos veces mientras una respuesta deliberadamente retrasada está pendiente: solo una llamada está en vuelo.
- **Cero (0).** En la variante sin consumidor automático del ejercicio anterior, cambia `cacheTime=5` a 0. En HTTP cada clic llama de forma sincrónica y muestra el resultado fresco. Con `sync=False`, el primer clic inicia una llamada y devuelve vacío; después de que finaliza, el siguiente clic muestra el resultado anterior **e inicia otra llamada**. Las escrituras sin caché no emiten un evento Data, por lo que un párrafo Menu vinculado permanentemente no anunciaría la respuesta completada; no confundas eso con un transporte fallido.
- **Una vez (`None`, JS `null`, o negativo).** Lecturas repetidas: una llamada por cada resolver instalado. Cambiar Table después de que haya llamado: el argumento reactivo reemplaza el resolver, que llama de inmediato; «una vez» no es para siempre en todas las combinaciones de parámetros.
- **Fallo.** Cambia el valor creado de la opción Drinks a una clave faltante, recarga, carga primero Dishes y luego selecciónala. Espera un error de consola mientras permanece el último menú exitoso. Restaura la opción. No se inventa ninguna devolución de llamada de error personalizada.
- **Condición y duración.** En una copia editable, añade una casilla de verificación habilitada con `value="^.enabled", default=True` y `enabled="^.enabled", _if="enabled"`. Deshabilitarlo elimina el resolver y retiene el último valor; una llamada ya en vuelo no se cancela y sigue escribiendo su propio valor. Volver a habilitar después de que llamó previamente hace que el resolver de reemplazo llame de inmediato. Eliminar la rama Source propietaria de la declaración o descartar la página aborta la llamada en vuelo; una llamada abortada no escribe nada. Estas declaraciones condicionales utilizan código en línea y requieren el perfil CSP permitido.

Estas son pruebas avanzadas separadas, no requisitos previos para la primera lectura de menú. La secuencia de lanzamiento continúa con características futuras acordadas; la extensión de página completa y la calificación de todo el entorno son trabajo planeado separado.

## Límites y siguiente paso

En HTTP, una lectura con caché expirado espera la respuesta nueva; con `sync=False`, o en un Worker, una lectura no es una promesa para ello. `cacheTime` utiliza **segundos**, a diferencia de los retrasos del controlador en milisegundos. `None` (JS null) o un valor negativo significa una vez por instancia de resolver; 0 significa cada lectura explícita (con `sync=False`, una lectura durante una llamada no inicia otra llamada). Los fallos retienen el valor almacenado y nombran la declaración: una lectura síncrona eleva el error al lector, una llamada asíncrona llega a la consola.

`dataRemote` acepta `_onCalling` (un resultado `false` no hace ninguna llamada y una lectura posterior lo intenta de nuevo), pero no copies `_onResult` o `_onError` en él, o utilices `_init`, `_onBuilt`, `_onStart` allí. Aún se necesita un entorno consciente de autenticación para métodos protegidos. Este menú en memoria no es un servicio de base de datos.

Continúa con [secuencia de configuración y liberación](https://gramlot.readthedocs.io/en/latest/docs/public/025-try.html). La [guía de contenido remoto](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) explica el contrato completo.

**Datos de ejemplo:** `03-data_remote_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan ediciones posteriores.

</details>
