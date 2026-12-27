# Llamar métodos en un nodo Source

**Prueba esto:** Prueba SET, PUT y FIRE y compara el valor con el contador de notificaciones. GET lee el valor almacenado, incluyendo un PUT silencioso.

Los botones leen y cambian Data de diferentes formas. Aprenderás la diferencia entre escrituras que notifican, escrituras silenciosas, lecturas y eventos disparados.

**Usos:** Métodos de Source, Data y nodo local.

<details>
<summary>Más detalle</summary>

**Objetivo:** Distinguir escrituras que notifican, escrituras silenciosas, lecturas y eventos disparados.

**Antes de esta lección:** [b01 · Punteros](../../02-binding/01-paths_and_updates/01-pointers.md), [c02 · Controlador](02-controller.md), [c04 · Expresiones en línea](04-inline_expressions.md).

## Lee la página

Las acciones llaman métodos de su nodo Source: `SET` escribe y notifica, `GET` lee, `PUT` escribe silenciosamente, `FIRE` notifica incluso para el mismo valor disparado y se reinicia silenciosamente después. `FIRE_AFTER` programa un disparo en milisegundos y pertenece a la vida útil del nodo.

El contador de notificaciones es un observador de `.value`; `.read` es solo una instantánea mostrada hecha por GET value.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los enlaces, acciones y cualquier Logic se ejecutan en el navegador; Python no ejecuta las cadenas de Python que contienen JavaScript.

## Pruébalo y predice el resultado

1. Comienza con valor 0 y conteo de notificaciones 0. Haz clic en PUT: el valor mostrado se mantiene en 0.
2. Haz clic en GET value: su instantánea muestra 10. Haz clic en SET: lee 10, escribe 11 y el valor mostrado se convierte en 11; las notificaciones se convierten en 1.
3. Dispara «ahora» dos veces: los pings avanzan dos veces. FIRE_AFTER reporta «después» después de aproximadamente un segundo.

## Cambialo y verifica tú mismo

Recarga y haz clic en PUT dos veces, luego GET value, luego SET.

**Respuesta:** instantánea 20, luego valor mostrado 21 y una notificación. Las escrituras silenciosas cambian Data aunque las pantallas suscritas no hayan sido notificadas.

## Límites y próximo paso

PUT no es un segundo almacén de estado y no significa que la escritura haya fallado. No lo uses cuando otras vistas deben actualizarse inmediatamente. Un disparo retrasado se cancela cuando se elimina su nodo propietario.

Continúa con [c06 · Controlador de botones](../02-actions/01-button_controller.md). Consulta también [la guía de enlace de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) explica el contrato completo.

**Datos de ejemplo:** `05-node_methods_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la interfaz; los enlaces manejan ediciones posteriores.

</details>
