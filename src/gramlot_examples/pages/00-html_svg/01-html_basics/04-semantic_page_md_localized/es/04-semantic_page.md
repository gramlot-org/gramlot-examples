# Página semántica

**Prueba esto:** Usa Story y Notes para moverte entre secciones. Compara header, navigation, main, article y footer con la estructura en la fuente.

Una página con un encabezado, navegación, contenido principal y pie de página. Aprendes cómo HTML le da a cada parte un rol y cómo los enlaces conducen a secciones dentro de la página.

**Usos:** Source y HTML/SVG nativos. Sin vinculación de datos.

<details>
<summary>Más detalle</summary>

**Objetivo:** Construye regiones semánticas y conecta la navegación a sus IDs.

**Antes de esta lección:** [e02 · Texto y enlaces](02-text_and_links.md), [e03 · Listas](03-lists.md). 

## Lee la página

Source declara `header`, `nav`; un landmark principal, un `article`; un `aside` y `footer`. `aria_label` nombra la navegación. Los enlaces Story y Notes apuntan a `id="story"` y `id="notes"`.

```python
nav.a("Story", href="#story")
article = main_content.article(id="story", class_="stack")
```

Aquí `main_content` es una variable de elemento, distinta del método Page `main(root)`.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Las vinculaciones, acciones y cualquier Lógica se ejecutan en el navegador; las cadenas Python que contienen JavaScript no se ejecutan por Python.

## Pruébalo y predice el resultado

1. Activa Notes, luego Story. Cada enlace apunta a su sección dentro de la vista previa.
2. Inspecciona Source: las tarjetas visuales y los landmarks semánticos son declaraciones, no una plantilla HTML separada.

## Cambialo y verifica

Añade `main_content.article(id="references").h2("References")` y un enlace de navegación con `href="#references"`.

**Respuesta:** aparece un tercer destino; el navegador maneja el salto. Agregar solo un enlace no crearía un artículo.

## Límites y siguiente paso

El marcado de landmark no prueba por sí solo la accesibilidad de una aplicación completa. Esta lección no tiene enrutador de cliente ni base de datos.

Continúa con [e05 · Tablas](05-tables.md). Consulta también la [referencia de autoría](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) que explica el contrato completo.

</details>
