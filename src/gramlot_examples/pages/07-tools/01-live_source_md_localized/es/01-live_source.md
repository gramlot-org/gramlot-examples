# Área de pruebas de Source en vivo

**Prueba esto** — Añade un elemento de lista, cambia el encabezado y elimina la animación. Observa cómo cambian juntos el árbol de Source y la página renderizada.

Un área de pruebas para añadir, eliminar y cambiar partes de una página en ejecución, incluida una pequeña animación SVG. Aprenderás cómo los cambios en Source afectan la pantalla y cómo un controlador con `_timing` impulsa una animación que se detiene con su sección. Prueba esto después de **Eventos** y **Ciclo de vida**.

**Utiliza** — Source en vivo, acciones de menú y un controlador cronometrado con Lógica de navegador compartida. Sin vinculación de datos.

<details>
<summary>Más detalle</summary>

**Objetivo:** Separar los cambios de Source en vivo de la reactividad de Data y permitir que un controlador sea propietario de un cronómetro.

**Antes de esta lección:** [e10 · Tarjetas con iconos](../00-html_svg/04-page_composition/01-cards_with_icons.md), [c07 · Eventos](../03-controllers/03-events/01-events.md). 

## Lee la página

En Python y JavaScript, cada acción de menú recibe directamente su nodo Source de destino. Por ejemplo, `items` identifica la lista dentro de esta instancia de la lección. `this.builder.wrapSource(items).li(...)` añade un elemento secundario. El Bag de la lista, `items.value`admite `popNode` y `clear`. Las otras acciones actualizan el encabezado con `setValue`, cambian el círculo con `setAttr` y eliminan la sección de movimiento de su Bag padre.

El `animate` controlador y la escena SVG comparten una sección padre. El controlador encuentra `scene.ball` en el Bag de Source de esa sección y actualiza su `cx` cada 50 ms. Eliminar la sección elimina el controlador y su cronómetro. Python y JavaScript comparten la misma Lógica de navegador.

Python construye Source en el servidor; su contraparte JavaScript la construye en Node/Bun o en un Worker independiente. Los vinculamientos, acciones y cualquier Lógica se ejecutan en el navegador; las cadenas Python que contienen JavaScript no son ejecutadas por Python.

## Pruébalo y predice el resultado

1. Comienza con dos elementos de lista. Añade uno: espera tres. Elimina el último: espera dos. Borra la lista: espera ninguno.
2. Cambia el encabezado: se convierte en «¡Source está vivo!». Cambia el color de la bola mientras se mueve.
3. Elimina la animación: toda la sección de movimiento desaparece y su controlador se detiene con ella. Recargar restaura la lista y animación original.

## Cámbialo y verifica tu trabajo

Cambia `_timing` del `animate` controlador de 0,05 a 0,1 segundos.

**Respuesta:** las actualizaciones ocurren aproximadamente la mitad de las veces; la posición depende del tiempo transcurrido, por lo que el movimiento se vuelve menos suave, no a la mitad de velocidad. Eliminar la sección detiene el cronómetro, sin código de limpieza.

## El mismo ejemplo a través de etapas

En **0.2.0**, [b07 · SVG vinculado](../02-binding/03-presentation/02-bound_svg.md) hace que la geometría siga a Data (`r="^.radius"`), mientras que c02 proporciona temporización declarativa para un controlador. Esta lección ya usa `_timing` para la tarea repetida: el proveedor posee el temporizador y su limpieza, por lo que la página no tiene código de temporizador, configuración o limpieza. La animación aún escribe atributos Source; no es un binding.

## Límites y siguiente paso

Este puente avanzado usa un `_timing` controlador y acciones en línea, por lo que no es una instantánea ejecutable pura 0.1.x, y las acciones en línea necesitan el perfil CSP permisivo. No hay persistencia de Data ni sincronización del servidor.

Continuar con [b01 · Pointers](../02-binding/01-paths_and_updates/01-pointers.md). Véase también [guía de data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) explica el contrato completo.

</details>
