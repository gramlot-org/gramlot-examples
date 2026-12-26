# Rutas de vinculación

**Prueba esto:** Compara el mismo valor a través de una ruta absoluta, una ruta relativa y un anclaje. Edita un campo y observa cómo solo cambian las vistas vinculadas a esa ruta.

Los campos y el texto comparten los mismos valores. Edita un campo y observa qué texto lo sigue. Aprendes la diferencia entre `^` (continuar siguiendo) y `=` (leer sin suscribirse), y cómo una ruta de Data localiza un valor.

**Utiliza:** Source, Data, punteros y vinculación nativa. Sin llamadas a endpoint.

<details>
<summary>Más detalle</summary>

**Objetivo:** Resuelve rutas de Data y predice qué textos siguen una edición.

**Antes de esta lección:** [e01 · Hello World](../../00-html_svg/01-html_basics/01-hello_world.md), [e06 · Forms](../../00-html_svg/02-native_controls/01-forms.md).

## Lee la página

`^` lee y se suscribe; `=` lee sin suscribirse. `datapath="settings"` hace `.caption` relativo a `settings`. El `_data.tytx` companion del mismo nombre inicializa la Data de ejemplo antes de la primera visualización.

```python
settings.textbox(lbl="Caption", value="^.caption", id="caption-field")
settings.p("=.caption", id="first-caption")
```

El encabezado utiliza `^settings.caption`. `#settings.caption` utiliza el contexto del nodo Source con `nodeId="settings"`; `#FORM.name` utiliza el contexto de formulario más cercano. `.name?role` lee un atributo de Data **atributo**, no un atributo del DOM.

Python construye Source en el servidor; su contraparte de JavaScript lo construye en Node/Bun o en un Worker independiente. Los enlaces, acciones y cualquier Logic se ejecutan en el navegador; Python no ejecuta cadenas de Python que contengan JavaScript.

## Pruébalo y predice el resultado

1. Inicialmente espera «Pointers», Ada Lovelace y Mathematician.
2. Escribe «My caption» y **abandona el campo**: el encabezado y la referencia simbólica cambian, pero el `=` párrafo aún dice «Pointers».
3. Cambia Role a Writer y abandona el campo: la visualización del rol cambia; el nombre de la persona no.

## Cambia y verifica

Cambia solo el párrafo de `"=.caption"` a `"^.caption"` y recarga; edita la leyenda nuevamente.

**Respuesta:** ahora también sigue. El cambio de un carácter añade una suscripción, no otro manejador de eventos. Un `=` argumento de un controlador es diferente: se lee en cada ejecución del controlador, sin desencadenar esa ejecución.

## El mismo ejemplo en diferentes etapas

Anteriormente e01 renderizaba un encabezado literal. Aquí la declaración es `pane.h1("^settings.caption")` más Data inicializada. En una edición, no se necesita búsqueda en Source authoring/`setValue` es necesaria: el puntero proporciona esa conexión. El estado inicial y el comportamiento en tiempo de ejecución ahora son separados.

## Avanzado: el mismo nombre de diferentes orígenes (0.2.0)

La sección agregada tiene un `_anchor` en contexto de Data `contexts`, luego un hijo con `.child`. Lea los tres párrafos: el local `.name` lee Inner; `#ANCHOR.name` lee Outer. `^.#parent.name` comienza desde el contexto Data local resuelto `contexts.child`, cancela su último segmento y lee Outer. `#parent` es un segmento Data-path, no una búsqueda Source-node. Un `^#parent.name` desnudo inicial no es la declaración usada aquí.

Cambiar `contexts.name` a Outside en `01-pointers_data.tytx` y recargue. **Respuesta:** los párrafos de anclaje y ruta-padre cambian; la lectura local permanece Inner. Ahora cambie `contexts.child.name`: solo el párrafo local cambia. El `nodeId`, HTML `id`, y el contexto Data son identidades distintas.

## Límites y siguiente paso

Las entradas aquí usan `change`, no pulsaciones de tecla en vivo. No prefije rutas Data con el Source `main` ruta. La sección avanzada distingue `#ANCHOR` del segmento Data-path `.#parent`; no trate `#parent` como un identificador Source-node.

Continúe con [b02 · Variable datapath](02-variable_datapath.md). La [guía de enlace de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) explica el contrato completo.

**Datos de ejemplo:** `01-pointers_data.tytx` suministra el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan ediciones posteriores.

</details>
