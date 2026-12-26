# Página conectada

**Prueba esto:** Cambia la cantidad y las opciones, luego solicita una cotización. El total local se actualiza inmediatamente después de ediciones; la última cotización del servidor permanece visible hasta la siguiente solicitud exitosa.

Un pequeño formulario de pedido combina campos, un total y una vista previa SVG. Comienza con el **0.2.0 local part**, donde los bindings y controladores actualizan la página.

Después **Endpoint** y **Call on click**, regresa a la **0.2.14 quote section**. Envía las mismas entradas solo cuando solicitas una cotización; una solicitud fallida mantiene la cotización anterior.

**Usa:** Local binding and controllers primero; endpoint calls con `dataRpc` después. El diseño del módulo proviene de 0.2.5. Sin persistencia de pedidos.

<details>
<summary>Más detalle</summary>

**Objetivo:** Explica primero la página local, luego revisa las mismas entradas para solicitar un resultado del servidor y maneja su fallo.

**Antes de esta lección:** [b03 · Setters and defaults](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b05 · Checkbox and radio](../../02-binding/02-editing/02-checkbox_radio.md), [b07 · Bound SVG](../../02-binding/03-presentation/02-bound_svg.md), [b08 · Freeze](../../02-binding/01-paths_and_updates/04-freeze.md), [c01 · Formula](../01-logic/01-formula.md), [c03 · Named logic](../01-logic/03-named_logic.md), [c06 · Button controller](../02-actions/01-button_controller.md). Estos prerrequisitos apoyan la etapa local. Regresa a la sección 0.2.14 solo después [c09 · Endpoint](../../04-rpc/01-server_calls/01-endpoint.md) y [c11 · Call on click](../../04-rpc/01-server_calls/03-call_on_click.md).

## Lee la página

Esta es la **local 0.2.0 story**, con el arreglo Logic-module mantenido en 0.2.5. El complemento de muestra inicializa caption, banderas de radio y opción de regalo; los valores predeterminados inicializan la cantidad y la edición en vivo. Las fórmulas derivan total/radius y el `paint` controller nombrado selecciona el color. El botón Press maneja su evento mientras que la barra de comandos maneja la congelación y descongelación; Logic encuentra el `later` y `notes` nodos por su `nodeId` con `gramlot.src.builder.nodeById`.

```python
pane.dataFormula(".total", "quantity * (large ? 3 : 1) + (gift ? 5 : 0)",
                 quantity="^.quantity", large="^.size.large", gift="^.gift", _init=True)
```

El caption proviene `01-end_to_end_data.tytx` antes de render. No llega tarde a través de una red. Las secciones SVG y freeze son profundidad local opcional: ninguna es necesaria para la solicitud del servidor posterior. Deja en paz la sección de cotización etiquetada por separado durante este primer paso; no envía solicitud al inicio o cuando los campos cambian.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los bindings, acciones y cualquier Logic se ejecutan en el navegador; las cadenas de Python que contienen JavaScript no se ejecutan por Python. Lee el tab **logic.js** de la galería (la clase Logic de `01-end_to_end.js`) junto a la fuente de Python.

## Pruébalo y predice el resultado

Primer paso: 0.2.0 core, usando solo las secciones locales.

1. Se espera inicialmente «La historia de una página», cantidad 2, Pequeño, sin regalo, total 2 y radio 28.
2. Elija Grande, luego Envolver como regalo: el total se convierte en 11, radio 64, y la pintura hace que el círculo sea rojo porque el total es mayor que 10.
3. Pulse con Mayús: «Presionado 1 vez» y «con Mayús». Congele, elimine una nota, luego descongele: la lista pasa de dos notas visibles a una al descongelar.

## Cámbielo y compruébelo usted mismo

Recargue y cambie la cantidad a 3, saliendo del campo, mientras Pequeño y sin regalo permanecen seleccionados.

**Respuesta:** total 3 y radio 32. Luego seleccione Grande: total 9 y radio 56. Explique la cadena entrada → Datos → fórmula → puntero SVG; no hay una rutina de actualización de círculo explícita.

## Regrese después de c09/c11: el paso del servidor 0.2.14

Recargue antes de esta prueba. La primera etapa permanece arriba: el mismo formulario es propietario de cantidad, tamaño y regalo, y la fórmula local aún impulsa total/radio/color. La nueva sección declara un botón y una pantalla separada de resultado/error:

```python
quotes.button("Request quote", type="button", id="request-quote").dataRpc(
    "quote", result_path=".quote", quantity="=.quantity",
    large="=.size.large", gift="=.gift",
    _onResult="this.SET('.quote_error', null)",
    _onError="this.SET('.quote_error', error.code + ': ' + error.message)")
```

`quote` es un método de punto final en Página, no en Lógica del navegador. Python usa
`@endpoint`; JS usa `Page.registerEndpoint('quote')`. Rechaza nulo o una cantidad inferior a uno, luego devuelve un número. El host ejecuta este método (en el entorno JS independiente, el Worker es ese host). No guarda un pedido.

Los `=` argumentos se leen cuando el botón solicita una cotización. No activan solicitudes en ediciones y no son copias congeladas de los valores iniciales. `result_path`
escribe `.quote`; la pantalla sigue `^.quote`. Una respuesta exitosa borra el error anterior a través de `_onResult`. Un fallo escribe `.quote_error` a través de
`_onError` y deja la última cotización exitosa sin cambios. **La cotización del servidor es una instantánea, no una promesa activa para los campos actualmente editados.**

### Predecir, solicitar, fallar y recuperarse

1. Después de recargar, el total local es 2 y la cotización del servidor/Error de solicitud están en blanco.
   Ninguna `quote` llamada de punto final ha ejecutado.
2. Solicite cotización: espere 2. Elija Grande y Envolver como regalo: el total local se convierte en 11,
   pero la cotización del servidor se mantiene en 2. Solicite de nuevo: se convierte en 11.
3. Establezca Cantidad en 0, salga del campo y solicite: el total local es 5, el servidor
   muestra `application_error: Choose at least one item`, y su última cotización
   se mantiene en 11. Limpiar Cantidad también envía nulo y este punto final lo rechaza.
4. Establezca Cantidad en 3, salga del campo y solicite: espere cotización 14 y un error vacío.
   El SVG existente y los controles locales continúan funcionando durante todo el proceso.

Si inspecciona el tráfico de red, cuente solo `contentType: data`, `name: quote`: la carga inicial de Source es una llamada diferente. En un entorno Worker, la solicitud utiliza su transporte, no necesariamente HTTP.

### Ejercicio independiente de cambio de source

Añade un cargo de entrega fijo de 4 a **número devuelto por el endpoint solamente**:

```python
return quantity * (3 if large else 1) + (5 if gift else 0) + 4
```

En el equivalente de JS, añade `+ 4` a `quote`expresión de retorno. Mantén la fórmula local, la declaración de solicitud y la visualización vinculada sin cambios. Recarga, elige Large y Gift wrap con cantidad 2, luego solicita.

**Respuesta:** el total local se mantiene en 11; la cotización del servidor se convierte en 15. No se necesita un nuevo escuchador de eventos, serialización de solicitud o controlador de copia de resultado. La cantidad 0 sigue siendo rechazada y preserva 15. Restaura el endpoint original después del ejercicio. Los dos cálculos se retienen deliberadamente para comparar la vista previa del cliente y el resultado del host, no se ofrecen como una implementación de precios de producción compartida.

## El mismo ejemplo en diferentes etapas

| Etapa | Lo que se ejecuta | Lo que el estudiante crea |
| --- | --- | --- |
| 0.2.0 historia local | Vinculaciones del navegador, fórmula, lógica de paint/button nombrada | Un cálculo local; los punteros lo reutilizan para texto y SVG. No existe cotización de servidor en esta etapa. |
| 0.2.5 diseño de módulo mantenido | Lógica nombrada del navegador junto a la página de Python | Un módulo de lógica compartido para ambas páginas de idiomas; esto cambia la organización, no el resultado local anterior. |
| 0.2.14 extensión | Un endpoint de página cuando se ejecuta el nuevo botón | Regla de endpoint, `dataRpc`, puntero de resultado y pequeñas devoluciones de llamada de error/éxito. Gramlot posee el transporte y la asignación de resultado. |

Preservar la etapa anterior hace visible la responsabilidad añadida. La página posterior tiene más código total porque hace más; la simplificación es que llamar al host no requiere plomería de solicitud de aplicación o sincronización manual de la visualización de resultado. El endpoint no reemplaza una fórmula local perfectamente adecuada solo para acortar el ejemplo.

En **0.2.16**, compara [c12 · Remote](../../04-rpc/02-remote_data/01-remote.md)
cuando el host debe construir un fragmento de Source, o [c14 · Data remote](../../04-rpc/02-remote_data/03-data_remote.md)
cuando un valor de Data debe cargar perezosamente cuando se lee. Esta acción de cotización explícita necesita un valor ahora, así que utiliza `dataRpc`; la página no combina los tres mecanismos.

## Límites y siguiente paso

Este es un ejemplo de enseñanza aritmética, no persistencia, reserva de existencias ni un flujo de orden de producción. Una página del servidor es nueva por cada solicitud; los parámetros de solicitud llevan los valores y los datos del navegador contienen la instantánea devuelta. No hay una fuente remota ni un resolutor perezoso en c08. Las fórmulas en línea/devoluciones de llamada requieren el perfil CSP indicado. El cierre/disposición libera proveedores/oyentes; la lección no cualifica cada caso extremo de temporización, transporte o ciclo de vida.

En el **primer paso local**, continúa con [c15 · Ciclo de vida](../03-events/02-lifecycle.md), luego proyección e intercambio de datos antes de c09–c11. Después de regresar para la **extensión 0.2.14**, continúa con la sección de autenticación de fuente 0.2.15 de c11 etiquetada por separado, luego c12–c14 en 0.2.16. La
[guía de vinculación de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080)
proporciona el contrato completo. No instales paquetes antiguos para realizar estas etapas.

**Datos de muestra:** `01-end_to_end_data.tytx` suministra la bolsa inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan ediciones posteriores.

</details>
