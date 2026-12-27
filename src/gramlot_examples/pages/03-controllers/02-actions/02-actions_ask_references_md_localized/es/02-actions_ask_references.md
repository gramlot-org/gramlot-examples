# Acciones de confirmación y destino

**Prueba esto:** Ejecuta una acción directamente, luego con confirmación. Cancela una pregunta para dejar el resultado sin cambios; los ejemplos de referencia pasan un nodo Source existente.

Introduce un nombre en **Destinatario**, habilitar **Preguntar antes de ejecutar** y elige **Controlador condicional**. Tanto el título como la pregunta utilizan ese nombre. Confirma para mostrar el saludo, o cancela para mantener el resultado anterior.

El mismo saludo se ejecuta inmediatamente, después de una pregunta, o después de recopilar un nombre. Cambia **Preguntar antes de ejecutar** desactivado y activado para ver cuándo aparece la pregunta. Luego pasa un párrafo a un controlador como referencia Source y lee su elemento DOM.

**Utiliza:** Source, Data, botones, acciones en línea, controladores nombrados, ask nativo y referencias locales. Sin puntos finales o referencias entre marcos. Esto revisita la lección anterior de botones con las adiciones 0.2.18.

**Pruébalo:** elige **Solicita un nombre**, introduce Grace y confirma. El resultado se convierte en Hello Grace; Cancelar mantiene el resultado anterior. Desactiva la casilla de verificación: ambos botones condicionales se ejecutan inmediatamente. Actívala: esperan confirmación. **Campos condicionales** aplica la misma opción a un diálogo con un campo.

<details>
<summary>Más detalle</summary>

`action` es una pequeña expresión JavaScript en el botón. `ask` pertenece a esa acción; `_ask` pertenece a su controlador anidado. Los formularios de cadena utilizan `_ask_if`. El formulario de diccionario utiliza `_if` para omitir el diálogo cuando es falso. Estas acciones/condiciones en línea requieren el CSP permisivo de la galería; los métodos de controlador nombrados siguen siendo la opción habitual para el comportamiento reutilizable.

Heredado `askIf` no es la condición de omisión: `askIf="false"` aún pregunta solo. El botón dedicado demuestra esta diferencia. Basado en modificadores `askOn`/`skipOn` no es compatible. Utiliza `_ask_if`o diccionario `_if`cuando una condición falsa debe ejecutarse sin preguntar.

Ambos botones pasan `target=target`y cada controlador recibe el nodo Source en vivo. El primer controlador cambia el párrafo a través de Source. El segundo controlador obtiene el elemento renderizado con `gramlot.dom.getDomNode(target)` y lee su nombre de etiqueta. Ninguno requiere una búsqueda de ID de aplicación. Estas referencias permanecen locales en la página y no se pueden enviar como cargas RPC o entre marcos.

**Ejercicio:** cambia el nombre inicial a Linus y desactiva la casilla de verificación. **Resultado:** los controles condicionales utilizan Linus sin abrir un diálogo; no se ha realizado recopilación de campos.

**Datos de ejemplo:** `02-actions_ask_references_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la UI; los bindings manejan ediciones posteriores.

</details>
