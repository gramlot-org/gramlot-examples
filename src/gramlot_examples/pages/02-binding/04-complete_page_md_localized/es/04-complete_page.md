# Una página completa controlada por Data

**Prueba esto:** Edita los controles vinculados de la página y sigue los valores repetidos en la página completa. Compara esta versión en vivo con la página estática anterior.

La página de evento de **Una página completa** ahora sigue Data compartida. Cambia un valor y verás cómo se actualiza en varios lugares. Aprenderás cómo hacer que una página existente sea interactiva mientras retienes su estructura.

**Utiliza:** Source, Data, punteros y vinculación nativa. Sin llamadas a puntos de conexión.

<details>
<summary>Más detalle</summary>

**Objetivo:** Revisita la página de evento con Data compartida dirigiendo varios destinos.

**Antes de esta lección:** [e12 · Página completa](../00-html_svg/04-page_composition/03-complete_page.md), [b05 · Casilla de verificación y radio](02-editing/02-checkbox_radio.md), [b06 · Estilo y visibilidad](03-presentation/01-style_and_visibility.md), [b10 · Formas SVG con vinculación](03-presentation/03-svg_shapes.md).

## Lee la página

El `event` registro de Data controla el título, la visibilidad del orador, la selección del mapa y las preguntas frecuentes. `html_main`, almacenado en `main_content`, es el punto de referencia HTML.

```python
header.h1("^.title", id="title")
header.textbox(lbl="Event title", value="^.title", live=True, id="title-field")
# In the hero:
hero.p("^.title")
```

Una bandera de orador controla la fila del horario y la tarjeta del orador. La sesión conjunta no tiene puntero de visibilidad y permanece visible. Los booleanos de radio controlan los anillos del mapa; ambas divulgaciones de preguntas frecuentes se vinculan `open` a una bandera.

Python construye Source en el servidor; su contraparte de JavaScript lo construye en Node/Bun o en un Worker independiente. Los enlaces, acciones y cualquier Logic se ejecutan en el navegador; Python no ejecuta las cadenas de Python que contienen JavaScript.

## Pruébalo y predice el resultado

1. Edita Título del evento: el encabezado y el texto del héroe cambian juntos.
2. Desactiva Sesiones de Theo: su fila individual y su tarjeta se vuelven invisibles mientras retienen espacio; la sesión conjunta permanece.
3. Elige Sala: su anillo aparece y el de Estudio desaparece. Marca Abrir todas las respuestas: ambas respuestas de preguntas frecuentes se abren.

## Cámbialo y compruébalo

En `04-complete_page_data.tytx`,cambia `event.title` y establece `event.show.theo` en false.

**Respuesta:** ambos destinos de título obtienen el nuevo valor y ambos destinos de Theo comienzan invisibles. Cambias los datos iniciales una vez para cada concepto, no cada nodo Source afectado.

## El mismo ejemplo en todas las etapas

**Anterior e12:** el horario, las tarjetas y las preguntas frecuentes son estáticos, y el mapa no tiene selección.

**Posterior 0.2.0:** `visible="^.show.theo"` puede reutilizarse para ambos destinos de Theo; `open="^.faq_open"` controla ambas respuestas. Un conjunto de punteros declarativos reemplaza rutinas de actualización separadas por destino. El título se reutiliza deliberadamente en el héroe, cuya descripción estática anterior era diferente. La página también omite la sección Highlights anterior: esta es una variación de enseñanza, no una reescritura pixel-perfecta.

## Límites y siguiente paso

El mapa no tiene servicio de enrutamiento. Alternar manualmente una divulgación nativa no se declara como una escritura hacia `.faq_open`; la casilla compartida es la demostración de control de estado. No se realiza guardado en servidor ni reserva.

Continuar con [c01 · Formula](../03-controllers/01-logic/01-formula.md). El [guía de vinculación de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) explica el contrato completo.

**Datos de ejemplo:** `04-complete_page_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la UI; los enlaces manejan ediciones posteriores.

</details>
