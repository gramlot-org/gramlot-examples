# Reglas de validación

**Prueba esto:** Prueba con un nombre vacío, cantidad 11 y un correo electrónico malformado. Compara borradores con Datos Aceptados, luego haz que el aviso de correo electrónico sea bloqueante y reintentas.

Un groupBox etiquetado contiene cuatro bloques enfocados, cada uno con su propio formlet. Comparten el mismo `profile` Data Bag. Prueba valores requeridos, longitud, normalización, reglas condicionales, avisos y validación asincrónica. El icono de copia del grupo copia el `profile` Bag aceptado como TYTX; su menú también ofrece JSON. Los borradores inválidos no se copian. El panel expandible de Datos-Aceptados muestra qué cambió realmente.

**Utiliza:** validación de entrada compartida, condiciones de Origen, Lógica nombrada y RPC tipado. El endpoint también se ejecuta en el Worker sin servidor. Sin base de datos ni servicio de guardado de formularios.

<details><summary>Más detalles</summary>

```python
group = main_content.groupBox(datapath="profile", copy=True, lbl="Profile")
fields = group.formlet(lbl_position="L")
fields.textbox(value="^.code", validate_case="upper", validate_regex="(?:^[A-Z]{2,6}$)")
fields.textbox(value="^.email", validate_email=True, validate_email_iswarning="^.strict:=!{}")
fields.textbox(value="^.nickname", validate_call="checkNickname")
fields.textbox(value="^.remote_name", validate_remote="check_name")
```

Borra Nombre o Cita para probar valores requeridos. Escribe más de 40 caracteres en Notas. Entrega acepta una opción listada y no puede estar vacía. El groupBox declara `datapath="profile"` una vez; su formlet lo hereda y los campos usan `^.field` relativos. El formlet alinea automáticamente las etiquetas izquierdas sin anchos de etiqueta fijos.

Prueba `abc` en Código: el valor aceptado se convierte en `ABC`. Borra el fallback: se convierte en Invitado. Cantidad rechaza valores fuera de 0–10. Un correo electrónico malformado se acepta con un aviso a menos que el interruptor de bloqueo esté activado. La condición de longitud lee el `validate_enabled` parámetro resuelto como `enabled`.

La devolución de llamada local reserva `admin`. El endpoint reserva `taken` y normaliza los nombres aceptados a mayúsculas. Devuelve un resultado de validación; no escribe Datos. Mientras una solicitud está pendiente, Datos retiene su último valor. Editar nuevamente, cambiar las reglas o eliminar el campo hace que la respuesta anterior sea obsoleta. Los errores de tiempo de espera y transporte rechazan el candidato.

`validate_onAccept` se ejecuta después de la escritura de Datos. `validate_onReject` ve el candidato rechazado mientras Datos aún contiene su valor anterior. Lógica Nombrada recibe `(node, {value, result, validations, userChange, ...parameters})`; las condiciones/cuerpos en línea pequeños deben originarse en Origen activado. La sintaxis completa se documenta en la guía del componente central.

**Datos de muestra:** `04-validation_engine_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de Interfaz inicializan el estado de la interfaz; las vinculaciones manejan ediciones posteriores.

</details>

## Compara las variantes

| Bloque | Qué cambiar | Qué observar |
| --- | --- | --- |
| Requerido y rangos | Borra Nombre o Fecha; introduce cantidad 11; escribe una nota larga | Límites requeridos, de longitud y de valores tipados |
| Normalización | Introduce `abc`; borra el fallback | `ABC` y `Guest` convertirse en los valores aceptados |
| Advertencias y condiciones | Cambia ambos conmutadores, luego reintenta los campos | El mismo candidato puede advertir o fallar según Data |
| Callbacks y remoto | Intentar `admin` y `taken`, luego nombres válidos | Callbacks locales y una verificación de servidor pendiente |

`main` compone estos bloques. Cada método muestra solo esa familia de declaraciones;
`accepted_values` muestra sus resultados compartidos. Estas son validaciones de campo fuera de una sesión de formulario; la lección Form state muestra borradores, errores y guardado propiedad del formulario.
