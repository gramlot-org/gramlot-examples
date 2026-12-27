# Análisis de micrófono

> **Lo que aprenderás**
>
> Conecta una fuente de datos del navegador en vivo a gráficos compartidos: el analizador de audio escribe
> forma de onda y espectro como matrices numéricas en Data, y los gráficos observan esos valores.

## Pruébalo

Presiona **Play** y concede acceso al micrófono. Habla o haz un sonido: la forma de onda muestra la amplitud en el tiempo, mientras que el espectro muestra la energía por frecuencia. Presiona **Stop** para liberar el micrófono. Se requiere HTTPS o localhost.

## Sigue el código

`main()` declara los controles y paneles de gráficos. `audioAnalyser` posee la captura de micrófono y publica sus salidas a través de bindings. Los gráficos leen las mismas rutas de Data; el ejemplo no dibuja muestras con código DOM de aplicación.

El tamaño de FFT controla la ventana de análisis y la resolución de frecuencia. La velocidad de actualización controla con qué frecuencia las muestras llegan a los gráficos. La escala en dB es relativa a la señal digital, no calibrada a presión sonora. El procesamiento de micrófono del navegador puede afectar las mediciones.

## Privacidad y ciclo de vida

La captura comienza solo después de Play. El audio permanece en el navegador: este ejemplo ni lo graba ni lo carga. Stop libera la captura. El permiso del micrófono y los dispositivos disponibles dependen del navegador y el sistema operativo.

## Lee junto al ejemplo en vivo

Arrastra la etiqueta de pestaña Example, Explanation o Code fuera de la tira para organizar paneles flotantes lado a lado. Cierra una ventana flotante para devolver su panel a la pestaña.

## Un nodo por instantánea

Cada salida es un nodo Data que contiene una matriz. Con tamaño de FFT 1024, waveform contiene 1024 números y spectrum contiene 512; estos no son 1536 nodos Bag. Cada fotograma reemplaza las matrices, activando los bindings existentes. Los gráficos conservan sus instancias de componente y renderizador. Una matriz vacía significa que aún no hay muestras.

`signal_chart()` reutiliza la misma declaración para ambos gráficos. `rowMode="samples"`
selecciona la entrada de matriz compartida. X es el índice de muestra multiplicado por `sampleStep`: 1000 / sample rate da milisegundos; sample rate / FFT size da hertz. Las fórmulas se ejecutan antes de renderizar (`_init=True`), lo que proporciona un paso de 1 hasta que capture suministre una velocidad de muestreo. El archivo Data compartido establece el estado detenido inicial, el piso del espectro y las opciones de serie para los tres servidores. Hasta que el analizador publique su primer fotograma, los gráficos muestran «Sin datos que mostrar». Los valores del espectro por debajo del piso configurado, incluido el silencio, se convierten en −100 dB. Las opciones de serie siguen siendo un pequeño Bag de configuración, separado de las muestras. El ejemplo utiliza `chartView` directamente: el configurador ChartPane basado en filas no es aplicable a estas instantáneas de señal.

## Ejes estables

La amplitud de la forma de onda permanece entre -1 y +1; el espectro permanece entre minimumDb y 0 dB. Las instantáneas silenciosas y fuertes por lo tanto permanecen visualmente comparables.
`sampleMin` y `sampleMax` establece estos rangos en el componente de gráfico compartido. La extensión horizontal cambia solo con el tamaño de FFT o la velocidad de muestreo, nunca con la amplitud de la señal.


## El contexto hace que el bloque sea reutilizable

El contenedor principal tiene `datapath="audio"`. Sus controles y analizador utilizan enlaces relativos, tales como `^.running` y `^.waveform.samples`. Cada gráfico recibe un contenedor con su propia ruta de datos relativa: `.waveform` o `.spectrum`. Dentro de
`signal_chart`; los nombres nunca cambian: `.samples`, `^.step` y `^.options`. Al mover el contenedor se mueve su contexto Data; el asistente no construye rutas ni conoce el nombre de su instancia. Las matrices de muestra por lo tanto viven en
`audio.waveform.samples` y `audio.spectrum.samples`.

Los dos selectores numéricos utilizan el mismo patrón: `.fftSize` y `.frameRate` son contextos de instancia; `number_choice` lee `.choice` y calcula `.value`.
