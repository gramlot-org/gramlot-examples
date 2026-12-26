# Construir una página de evento completa

**Prueba esto:** Utiliza la navegación de la página, inspecciona el horario y abre una pregunta. Esta página estática completa combina las técnicas pequeñas de HTML y SVG de las lecciones anteriores.

Una página de evento completa que combina las piezas de HTML y SVG de esta sección. Aprenderás a organizar una página más grande en pequeños métodos de construcción. Más tarde, **Página completa con binding** hace que la misma página siga Data compartido.

**Utiliza:** Source y HTML/SVG nativos. Sin binding de Data.

<details>
<summary>Más detalle</summary>

**Objetivo:** Ensamblar una página estática completa a partir de secciones Source ya comprendidas.

**Antes de esta lección:** [e04 · Página semántica](../01-html_basics/04-semantic_page.md), [e07 · Revelación nativa](../02-native_controls/02-native_disclosure.md), [e09 · Composición SVG](../03-svg/02-svg_composition.md), [e11 · Informe estático](02-static_report.md). 

## Leer la página

`main` llama a funciones auxiliares para encabezado, héroe, destacados, horario, oradores, mapa y preguntas frecuentes. El horario y las tarjetas de orador leen tuplas locales. Los enlaces de anclaje nativos conectan la navegación a IDs de sección; el mapa es una ilustración SVG.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los bindings, acciones y cualquier Logic se ejecutan en el navegador; las cadenas de Python que contienen JavaScript no son ejecutadas por Python.

## Pruébalo y predice el resultado

1. Sigue el Horario y cuenta tres sesiones; Oradores muestra a Mira y Theo.
2. Abre las preguntas frecuentes sobre el mapa: dice que el mapa no es interactivo. No hay acción de reserva.

## Cámbialo y compruébalo tú mismo

Añade una cuarta tupla de sesión, luego cambia el título de la tabla de «Tres sesiones cortas» a «Cuatro sesiones cortas».

**Respuesta:** aparecen cuatro filas después de recargar; el título requiere su propia edición porque es literal. Añadir un orador a una sesión no añade automáticamente una tarjeta de orador: `SPEAKERS` es un conjunto de datos separado.

## El mismo ejemplo en diferentes etapas

Mantén esta página como la etapa anterior. En **0.2.0**, [b11 · Página completa con binding](../../02-binding/04-complete_page.md) revisita la página de evento: un título de Data impulsa múltiples textos, una bandera de orador controla tanto la fila como la tarjeta, y una bandera de preguntas frecuentes controla cada respuesta. Estos punteros compartidos eliminan código de actualización separado para cada destino; los nuevos controles hacen que la página posterior sea más rica en lugar de universalmente más corta.

## Límites y siguiente paso

«Completa» significa un ejemplo compuesto de las características en esta etapa, no una aplicación de reserva o cobertura de todas las APIs de Gramlot.

Continúa con [e13 · Área de pruebas de Source en vivo](../../07-tools/01-live_source.md). Consulta también [la referencia de autoría](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) que explica el contrato completo.

</details>
