# Valores predeterminados y definidores

**Prueba esto:** Compara los valores inicializados a continuación. Los valores predeterminados rellenan los valores faltantes; dataSetter escribe explícitamente y luego se elimina de Source. Esta lección demuestra esa distinción deliberadamente.

Los campos comienzan con valores suministrados por definidores y valores predeterminados. Aprendes cuándo se aplican esos valores y por qué un cero existente difiere de un valor faltante.

**Usos:** Source, Data, punteros y enlace nativo. Sin llamadas de punto final.

<details>
<summary>Más detalle</summary>

**Objetivo:** Predice el orden de inicialización y distingue un valor ausente de cero.

**Antes de esta lección:** [b01 · Punteros](01-pointers.md).

## Lee la página

Los definidores se ejecutan antes del primer renderizado, padres antes de descendientes en orden de Source. El definidor posterior `.customer` gana, por lo que la primera pantalla es Grace Hopper. El diccionario de envío anidado proporciona London.

```python
form.numberTextBox(lbl="Quantity (default 1)", value="^.quantity", default=1, id="quantity")
form.textbox(lbl="Note (default_value wins over default)", value="^.note", default_value="No note", default="Never used", id="note")
```

`default_value` gana sobre `default`; los valores predeterminados rellenan rutas nulas/faltantes, no `0`, `False` o `""`. `attr_currency="EUR"` establece metadatos en el nodo Data de precio; `^.price?currency` lo lee.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los enlaces, acciones y cualquier Logic se ejecutan en el navegador; Python no ejecuta cadenas de Python que contienen JavaScript.

## Pruébalo y predice el resultado

1. Antes de editar, predice Customer = Grace Hopper, Quantity = 1, Note = No note, Price = 12.5, Currency = EUR y City = London.
2. Encuentra el definidor posterior debajo del formulario: la posición visual no retrasa la inicialización.

## Cámbialo y compruébate a ti mismo

Elimina solo el definidor posterior `.customer` y añade `pane.dataSetter(".quantity", 0)`.

**Respuesta:** después de recargar Customer es Ada Lovelace y Quantity es 0. El definidor de cliente anterior ahora gana; el valor predeterminado de cantidad no puede sobrescribir un cero real.

## Límites y siguiente paso

Estos son valores predeterminados en tiempo de compilación, no valores predeterminados de registro/nuevo registro o relleno automático cada vez que un usuario borra un control. Las rutas de destino son rutas de Data sin formato, no `^` punteros o `?attr` destinos.

Continúa con [b04 · Edición nativa](../02-editing/01-native_editing.md). La [guía de enlace de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-045) explica el contrato completo.

</details>
