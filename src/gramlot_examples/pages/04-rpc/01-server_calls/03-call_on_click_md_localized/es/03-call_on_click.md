# Llamar al servidor desde un botón

**Prueba esto:** Reserva el elemento no disponible y luego intenta la acción protegida. Los mensajes de error distinguen un error de aplicación de la falta de autenticación.

Los botones llaman a puntos de conexión y muestran errores. Aprenderás en qué se diferencia el fallo de la aplicación de una solicitud rechazada; ambos conservan el resultado anterior. La sección **0.2.15** posterior compara Source protegido con contenido meramente oculto. Esta galería demuestra rechazo anónimo; la guía de Kajenn cubre acceso autenticado.

**Utiliza:** Disparado por botón `dataRpc` y autorización de punto de conexión (0.2.14); autorización de Source en la sección posterior (0.2.15).

<details>
<summary>Más detalle</summary>

**Objetivo:** Comparar fallo de aplicación y autorización de negación por defecto en el mismo patrón de botón.

**Antes de esta lección:** [c06 · Controlador de botón](../../03-controllers/02-actions/01-button_controller.md), [c09 · Punto de conexión](01-endpoint.md), [c10 · Llamar en cambio](02-call_on_change.md).

## Lee la página

Un anidado `dataRpc` es el mecanismo de clic del botón. Reserve genera intencionadamente; Cancel está protegido por `auth="admin"`. `_onError` escribe código de error/mensaje en Data. Una llamada fallida no sobrescribe `.reserved`.

```python
reserve.dataRpc("reserve", result_path=".reserved", item="=.item", _onError=SHOW_ERROR)
```

`error.remoteName` es el nombre de clase de la excepción que el servidor generó: `OutOfStock` en ambas gemelas. La página muestra `error.code` y `error.message`.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los métodos Endpoint/fragment se ejecutan allí también; los bindings y cualquier Logic se ejecutan en el navegador. Un Worker no es un servidor privado.

## Pruébalo y predice el resultado

1. Reserva Lamp: espera `application_error: Lamp is out of stock`; Reserved permanece vacío.
2. Cancela en la galería anónima ordinaria: espera `not_authenticated`; Reserved permanece vacío y el método protegido no se ejecuta.

## Cambialo y verifica

Añade `stock.reserved` con valor `"unchanged"` a `03-call_on_click_data.tytx` y repite ambos fallos.

**Respuesta:** el valor existente permanece sin cambios; una llamada fallida no es un resultado nulo/falso exitoso. La pantalla de error cambia en su lugar.

## El mismo ejemplo en todas las etapas

c06 anidó un controlador local en un botón. Esta etapa 0.2.14 anida `dataRpc` en su lugar: el envío y la tubería de resultado/error pertenecen al proveedor. No escribes un controlador local únicamente para construir una solicitud HTTP.

Al final de la etapa de punto de conexión 0.2.14, regresa a [c08 · Historia de extremo a extremo](../../03-controllers/04-complete_examples/01-end_to_end.md) para su extensión de cotización/resultado/error etiquetada por separado antes de continuar más abajo.

## Etapa posterior: autorización de Source (0.2.15)

Mantén la prueba de punto de conexión 0.2.14 anterior. La sección añadida demuestra una capacidad posterior en la misma página: `auth="admin"` elimina un párrafo protegido de la Source devuelta cuando el entorno no tiene identidad autorizada. El párrafo oculto permanece en Source y DOM con `hidden=True`.

En el FileServer común, inspeccione la respuesta principal de Source y el DOM. No espere `protected-source` nodo y sin marcador “Source-auth“; espere `hidden-source` que exista a pesar de ser invisible. Ejercicio: en su copia editable elimine solo el `auth` atributo del párrafo protegido. **Respuesta:** ahora se entrega y es visible. Restaure la regla después de la prueba. Ocultar un nodo no protege su contenido.

Autenticación permitida/denegada y una solicitud anónima posterior pertenecen a [tutorial de autenticación Kajenn](https://gramlot-py-server.readthedocs.io/en/latest/505-kajenn.html#gp-505-030), utilizando su integración de identidad de sitio existente. El tutorial verifica solicitudes anónimas, rechazadas, permitidas y anónimas nuevamente; la galería común no implementa un sistema de inicio de sesión.

## Límites y siguiente paso

Un adaptador consciente de identidad puede producir diferentes resultados de autenticación según las etiquetas del usuario. Esta página demuestra rechazo predeterminado, no inicio de sesión ni matriz permitida/denegada autenticada. La sección 0.2.15 etiquetada por separado demuestra omisión de Source; los botones del endpoint permanecen en el paso anterior 0.2.14. Sin `_onError`, los errores llegan a la consola.

Continúe con [c12 · Remote](../02-remote_data/01-remote.md). La [guía de llamadas de servidor](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) explica el contrato completo.

**Datos de ejemplo:** `03-call_on_click_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de UI; los bindings manejan ediciones posteriores.

</details>
