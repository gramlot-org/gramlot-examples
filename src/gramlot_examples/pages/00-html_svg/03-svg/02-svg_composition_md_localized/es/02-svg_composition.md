# Componer una escena SVG

**Prueba esto:** Encuentra las casas, árboles y flores repetidas. Cada método pequeño recibe una posición; los bucles reutilizan esos métodos para crear una escena.

Una escena SVG ensamblada a partir de piezas más pequeñas. Aprendes cómo los grupos y los métodos reutilizables de construcción de páginas mantienen un dibujo más grande fácil de seguir.

**Utiliza:** Source y HTML/SVG nativos. Sin vinculación de datos.

<details>
<summary>Más detalle</summary>

**Objetivo:** Reutilizar métodos de construcción de Source para componer una escena.

**Antes de esta lección:** [e03 · Listas](../01-html_basics/03-lists.md), [e08 · Formas SVG](01-svg_shapes.md). 

## Lee la página

`house`, `tree` y `flower` completa un grupo en el mismo SVG. Una transformación mueve el grupo completo, por lo que sus coordenadas secundarias permanecen locales.

```python
for x in (115, 330):
    self.house(drawing, x)
# Inside house:
group = drawing.g(transform=f"translate({x} 0)")
```

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los enlaces, acciones y cualquier lógica se ejecutan en el navegador; Python no ejecuta cadenas de Python que contienen JavaScript.

## Pruébalo y predice el resultado

1. Cuenta dos casas, tres árboles y tres flores.
2. Compara las dos casas: sus declaraciones secundarias se comparten; solo la traducción del grupo difiere.

## Cámbialo y compruébate a ti mismo

Cambia las posiciones de las casas a `(115, 330, 210)` y recarga.

**Respuesta:** Se construyen tres casas. La agregada puede superponerse con elementos existentes: un bucle reutiliza declaraciones pero no resuelve automáticamente el diseño. Intenta un viewBox más ancho o un reposicionamiento deliberado.

## Límites y siguiente paso

Estos son métodos auxiliares de página ordinarios que construyen Source, no un registro de recetas o una API de componentes. La escena es estática.

Continúa con [e10 · Tarjetas con iconos](../04-page_composition/01-cards_with_icons.md). Consulta también la [referencia de creación](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explica el contrato completo.

</details>
