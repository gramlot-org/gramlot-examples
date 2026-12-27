# Llamar al servidor cuando cambia un valor

**Prueba esto:** Cambia la cantidad varias veces rápidamente. Una solicitud comienza después de que dejas de escribir; compara el estado y la cotización devuelta.

Un campo solicita un resultado cuando su valor cambia. Aprenderás cómo un retraso agrupa ediciones cercanas y cómo la página distingue una solicitud pendiente del último resultado recibido.

**Usos:** Vinculación de datos y reactiva con retraso `dataRpc` llamadas.

<details>
<summary>Más detalle</summary>

**Objetivo:** Debounce de una llamada de endpoint y distinguir valores pendientes de los recibidos.

**Antes de esta lección:** [c02 · Controller](../../03-controllers/01-logic/02-controller.md), [c09 · Endpoint](01-endpoint.md).

## Lee la página

El `quote` endpoint cobra 10 cada uno por debajo de cantidad 10 y 8 cada uno desde 10 en adelante. `quantity="^.quantity"` activa llamadas; `_delay=500` espera una pausa. `_onCalling` escribe el estado antes de enviar, `_onResult` después de escribir `.total`.

```python
pane.dataRpc("quote", result_path=".total", quantity="^.quantity", _delay=500, _init=True,
             _onCalling="this.SET('.status', 'Asking the server for ' + quantity)",
             _onResult="this.SET('.status', 'Answered ' + result + ' for ' + quantity)")
```

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los métodos Endpoint/fragment se ejecutan allí también; los bindings y cualquier Logic se ejecutan en el navegador. Un Worker no es un servidor privado.

## Pruébalo y predice el resultado

1. Espera por «Answered 10 for 1».
2. Reemplaza Quantity con 12 y luego deja de escribir. Después de la pausa y la respuesta espera total 96 e «Answered 96 for 12».
3. En HTTP inspecciona `quote` llamadas; múltiples ediciones dentro de una única ventana silenciosa de 500 ms se combinan, pero ediciones espaciadas más separadas pueden cada una llamar.

## Cámbialo y compruébalo tú mismo

Prueba cantidades 9 y 10 por separado, esperando cada respuesta.

**Respuesta:** totales 90 y 80. El umbral del endpoint, no un truco de visualización del cliente, cambia el precio unitario. Una red lenta puede hacer que el estado Asking sea más fácil de ver.

## El mismo ejemplo en diferentes etapas

c02 usó `_delay` para un efecto de estado de búsqueda local. c10 reutiliza esa declaración para un cálculo del servidor; no se necesitan temporizador de aplicación adicional, llamada fetch o escritura separada de resultado a Data. El cálculo del endpoint sigue siendo código del servidor.

## Límites y próximo paso

Debounce no es una garantía de una solicitud para todos los patrones de escritura. `_delay` reemplaza la llamada que está programada, nunca la llamada en vuelo: una llamada está en vuelo a la vez, su respuesta siempre se escribe, el primer disparador durante el vuelo espera con sus argumentos y se envía cuando llega la respuesta, y los disparadores posteriores no hacen nada mientras uno espera. Un resultado `false` de `_onCalling` no hace llamada. Los callbacks aquí son inline y necesitan el perfil CSP permitido.

Continúa con [c11 · Call on click](03-call_on_click.md). Véase también [guía de llamadas al servidor](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) explica el contrato completo.

**Datos de ejemplo:** `02-call_on_change_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la UI; los bindings manejan las ediciones posteriores.

</details>
