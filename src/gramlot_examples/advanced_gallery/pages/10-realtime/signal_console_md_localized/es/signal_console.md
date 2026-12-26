# Control remoto de señal

Cambiar **Una frecuencia** aquí y observa la frecuencia y la gráfica en el laboratorio inferior. Selecciona **Multiplicar** y compara el pico reportado con la señal mixta. La consola comienza a 5 Hz, fase cero para B y sustracción, por lo que la primera conexión es visible.

## Cómo funciona

La consola y el laboratorio integrado son dos páginas de Gramlot. Cada una tiene su propio Data. El iframe copia cuatro rutas explícitas de la consola cuando se conecta y siempre que cambian.

- `lab.a.params.frequency` establece la primera frecuencia.
- `lab.b.params.phase` establece la segunda fase.
- `lab.mix.operation` selecciona el cálculo.
- `lab.running` inicia o pausa la animación.

Estas entradas viajan en una dirección. Una edición local dentro del laboratorio permanece local hasta que la consola envía otro cambio a esa ruta. El canal de retorno es un `dataSubscriber` que copia `lab.result.peak` desde el iframe hacia `lab.readback` en esta página. La consola recibe el pico sin recibir ningún array de muestras.
