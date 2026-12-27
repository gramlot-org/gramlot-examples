# Tarjetas con iconos

**Prueba esto** — Elimina la tarjeta del medio con ×. Comprueba que las tarjetas primera y última conservan sus títulos e iconos.

Tres tarjetas, cada una con un icono SVG. Aprenderás a combinar texto y dibujos. Los botones × añaden un paso posterior: eliminar una tarjeta de Source también la elimina de la pantalla. Vuelve a los botones después **Eventos**.

**Usos** — Source, HTML, SVG y un manejador de clic del navegador.

<details>
<summary>Más detalle</summary>

**Objetivo:** Elimina una rama de Source y deja que Gramlot elimine el DOM correspondiente.

**Antes de esta lección:** [e09 · Composición SVG](../03-svg/02-svg_composition.md), [c07 · Eventos](../../03-controllers/03-events/01-events.md). 

## Lee la página

Cada botón × es un hijo directo de su tarjeta. En el manejador de clic, `this.parentNode` es el nodo Source de la tarjeta. Llamando `card.parentBag.popNode(card.label)` elimina esa tarjeta y su SVG, independientemente de dónde esté montado el grupo.

Las etiquetas `structure`, `drawing` y `reading` identifican hermanos en el mismo Bag de Source. Un `nodeId` identifica un nodo Source en toda la página. HTML `id` identifica un elemento del DOM.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los enlaces, acciones y cualquier lógica se ejecutan en el navegador; Python no ejecuta las cadenas de Python que contienen JavaScript.

## Pruébalo y predice el resultado

1. Haz clic en × en Drawing. Exactamente esa tarjeta desaparece y las otras dos permanecen.
2. Elimina las otras, luego recarga: las tres vuelven porque el host construye Source inicial de nuevo.

## Cámbialo y verifica por ti mismo

Añade una cuarta tupla a `CARDS` y una rama coincidente en `icon`. Dale a la tupla una nueva etiqueta de Source, luego recarga y elimínala.

**Respuesta:** aparecen cuatro tarjetas y la eliminación sigue apuntando a una etiqueta. Reutilizar la etiqueta de otra tarjeta no le daría una identidad estable e independiente.

## El mismo ejemplo en fases

En la fase de enlace posterior, b08 y c08 envuelven operaciones relacionadas de Source en lógica nombrada y las combinan con Data. Para valores que solo cambian geometría/texto, b07 reemplaza escrituras repetidas de Source con punteros; eliminar estructura sigue usando operaciones de Source.

## Límites y siguiente paso

Los cambios son locales, no persistidos ni sincronizados con un servidor. Las tarjetas son solo de Source; la declaración del botón es una capa de comportamiento en línea posterior. La lógica acompañante instalada está vacía aquí.

Continúa con [e11 · Informe estático](02-static_report.md). Consulta también [la referencia de autoría](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) que explica el contrato completo.

</details>
