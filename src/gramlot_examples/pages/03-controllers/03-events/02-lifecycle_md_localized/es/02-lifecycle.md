# Comportamiento de inicio y disposición de página

**Prueba esto:** Compara la traza de inicio, congela la rama y elimínala. Observa qué actualizaciones esperan descongelación y qué limpieza se ejecuta al eliminar.

Inicia y detén una rama, luego elimínala. Aprendes cuándo se ejecutan sus acciones de ciclo de vida y qué trabajo termina con esa rama.

**Usos:** Source, Data, controladores y ciclo de vida (0.2.0); diseño de módulo desde 0.2.5.

<details>
<summary>Más detalle</summary>

**Objetivo:** Predice cuándo comienza una rama y qué trabajo termina cuando se elimina.

**Antes de esta lección:** [c03 · Lógica nombrada](../01-logic/03-named_logic.md), [c06 · Controlador de botón](../02-actions/01-button_controller.md), [b08 · Congelación](../../02-binding/01-paths_and_updates/04-freeze.md).

## Lee la página

La misma rama contiene tres controladores nombrados. Cada uno etiqueta un gancho diferente:

```python
observed.dataController(func="record", stage="init", _init=True)
observed.dataController(func="record", stage="built", _onBuilt=True)
observed.dataController(func="record", stage="start", _onStart=True)
```

La muestra complementaria proporciona la traza inicial y el conteo de tics antes de estos ganchos. `_init` instala comportamiento inicial, `_onBuilt` sigue la primera compilación exitosa, y `_onStart` sigue la preparación. Un controlador de temporizador separado usa `_timing=1` (segundos). Los retrasos de gancho, si son numéricos, están en milisegundos. La traza y el conteo de tics son Data ordinaria, mostrados fuera de la rama removible.

Inspect encuentra la rama por su `nodeId` con `gramlot.src.builder.nodeById('observed')`, que lanza una excepción una vez que se elimina la rama, y luego usa `gramlot.dom.getDomNode(sourceNode)` y `getBaseSourceNode(domNode)` para búsqueda de identidad de solo lectura. No muta el DOM. `nodeId` localiza Source; el HTML separado `id` localiza el elemento renderizado.

## Pruébalo y predice el resultado

1. Abre la página: Hook trace se convierte en `init → built → start`. Data ticks comienza en 1 porque el temporizador también tiene `_onStart=True`.
2. Presiona Inspect: espera `Source → DOM → same Source`.
3. Congela; espera dos segundos. Tanto Data ticks como el número ya compilado dentro de la rama siguen aumentando. Freeze difiere la proyección de Source estructural, no las actualizaciones del texto vinculado existente.
4. Descongelar: los tres ganchos no se añaden de nuevo. Compara b08, donde las remociones estructurales pendientes aparecen al descongelar.
5. Elimina rama y espera dos segundos: su DOM desaparece, la traza de gancho permanece sin cambios y los tics se detienen. La cancelación del temporizador se observa desde el contador detenido; la página no inventa un gancho de disposición. Inspect ahora reporta `Source branch absent`. Recarga para restaurar la rama original.

## Cámbialo y verifica tu respuesta

Cambia `_timing=1` a 2 en la declaración del temporizador Python (o `_timing: 2` en JS), luego recarga.

**Respuesta:** el inicio inicial aún añade un tic; los tics posteriores son aproximadamente dos segundos aparte. No cambies `_onStart` a 2 esperando segundos: su retraso numérico usa milisegundos.

Avanzado: congelar y luego eliminar la rama antes de descongelar. Los ticks de Data se detienen aunque el DOM congelado siga visible. Inspector reporta que Source está ausente. Los botones ya no encuentran esa rama Source eliminada, así que recarga para reiniciar esta prueba. Usa el contador de Data como evidencia de limpieza, no si los píxeles antiguos siguen visibles.

## El mismo ejemplo en diferentes etapas

b08 introdujo una rama visual congelada. Esta lección la revisita con observaciones explícitas del ciclo de vida. `_timing` gestiona la programación y cancelación repetidas del controlador, como en e13: sin identificador de temporizador de página o `clearInterval` es necesario. La búsqueda de Source/DOM es diagnóstica; no introduce otro sistema de estado.

## Límites y siguiente paso

Freeze aplaza la proyección estructural y el trabajo de inserción/reconstrucción; los nodos existentes siguen Data. Eliminar una rama es diferente de ocultarla. Esta página usa Logic nombrada; no se inventa ningún nuevo gancho de ciclo de vida o implementación de temporizador. La disposición completa de la página también finaliza sus proveedores. El inicio tardío e inserción mientras está congelado son casos de contrato avanzados, no pasos adicionales necesarios para el rastreo básico.

Continuar con [c16 · Proyección de atributos](03-attribute_projection.md). Consulta también [la guía de enlace de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080) proporciona el contrato completo.

**Datos de ejemplo:** `02-lifecycle_data.tytx` proporciona la Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz; los enlaces manejan ediciones posteriores.

</details>
