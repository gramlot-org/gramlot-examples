# Organizar el comportamiento en una clase Logic

**Prueba esto:** Cambia el precio y compara el resultado con descuento y el contador de cambios. La página declara los campos; dos métodos Logic llamados proporcionan el comportamiento.

Abre **Code → Logic** para ver cómo la página registra los dos métodos en el `logic` proxy. La fórmula de precio y el contador de cambios utilizan el mismo binding de precio.

<details>
<summary>Más detalle</summary>

**Objetivo:** Reutiliza el comportamiento del navegador nombrando un método Logic.

**Antes de esta lección:** [c01 · Formula](01-formula.md), [c02 · Controller](02-controller.md).

## Lee la página

La Python Page declara `func="finalPrice"`; `03-named_logic_aux.js` registra los métodos del navegador en el `logic` proxy para los tres idiomas. Un método formula toma parámetros resueltos y devuelve un valor. Un método controller recibe `(node, kwargs)` y escribe Data con `node.SET`.

```python
pane.dataFormula(".final", func="finalPrice", price="^.price", threshold=100, _init=True)
```

`finalPrice` aplica 10% de descuento en/por encima del umbral. El contador mantiene `this.changes` en el proxy del navegador y publica el conteo y la razón a través de `node.SET`.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los bindings, acciones y cualquier Logic se ejecutan en el navegador; las cadenas Python que contienen JavaScript no son ejecutadas por Python. Lee la pestaña **logic.js** de la galería (la clase Logic de `03-named_logic.js`) junto a la fuente Python.

## Pruébalo y predice el resultado

1. El precio inicial 80 produce final 80; el controller de cambio aún no ha contado una edición.
2. Reemplaza Price con 120: final se convierte en 108. El contador de cambios avanza por cada edición de entrada emitida; `_reason` explica el disparador.

## Cámbialo y verifica tu respuesta

Añade una segunda fórmula usando `func="finalPrice"`; otra ruta de resultado `.other_final`; y `threshold=200`; añade un párrafo vinculado a `.other_final`.

**Respuesta:** a precio 120, la fórmula original da 108 y la segunda da 120. El mismo método se reutiliza; solo las declaraciones y el umbral difieren.

## Ejercicio de recursos

Crea `03-named_logic.css` junto a la página y añade `#final { font-weight: bold; }`. Recarga e inspecciona la solicitud de hoja de estilos. El precio final aparece en negrita porque el servidor carga la hoja de estilos complementaria correspondiente. Elimina el estilo temporal después del ejercicio.

## Límites y siguiente paso

Logic llamado funciona sin compilación inline en tiempo de ejecución. Un método raíz `func` no se convierte en un `connect_on` grupo llamado: los nombres de eventos punteados necesitan un grupo de recursos no disponible en la galería FileServer común. Las importaciones solo del servidor no se pueden colocar en un módulo que el navegador importe para Logic.

Continúa con [c04 · Expresiones inline](04-inline_expressions.md). La [guía de data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-060) explica el contrato completo.

**Datos de ejemplo:** `03-named_logic_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores por defecto de la interfaz inicializan el estado de la UI; los bindings manejan ediciones posteriores.

</details>
