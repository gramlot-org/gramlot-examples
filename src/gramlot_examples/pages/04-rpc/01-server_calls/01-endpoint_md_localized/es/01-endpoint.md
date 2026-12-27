# Definir y llamar un endpoint de servidor

**Prueba esto:** La página envía el precio y la tasa de IVA una sola vez al inicio. El servidor devuelve el importe bruto, que aparece debajo a través de un binding de Data.

Un endpoint recibe parámetros y devuelve un valor que aparece en la página. Aprenderás cómo `dataRpc` pone el resultado en Data sin que tengas que escribir la gestión de solicitudes y respuestas.

**Usa:** binding de Data y `dataRpc`. El host ejecuta el endpoint: Python, Node/Bun o el Worker independiente.

<details>
<summary>Más detalle</summary>

**Objetivo:** Sigue una llamada declarativa de endpoint desde los parámetros hasta Data.

**Antes de esta lección:** [c01 · Fórmula](../../03-controllers/01-logic/01-formula.md), [c08 · Historia de extremo a extremo](../../03-controllers/04-complete_examples/01-end_to_end.md).

## Lee la página

Un endpoint calcula un **valor**, no Source. Python marca `with_vat` con `@endpoint`; JavaScript llama `Page.registerEndpoint('with_vat')`. `dataRpc` suministra la llamada y la ubicación del resultado.

```python
pane.dataRpc("with_vat", result_path=".gross", price="=.price", rate="=.rate", _init=True)
```

`=` lee valores para la llamada inicial sin hacerlos disparadores. `_init` se ejecuta después de que se instalen Data inicial y valores predeterminados. Python recibe argumentos con nombre y declara `**kwargs` para argumentos adicionales creados; JS recibe un objeto. Cada llamada de servidor crea una nueva Page, por lo que sus campos no son almacenamiento de sesión.

Ambos gemelos redondean el total hacia arriba al céntimo con `floor(x + 0.5) / 100`. El `round` de Python redondea hacia el par más cercano y `Math.round` redondea hacia arriba, por lo que para precio 0.5 y tasa 1 Python `round` da 0.5 y `Math.round` da 0.51.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los métodos de endpoint/fragmento se ejecutan ahí también; los bindings y cualquier Logic se ejecutan en el navegador. Un Worker no es un servidor privado.

## Pruébalo y predice el resultado

1. Espera Precio 12.5, tasa de IVA 22 y, después de la respuesta, Total 15.25.
2. En un entorno HTTP, filtra las solicitudes de Network para sobres RPC con `name: "with_vat"`; bootstrap/main es una llamada separada. En modo independiente esto usa mensajes de Worker, no HTTP.

## Cámbialo y compruébalo tú mismo

Cambia `invoice.price` a 20 en `01-endpoint_data.tytx` y recarga.

**Respuesta:** total 24.4, de `floor(20 * 122 + 0.5) / 100`. `result_path` dirige el valor a Data; el `^.gross` existente se muestra entonces sin un manejador de respuesta a DOM separado.

## El mismo ejemplo en diferentes etapas

Revisa el bruto calculado de c01. Allí el navegador posee la fórmula; aquí el endpoint de Page la posee y `dataRpc` declara la gestión de transporte/resultado. Esto añade un límite de servidor, por lo que no es una afirmación de menos líneas totales que una fórmula local. La simplificación es eliminar el código de envolvente de solicitud y enrutamiento de resultado de la aplicación.

## Límites y siguiente paso

Esta lección envía una llamada inicial; no tiene control de precio en vivo ni persistencia. El IVA es un porcentaje, a diferencia de la tasa fraccionaria de c01. No deduzcas integración de inicio de sesión o base de datos desde un punto final.

Continúa con [c10 · Llamada al cambio](02-call_on_change.md). Véase también [guía de llamadas de servidor](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) explica el contrato completo.

**Datos de ejemplo:** `01-endpoint_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la UI; los bindings manejan ediciones posteriores.

</details>
