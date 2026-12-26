# Booleanos y opciones únicas

**Prueba esto:** Activa la casilla de verificación y luego elige una opción de radio. La lectura muestra el booleano y el código seleccionado almacenado en Data.

Las casillas de verificación y los botones de radio controlan valores booleanos. Aprendes cómo representar opciones sí/no y cómo los botones de radio mantienen una única opción seleccionada.

**Usos:** Source, Data, punteros y enlace nativo. Sin llamadas de endpoint.

<details>
<summary>Más detalle</summary>

**Objetivo:** Modelar casillas de verificación y un grupo de radio como Data booleano.

**Antes de esta lección:** [b04 · Edición nativa](01-native_editing.md).

## Lee la página

El enlace de una casilla de verificación `value` es booleano. Cada radio tiene una ruta booleana separada; `group="plan"` los hace mutuamente excluyentes. El tiempo de ejecución proporciona el nombre del grupo DOM.

```python
row.input(type="radio", group="plan", value=f"^.plan.{key}", id=key)
```

Solo `.plan.plus` comienza como verdadero. Basic y Team comienzan nulos; seleccionar uno lo escribe como verdadero y escribe la ruta previamente seleccionada como falsa.

Python construye Source en el servidor; su contraparte JavaScript la construye en Node/Bun o en un Worker independiente. Los enlaces, acciones y cualquier Logic se ejecutan en el navegador; Python no ejecuta cadenas de Python que contengan JavaScript.

## Pruébalo y predice el resultado

1. Newsletter está marcado, Factura en papel está desactivado y Plus está seleccionado.
2. Elige Team: Plus se vuelve falso, Team verdadero, Basic permanece vacío.
3. Elige Basic: Basic se vuelve verdadero, Team falso, Plus permanece falso.

## Cámbialo y verifica

Agregar `("pro", "Pro")` a `PLANS` e incluir `plan.pro` en la lista de claves mostrada.

**Respuesta:** el nuevo radio se une al mismo grupo. Al seleccionarse se vuelve verdadero y la selección anterior se vuelve falsa. No es necesario un bucle manual que borre todas las rutas de radio.

## Límites y próximo paso

El valor enlazado de un radio no es un enum de cadena. Las rutas no seleccionadas no necesariamente deben haber sido escritas como falsas. Usa el `group` contrato existente en lugar de asignar un nombre nativo compartido manualmente.

Continúa con [b06 · Estilo y visibilidad](../03-presentation/01-style_and_visibility.md). La [guía de enlace de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) explica el contrato completo.

**Datos de ejemplo:** `02-checkbox_radio_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan las ediciones posteriores.

</details>
