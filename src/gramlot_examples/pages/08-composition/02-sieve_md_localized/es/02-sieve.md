# Criba de Eratóstenes

**Prueba esto:** Presiona Paso para descubrir 2, luego nuevamente para tachar 4. Inicio anima la misma operación; Pausa preserva el progreso y Reinicio restaura la cuadrícula manteniendo la velocidad elegida.

Este ejemplo de aprendizaje encuentra los 25 números primos del 1 al 100. Comienza **pausado**.
El límite es deliberadamente fijo para que la página construya sus 100 celdas con un bucle; la lección se enfoca en estado reactivo y tiempo, no en construcción dinámica de cuadrículas.

## Pruébalo

1. Presiona **Paso**: 2 se convierte en primo. Presiónalo de nuevo: 4 se convierte en compuesto.
2. Presiona **Inicio**. La celda resaltada y el mensaje explican la operación actual.
3. Cambia **Segundos por paso**: un intervalo menor reproduce más rápido.
4. Presiona **Pausa**: colores, la posición actual y contadores permanecen donde están.
5. Usa **Paso** para avanzar una operación, o **Inicio** para reanudar.
6. Presiona **Reinicio**, incluso durante la ejecución: la reproducción se detiene, 1 se excluye, y
   todas las demás celdas vuelven a su estado inicial. La velocidad elegida se preserva.

Inicio y Paso están deshabilitados durante la reproducción y después de completarse. Pausa está habilitada solo mientras se reproduce. Reinicio siempre está disponible. Una leyenda, compuestos tachados, un contorno de celda actual y el mensaje explicativo complementan los colores.

## Temporizador → Bolsa de datos → bindings → estado visible

La declaración de Python contiene el mecanismo de programación completo:

```python
main_content.dataFormula(
    ".interval", "running ? delay : 0",
    running="^.running", delay="^.delay", _init=True)
main_content.dataController(func="step", _timing="^.interval")
```

`_timing` está en **segundos**. Un valor positivo programa llamadas de controlador repetidas; cero las detiene. Inicio establece `.running` en verdadero; Pausa lo establece en falso. La fórmula convierte esos valores y el `.delay` elegido en el intervalo del controlador. Cambiar ese intervalo reinicia el temporizador. Los temporizadores del navegador programan pasos discretos, no fotogramas de tiempo real precisos; una pestaña ocupada o de fondo puede retrasarlos.

Tanto el temporizador como el botón Paso nombran **el mismo `Logic.step(node)` método**.
El algoritmo no necesita saber si una persona o el temporizador lo llamó. El botón Paso manual está deshabilitado mientras se reproduce, manteniendo una única fuente de progreso.

Una operación del algoritmo escribe una clasificación en Datos:

```javascript
node.SET(`.cells.n${multiple}`, 'composite');
```

Cada celda fue creada una vez, con una clase vinculada a ese valor:

```python
grid.span(str(number),
          class_=f"^.cells.n{number}:sieve-cell sieve-{{}}")
```

Cuando `sieve.cells.n4` se convierte en `composite`, el binding produce las clases
`sieve-cell sieve-composite`. CSS proporciona la apariencia. Otro binding en
`aria_current` resalta el número que se está procesando. **No hay consultas al DOM, reemplazo de celdas, repintado manual ni bucle de animación CSS involucrado.** La animación aparente es una secuencia de reacciones visibles a cambios en la Data Bag.

El framework es propietario del temporizador del controlador y lo descarta con su nodo Source. El ejemplo no crea un independiente `setInterval` o mecanismo de limpieza.

## El algoritmo y su estado

`reset()` crea una Bag nueva de clasificaciones de celdas. Este es estado de algoritmo derivado, no datos de muestra del servidor, por lo que se inicializa mediante la operación de reinicio nombrada. El estado es explícito:

| Data | Significado |
| --- | --- |
| `cells.n1` … `cells.n100` | `pending`, `prime`, `composite`, o `excluded` para 1 |
| `prime` | Primo cuyos múltiplos están siendo visitados; 0 antes del primer paso |
| `multiple` | Siguiente múltiplo a tachar |
| `current` | Celda delineada en la cuadrícula; 0 cuando ninguna |
| `count`, `steps` | Primos descubiertos y operaciones de algoritmo completadas |
| `running`, `done` | Estado de reproducción y finalización |
| `delay`, `interval` | Velocidad elegida e intervalo de temporizador efectivo |
| `message` | Explicación de la operación más reciente |

`step()` marca un múltiplo, o encuentra el siguiente número pendiente y lo marca como primo. Los múltiplos comienzan en el cuadrado del primo: los más pequeños ya tienen un factor primo más pequeño. Algunos números compuestos se encuentran nuevamente por primos posteriores; eso es inofensivo, y el delineado/mensaje aún muestran la operación. Los primos cuyos cuadrados superan 100 no requieren más golpes. La finalización detiene el temporizador automáticamente.

## Leer y reutilizar el código

La Página Python separa `controls()`, `grid()` y `explanation()`. La Página JavaScript correspondiente declara Source equivalente. La **misma clase Logic del navegador** sirve ambas versiones: `reset`, `start`, `pause`, y `step` se muestran en el código JS a continuación. No hay implementación oculta de Python del algoritmo ni llamada al servidor por marca.

Todas las rutas de Data son relativas al `sieve` contexto. Los controles y la cuadrícula ilustran la misma composición basada en contexto que Color Maker. Para instancias lado a lado, también elimine o parametrice los identificadores de botón explícitos del ejemplo; la reubicación de Data sola no hace que los identificadores HTML fijos sean únicos.
