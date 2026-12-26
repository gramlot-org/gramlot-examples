# Cambiar registros

**Prueba esto:** Elige a Ada, edita su nombre, luego selecciona a Alan y vuelve. Una tarjeta sigue la ruta de datos seleccionada; cada registro mantiene sus propios valores.

Una tarjeta puede mostrar diferentes registros. Cambia su contexto Data y observa cómo todos sus campos cambian juntos: aprendes cómo una variable `datapath` evita reconstruir la tarjeta.

**Usa:** Source, Data, punteros y enlace nativo. Sin llamadas a endpoint.

<details>
<summary>Más detalle</summary>

**Objetivo:** Redirecciona una tarjeta completa cambiando su contexto Data.

**Antes de esta lección:** [b01 · Punteros](01-pointers.md), [b04 · Edición nativa](../02-editing/01-native_editing.md).

## Lee la página

El `filteringSelect` almacena una **cadena de ruta**, tal como `people.alan`, en `current`. El `datapath="^current"` de la tarjeta sigue esa elección; todos `.name`, `.field` y `.born` las referencias se resuelven dentro del registro seleccionado.

```python
card = pane.article(datapath="^current", class_="card stack")
card.h2("^.name", id="name")
card.textbox(lbl="Edit the name of this record", value="^.name", id="name-field")
```

Los registros se cargan como un Bag anidado desde `02-variable_datapath_data.tytx`. El `filteringSelect` usa `default="people.ada"` para su contexto inicial.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los enlaces, acciones y cualquier Logic se ejecutan en el navegador; Python no ejecuta cadenas de Python que contengan JavaScript.

## Pruébalo y predice el resultado

1. Comienza con Ada Lovelace, Matemáticas, 1815.
2. Elige a Alan, edita su nombre a "A. M. Turing" y abandona el campo.
3. Elige a Grace, luego a Alan nuevamente: su nombre editado permanece; el registro de Grace no cambia.

## Cámbialo y compruébate a ti mismo

Añade una persona bajo `people` en el archivo Data con `name`, `field` y `born`. Añade la ruta coincidente y el título a `values`, recarga y elige.

**Respuesta:** el selector escribe la nueva ruta en `current` y la misma tarjeta muestra el nuevo registro. No se necesitan manejadores separados para las tres pantallas o campo de edición.

## El mismo ejemplo en diferentes etapas

En comparación con el contexto fijo de b01, una variable `datapath` redirecciona las mismas declaraciones juntas. En la lección posterior c13 de 0.2.16, esta misma técnica selecciona un producto mientras las reglas remotas dependen solo de su categoría.

## Límites y próximo paso

El valor seleccionado debe ser una ruta Data, no un objeto de registro. Recargar reconstruye los registros iniciales; las ediciones locales no persisten. Los contextos vacíos/nulos son un caso de referencia avanzada, no un editor de nuevos registros.

Continúa con [b03 · Definidores y valores predeterminados](03-setters_and_defaults.md). El [guía de enlace de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) explica el contrato completo.

**Datos de ejemplo:** `02-variable_datapath_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la UI; los bindings manejan las ediciones posteriores.

</details>
