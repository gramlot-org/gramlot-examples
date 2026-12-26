# Ejecutar un controlador desde un botón

**Prueba esto:** Presiona el primer botón normalmente, luego con Mayús o Alt. Su controlador anidado recibe el recuento de clics y los modificadores; los otros botones disparan rutas de Data.

Un controlador dentro de un botón se ejecuta cuando lo haces clic. Aprendes cómo el botón suministra parámetros de clic, incluidas teclas modificadoras, a la acción.

**Usos:** Vinculación de datos y controladores de botones locales.

<details>
<summary>Más detalles</summary>

**Objetivo:** Utiliza un mecanismo de botón declarado e inspecciona sus parámetros de clic.

**Antes de esta lección:** [c02 · Controlador](../01-logic/02-controller.md), [c05 · Métodos de nodos](../01-logic/05-node_methods.md).

## Lee la página

El primer botón tiene un controlador anidado; los otros usan `fire` o `fire_<name>`. La precedencia de mecanismos no es una opción: combinar mecanismos en un botón es un error. Un mecanismo lo convierte en un botón que no es de envío.

```python
button = nested.button("Press me, also with Shift or Alt", id="press")
button.dataController("this.SET('.clicks', button_counter)")
```

Este extracto reducido se enfoca en el contador; la página proporcionada también escribe teclas modificadoras. `button_counter`; booleanos modificadores y `_evt` son suministrados por Gramlot.

Python construye Source en el servidor; su contraparte JavaScript la construye en Node/Bun o en un Worker independiente. Los enlaces, acciones y cualquier Logic se ejecutan en el navegador; las cadenas de Python que contienen JavaScript no se ejecutan por Python.

## Pruébalo y predice el resultado

1. Haz clic en el primer botón con Mayús: contador 1 y teclas Mayús.
2. Haz clic en Guardar con Alt: el resultado dice «disparado con Alt».
3. Haz clic en Guardar y cierra sin modificadores: el registro recibe «guardar, cerrar» en orden de declaración.

## Cámbialo y compruébalo tú mismo

Añade otro clic al primer botón sin modificadores.

**Respuesta:** el contador es 2 y las teclas se convierten en ninguna. No escribiste una rutina de incremento de contador ni extrajiste modificadores del evento del navegador tú mismo.

## El mismo ejemplo en diferentes etapas

En el posterior **0.2.14** [c11 · Llamar al hacer clic](../../04-rpc/01-server_calls/03-call_on_click.md); el mismo patrón de botón anidado usa `dataRpc` para una llamada al servidor. El marco suministra distribución, manejo de respuestas/errores y colocación de resultados, por lo que un controlador de clic no tiene que coordinar la solicitud en sí. Ambas etapas permanecen explícitas; las acciones locales no implican de repente persistencia en el servidor.

## Límites y siguiente paso

El contador pertenece al botón y sobrevive a una reconstrucción de ese nodo; un botón recién creado no es la misma identidad. No añadas un `action` al botón controlador anidado existente.

Continúa con [c07 · Eventos](../03-events/01-events.md). Véase también [guía de vinculación de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-075) explica el contrato completo.

**Datos de muestra:** `01-button_controller_data.tytx` suministra el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan las ediciones posteriores.

</details>
