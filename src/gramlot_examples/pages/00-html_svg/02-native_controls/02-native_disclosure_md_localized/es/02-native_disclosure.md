# Divulgación y progreso

**Prueba esto:** Abre y cierra cada pregunta. La barra de progreso y el medidor muestran valores de ejemplo fijos; abrir una pregunta no inicia una tarea.

Detalles expandibles, una barra de progreso y un medidor. Aprenderás a declarar controles cuyo comportamiento básico ya proporciona el navegador.

**Usos:** Source y HTML/SVG nativo. Sin enlace de datos.

<details>
<summary>Más detalle</summary>

**Objetivo:** Reconocer el comportamiento proporcionado por HTML nativo en lugar de código de aplicación.

**Antes de esta lección:** [e03 · Listas](../01-html_basics/03-lists.md), [e04 · Página semántica](../01-html_basics/04-semantic_page.md). 

## Lee la página

Cada `details` contiene una `summary` y párrafo de respuesta. El navegador alterna la divulgación. `progress(value=70, max=100)` y `meter(value=8, max=10)` son medidas fijas, con etiquetas explícitas.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los enlaces, acciones y cualquier lógica se ejecutan en el navegador; Python no ejecuta las cadenas de Python que contienen JavaScript.

## Pruébalo y predice el resultado

1. Abre y cierra "¿Qué es Source?". La respuesta cambia de visibilidad sin un controlador creado por el autor.
2. Espera: Preparación sigue siendo 70% y Calidad sigue siendo 8 de 10.

## Cámbialo y verifica tu respuesta

Añade otra pregunta/respuesta a la tupla y cambia el valor de progreso a 80 **y** su etiqueta a "Preparación: 80%".

**Respuesta:** otra divulgación y una barra del 80% aparecen después de recargar. Actualizar solo la barra dejaría una etiqueta engañosa; esta etapa no tiene enlace para mantenerlas sincronizadas.

## El mismo ejemplo en todas las etapas

Más tarde, b11 revisita el FAQ con `open="^.faq_open"`: una casilla de verificación vinculada controla ambas divulgaciones. El marco proyecta ese valor único en cada declaración; no se necesita una lista de operaciones de apertura/cierre manual.

## Límites y siguiente paso

No se está midiendo ninguna tarea en vivo ni progreso de fondo. La divulgación nativa no es enlace de datos.

Continúa con [e08 · Formas SVG](../03-svg/01-svg_shapes.md). La [referencia de creación](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explica el contrato completo.

</details>
