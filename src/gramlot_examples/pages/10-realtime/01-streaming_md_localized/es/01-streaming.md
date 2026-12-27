# Ondas sinusoidales en streaming

> **Lo que aprenderás** — Pausa o cambia la velocidad de una señal rodante de 600 muestras.

Este es el ejemplo original de onda sinusoidal rodante de 600 muestras. Elige 2, 10, 30 o 60 actualizaciones por segundo. Pausa para inspeccionar o ampliar; reanuda para seguir datos nuevos. Restablecer reconstruye la selección de muestras inicial.

El cliente ordinario `dataController` timer llama al companion `Logic.tick`. Elimina la fila más antigua y añade una nueva muestra en el mismo Bag. Dos curvas desfasadas comparten las mismas posiciones X. Cambiar la velocidad solicitada conserva las últimas 600 muestras. El contador de velocidad observada mide actualizaciones del temporizador, no fotogramas renderizados.

El módulo de página `01-streaming.js` también contiene la generación de señales `Logic`; la renderización del gráfico es el componente compartido existente. Compara motores compatibles en configuración de gráficos. No se introduce ningún servidor de muestreo, WebSocket ni búfer de streaming especial.
