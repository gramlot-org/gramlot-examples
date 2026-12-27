# Valores requeridos y longitud

**Prueba esto:** Ingresa un nombre de un carácter y abandona el campo. El borrador inválido permanece visible mientras el valor aceptado a continuación no cambia; corrígelo a dos o más caracteres.

Prueba un nombre faltante, corto o largo. Aprenderás la diferencia entre el borrador visible en un campo y el último valor aceptado en Data.

**Usos:** la colección de entrada 0.3, validación compartida, labelbox y bindings de Data. Sin servicio de formulario/guardado, callbacks o validadores remotos.

<details>
<summary>Más detalle</summary>

```python
fields.textbox(value="^name", lbl="Name", validate_notnull=True,
               validate_len="2:8", validate_len_error="Use 2 to 8 characters.")
```

Tipo `A`, luego abandona el campo: aparece el mensaje, mientras el nombre aceptado permanece `Ada`. Prueba más de ocho caracteres: nada se trunca. Escribe `Grace` y abandona el campo: ambas vistas de Data se actualizan y el mensaje desaparece. Limpia el campo: aparece el mensaje requerido y Data permanece `Grace`.

Activa **Validar mientras escribes** para usar `live=True`. Las mismas reglas ahora se ejecutan en cada edición, después de que la composición IME haya terminado. De lo contrario, los campos de texto se validan en su evento de cambio/desenfoque normal; los editores de número/fecha/hora escritos también confirman en Intro.

`validate_notnull` rechaza null y la cadena vacía. Cero y false son valores. `validate_len="2:8"` acepta 2–8 caracteres, `"2:"` establece solo un mínimo, `":20"` solo un máximo, y `"4"` requiere una longitud exacta. La longitud cuenta unidades de cadena JavaScript, como en la prueba de concepto existente; no es un contador de grafemas. El texto vacío opcional pasa la regla de longitud, como demuestra la nota. No se añade recorte ni normalización.

Los mensajes de error se pueden personalizar con `validate_notnull_error` y `validate_len_error`; están marcados como cadenas localizables para el futuro servicio de localización. Las reglas y mensajes pueden seguir punteros de Data. La siguiente edición usa las reglas actuales. Cambiar una etiqueta no descarta un borrador inválido; un valor de Data externo diferente lo reemplaza. La validación no filtra escrituras realizadas directamente por la lógica de la aplicación.

El mensaje compartido también impulsa ARIA y validez personalizada nativa. Gramlot sigue siendo el propietario de la regla; `maxlength` no se impone porque eso evitaría que el borrador inválido fuera ingresado e inspeccionado. La cantidad requerida demuestra que limpiar un editor escrito se rechaza mientras se acepta cero.

**Datos de ejemplo:** `01-validation_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la UI; los bindings manejan ediciones posteriores.

</details>

Un campo inválido mantiene un fondo rojo pálido. Su mensaje flota sin desplazar los otros campos, luego se desvanece después de aproximadamente dos segundos (sin animación con movimiento reducido). Enfoca o pasa el cursor sobre el campo para leerlo de nuevo; Escape lo descarta. El error y el último valor de Data aceptado permanecen hasta ser corregidos.
