# Calcular un valor con dataFormula

**Prueba esto:** Cambia el precio o la cantidad y observa los resultados calculados. Cambiar solo el IVA no recalcula Gross: su puntero = se lee en el próximo cambio total.

Una fórmula calcula un resultado a partir de los campos. Aprendes qué entradas desencadenan un cálculo y cuáles son de solo lectura cuando se ejecuta: `^` sigue cambios, mientras `=` proporciona el valor actual.

**Usa:** Vinculación de datos y fórmulas.

<details>
<summary>Más detalle</summary>

**Objetivo:** Separar las dependencias de cálculo de los valores de solo lectura en la ejecución.

**Antes de esta lección:** [b01 · Punteros](../../02-binding/01-paths_and_updates/01-pointers.md), [b03 · Definidores y valores predeterminados](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b04 · Edición nativa](../../02-binding/02-editing/01-native_editing.md).

## Lee la página

El primero `dataFormula` calcula precio × cantidad en `.total`; gross depende de total pero solo **lee** IVA. La fórmula para size usa `_if`/`_else`. `_init=True` se evalúa después de que Data inicial y los valores predeterminados se instalan.

```python
pane.dataFormula(".total", "price * quantity", price="^.price", quantity="^.quantity", _init=True)
```

Una fórmula devuelve su resultado; el proveedor lo escribe. La expresión JavaScript se ejecuta en el navegador, incluso dentro de una cadena Python. La ruta del resultado está desnuda, no `^.total`.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los vínculos, acciones y cualquier Logic se ejecutan en el navegador; las cadenas Python que contienen JavaScript no son ejecutadas por Python.

## Pruébalo y predice el resultado

1. Inicialmente precio 12.5 × cantidad 4 da total 50, gross 60 y «pequeño pedido».
2. Cambia IVA de 0.2 a 0.1: gross se mantiene en 60.
3. Cambia cantidad a 8: total pasa a 100 y gross 110; size permanece «pequeño pedido» porque la condición es **mayor que** 100.

## Cámbialo y verifica

Cambia `vat="=.vat"` a `vat="^.vat"`, recarga y cambia solo IVA a 0.1.

**Respuesta:** gross ahora pasa a 55 inmediatamente. IVA se convirtió en un desencadenador. El cuerpo de la fórmula no cambia; una declaración cambia el seguimiento de dependencias.

## El mismo ejemplo en etapas

Anteriormente e05 calculaba totales una vez mientras se construía Source. En 0.2.0, `dataFormula` declara qué recalcular y qué rutas lo desencadenan. Comparado con un controlador que llama explícitamente a `this.SET('.total', price * quantity)`, el cuerpo de la fórmula solo devuelve `price * quantity`; la declaración de destino es propietaria de la escritura. Estos son dos formas dentro de la misma versión, no una versión posterior fabricada.

## Límites y próximo paso

Una fórmula es para un valor derivado; usa un controlador para efectos. IVA aquí es una fracción (0.2), mientras que c09 después usa un porcentaje (22); no copies el número sin cambios.

Continúa con [c02 · Controlador](02-controller.md). Consulta también la [guía de vinculación de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) explica el contrato completo.

**Datos de ejemplo:** `01-formula_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la UI; los bindings manejan ediciones posteriores.

</details>
