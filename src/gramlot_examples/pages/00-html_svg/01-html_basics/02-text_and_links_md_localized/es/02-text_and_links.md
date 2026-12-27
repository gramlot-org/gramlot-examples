# Texto y enlaces

**Prueba esto:** Sigue el enlace local y compara el énfasis, el texto entre comillas y la muestra de código. El literal <tag> sigue siendo texto en lugar de convertirse en un elemento HTML.

Párrafos, énfasis y enlaces en una página. Aprenderás a combinar texto y elementos, manteniendo el texto ordinario seguro para mostrar.

**Utiliza:** Source y HTML/SVG nativos. Sin vinculación de datos.

<details>
<summary>Más detalle</summary>

**Objetivo:** Componer texto mixto y enlaces preservando texto literal.

**Antes de esta lección:** [e01 · Hola Mundo](01-hello_world.md). 

## Lee la página

El párrafo tiene texto y `strong`, `em`, `span` y `a` elementos secundarios. El par `pre().code(...)` presenta código como texto. Un enlace de fragmento utiliza el HTML `id`, no una etiqueta Source.

```python
main_content.h3("A local destination", id="destination")
main_content.a("Jump back to the heading", href="#destination")
```

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los enlaces, acciones y cualquier lógica se ejecutan en el navegador; Python no ejecuta cadenas de Python que contienen JavaScript.

## Pruébalo y predice el resultado

1. Encuentra el literal `<tag>` texto: se muestra, no se convierte en un elemento.
2. Activa «Vuelve al título»: el navegador se mueve a «Un destino local». El enlace de estándares abre una página externa por separado.

## Cámbialo y compruébate a ti mismo

Añade `main_content.h3("More", id="more")` y `main_content.a("Read more", href="#more")`.

**Respuesta:** el nuevo enlace salta al nuevo título. Cambiar solo `href` a `#missing` no crea un destino: los dos nombres deben coincidir.

## Límites y próximo paso

El enlace externo requiere una conexión de red. Los enlaces locales son navegación nativa del navegador, no un enrutador de Gramlot ni una solicitud de Source remoto.

Continúa con [e03 · Listas](03-lists.md). Consulta [la referencia de autoría](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) que explica el contrato completo.

</details>
