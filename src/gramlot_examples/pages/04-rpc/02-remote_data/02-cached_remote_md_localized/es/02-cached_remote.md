# Almacenar fragmentos remotos en caché

**Prueba esto:** Cambia de Lamp a Spotlight y luego a Chair. Los dos primeros comparten una categoría, por lo que el contador de fragmentos montados permanece sin cambios hasta Chair.

Revisita **Remoto** con almacenamiento en caché. Solicita el mismo contenido nuevamente y observa el contador de fragmentos montados: aprenderás cómo las entradas sin cambios pueden reutilizar el fragmento actual. El contador mide montajes, no llamadas de red.

**Utiliza:** Vinculación de datos y Source remoto almacenado en caché. La regla de solicitud y la condición de disponibilidad `_if` son las del núcleo actual.

<details>
<summary>Más detalle</summary>

**Objetivo:** Reutiliza el último fragmento montado cuando las entradas relevantes permanecen igual.

**Antes de esta lección:** [b02 · Ruta de datos variable](../../02-binding/01-paths_and_updates/02-variable_datapath.md), [c12 · Remoto](01-remote.md).

## Lee la página

La tarjeta de producto utiliza la ruta de datos variable de b02. El fragmento depende de **categoría**, no del nombre del producto: Lamp y Spotlight son ambos iluminación. `_onRemote` se ejecuta después de un montaje exitoso.

```python
rules.remote("rules", category="^.category", _cachedRemote=True, _onRemote=ON_REMOTE)
```

**Fragmentos montados** cuenta montajes exitosos, no solicitudes enviadas. Una solicitud fallida envía tráfico sin incrementarlo, y una solicitud omitida por `_cachedRemote` no envía ninguno. Para verificar una llamada HTTP omitida, inspecciona envolventes de red con `contentType: "source"` y `name: "rules"`; no cuentes bootstrap/main. Los usos independientes utilizan mensajes de Worker en su lugar.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los métodos de punto final/fragmento se ejecutan allí también; los enlaces y cualquier Lógica se ejecutan en el navegador. Un Worker no es un servidor privado.

## Pruébalo y predice el resultado

1. Espera las reglas de iluminación de Lamp: Fragmentos montados = 1.
2. Elige Spotlight: el nombre del producto cambia, las reglas permanecen igual, los montajes permanecen en 1, y no se debe enviar ninguna llamada de reglas adicional.
3. Elige Chair y espera: los montajes se convierten en 2 y aparecen reglas de asiento. Vuelve a Lamp y espera: los montajes se convierten en 3. Este es un caché de último resultado, no un diccionario que retenga todas las categorías.

## Cámbialo y verifica

Elimina solo `_cachedRemote=True` de la declaración, recarga, espera a Lamp y luego elige Spotlight.

**Respuesta:** se solicitan/montan nuevamente las mismas reglas visibles y el contador se convierte en 2. Restaura el atributo después. Compara observaciones de transporte separadamente del contador de montajes.

## El mismo ejemplo en etapas

c12 declaró reemplazo reactivo de Source. Aquí uno `_cachedRemote=True` La declaración elimina la necesidad de que el código de página recuerde qué entradas produjeron el fragmento actualmente mostrado y decida si volver a llamar. El contexto del producto puede cambiar mientras las entradas relevantes del fragmento permanecen igual.

`_cachedRemote` compara el nombre del método y el **instantánea TYTX de los parámetros, tomada cuando se realiza la solicitud**, con la solicitud en vuelo; cuando ninguna está en vuelo, con el fragmento montado por última vez. Un fallo no reemplaza ese registro; un fragmento montado desde código con `gramlot.src.remoteSource` sí lo hace. Mutar un Bag/objeto in situ puede cambiar la siguiente instantánea aunque su identidad de objeto permanezca igual. Reordenar las claves del objeto puede producir una instantánea diferente y una llamada adicional; no se promete normalización insensible al orden.

## Práctica avanzada

Ejecute estos por separado después de la prueba básica. Recargue entre ediciones de fuente para que cada prueba tenga un estado inicial conocido.

1. **Retrasado A → B → A.** Deje que Lamp/iluminación (A) termine de montarse. Respuestas lentas en el entorno HTTP, seleccione Chair/asientos (B), luego Lamp antes de que B termine. Esperado: la solicitud en vuelo nunca se cancela. El cambio de vuelta a Lamp no envía nada durante el vuelo: solo marca el nodo. Cuando B responde, la marca descarta la respuesta: las reglas de asientos no se montan y `_onRemote` no se ejecuta. Luego el nodo lee los datos actuales nuevamente y evalúa `_cachedRemote` nuevamente. Lamp tiene los mismos parámetros que el fragmento montado por última vez, por lo que no se envía solicitud. La página mantiene las reglas de iluminación, y los montajes permanecen en 1. Observe las dos `rules` solicitudes en la red: el contador solo no las muestra.
2. **Parámetros mutables.** Agregue una entrada con `value="^context.revision", default=1`y `context="=context"` a la declaración remota. Después de que Lamp se monta, cambie la revisión a 2 y deje el campo, luego seleccione Spotlight. Esperado: el `=` parámetro solo no es un disparador, pero el cambio de contexto posterior lee el Bag modificado y envía una nueva llamada de reglas. El método de fragmento ya ignora los campos de palabra clave/objeto no utilizados; el texto visible permanece igual y los montajes se convierten en 2. Esta es una comparación de instantánea, no una comparación del mismo objeto.

Para `_if`agregue una casilla de verificación booleana de datos y `enabled="^enabled", _if="enabled"` a la declaración en una copia separada. `_if` es una condición de disponibilidad: después de un montaje, deshabilitarlo no hace solicitud, no cancela nada y deja el contenido como está; habilítelo para reanudar. `_else` se ejecutaría como código inline mientras la condición sea falsa. Prueba la duración de la solicitud mediante observación, no agregando estado de red o caché a la aplicación.

## Límites y próximo paso

`_onRemote` y el código condicional requieren el perfil CSP inline. Un false `_if` no realiza solicitud, no cancela nada y puede ejecutarse `_else`. Esta lección mantiene el nombre del método fijo: `remote("rules", category="^.category", ...)` varía la categoría mientras siempre llama a `rules`. El nombre también puede ser un puntero como `remote("^method", ...)`: el método se lee desde Data y un lector de Source ya no ve qué método se ejecuta. Un nombre vacío o nulo rechaza la solicitud con un error, así que escribe `_if` para no realizar solicitud mientras no se haya elegido ningún método. La semántica de mutación de atributos de Source en vivo permanece fuera de esta lección.

Continúa con [c14 · Data remote](03-data_remote.md). Véase también [guía de contenido remoto](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) explica el contrato completo.

**Datos de ejemplo:** `02-cached_remote_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la UI; los bindings manejan ediciones posteriores.

</details>
