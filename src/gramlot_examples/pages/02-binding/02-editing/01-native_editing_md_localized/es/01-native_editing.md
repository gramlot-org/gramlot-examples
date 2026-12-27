# Editar datos compartidos con campos nativos

**Prueba esto:** Edita un campo y luego déjalo. Compara los datos aceptados a continuación; habilita la edición activa para ver actualizaciones mientras escribes.

Un formulario muestra los datos escritos por cada control. Cambia **activa** activada y desactivada: aprenderás cuándo la escritura actualiza datos y si cada control escribe texto, un número o una lista.

**Utiliza:** Source, Data, punteros y enlace nativo. Sin llamadas de punto final.

<details>
<summary>Más detalles</summary>

**Objetivo:** Observa cuándo un control escribe datos y qué tipo escribe.

**Antes de esta lección:** [e06 · Formularios](../../00-html_svg/02-native_controls/01-forms.md), [b01 · Punteros](../01-paths_and_updates/01-pointers.md).

## Lee la página

Text y textarea escriben cadenas; number/range escriben números o null para un valor vacío; las fechas mantienen su representación de cadena. La selección única escribe un valor, la selección múltiple una lista. El checkbox controla `live` para los otros campos.

```python
form.input(type=kind, value=f"^.{key}", live="^.live", id=key)
```

Los valores del lado derecho leen esas mismas rutas. No hay controlador de extracción de entrada de aplicación.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los enlaces, acciones y cualquier Logic se ejecutan en el navegador; las cadenas de Python que contienen JavaScript no se ejecutan por Python.

## Pruébalo y predice el resultado

1. Con live desactivado, escribe en Text sin dejarlo: la pantalla Data permanece en "Edítame". Deja el campo: se actualiza.
2. Activa live y escribe de nuevo: la pantalla sigue cada evento de entrada.
3. Elige tamaño L y cambia Topics: Data almacena un valor y una lista respectivamente.

## Cámbialo y verifica

Borra Number mientras live está activado, luego ingresa 7.

**Respuesta:** el control vacío escribe null (su pantalla está vacía), luego el numérico 7. No escribe las cadenas `"null"` o `"7"`. Una fecha sigue siendo una cadena de fecha; la edición no la convierte en un datetime de Python.

## El mismo ejemplo en diferentes etapas

En e06 el navegador edita solo valores de control nativos. Aquí `value="^.text"` más el acompañante de datos de ejemplo reemplaza el valor literal y conecta la edición al estado de la aplicación. La pantalla reflejada solo necesita otro puntero; no se introduce ninguna rutina de copia por control.

## Límites y siguiente paso

Usa `change`/dejando el campo para la prueba sin live; no confíes en que Enter tenga un comportamiento idéntico en cada control nativo. La validación del navegador y la presentación del selector varían.

Continúa con [b05 · Checkbox y radio](02-checkbox_radio.md). La [guía de enlace de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) explica el contrato completo.

**Datos de ejemplo:** `01-native_editing_data.tytx` suministra el Bag inicial en Python y JavaScript. Los valores por defecto de la interfaz inicializan el estado de la UI; los bindings manejan las ediciones posteriores.

</details>
