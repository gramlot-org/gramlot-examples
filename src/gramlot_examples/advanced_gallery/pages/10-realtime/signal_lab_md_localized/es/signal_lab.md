# Laboratorio interactivo de señales

¿Pueden dos ondas cancelarse mutuamente? Establece ambas fuentes en Seno a 3 Hz y amplitud 0,80. Establece A a 0° y B a 180°, con ambos controles de ruido en cero. Elige **Suma**. Los gráficos individuales todavía oscilan pero el pico mixto se redondea a 0,000. Mueve B de vuelta a 0° y el pico alcanza 1,600.

## Pruébalo

- Selecciona hasta cuatro generadores. Cambiar el recuento preserva la configuración de los generadores inactivos. **Restar de A** calcula A − B − C − D para cuatro entradas. **Multiplicar** y **Promedio** también funcionan muestra a muestra.
- Compara una onda sinusoidal de 16 Hz con 64 y 512 muestras por segundo. Cada ventana abarca un segundo. La velocidad de muestreo cambia el número de puntos, independientemente de la velocidad de animación. Los bordes afilados se muestrean directamente y pueden aliasearse.
- Mueve el puntero a través de una traza. Todos los gráficos siguen la misma coordenada de tiempo. Las escalas de entrada se fijan en ±1,5. La salida se reescala para ajustarse al resultado.
- **Animar** avanza la ventana un centésimo de segundo cada 100 ms. Pausa para comparar trazas. El ruido es determinista y se repite con la ventana.
- Elige una ranura y **Guardar**. Cambia una forma de onda o recarga la página y elige **Restaurar**. Las tres ranuras viven en este navegador para el origen actual. Restaurar pausa la animación y reconstruye las muestras a partir de los parámetros guardados y la posición.

## Cómo funciona

El mismo generador se monta en `lab.a` a través de `lab.d`. Cada uno utiliza rutas relativas para sus parámetros, resumen, muestras y estilos. Una fórmula observa la Bolsa de parámetros locales. El muestreador, reloj y grupo de cursor se comparten intencionalmente a través de `lab.mix.rate`, `lab.offset`, `lab.step` y `lab.cursor`.

El mezclador observa las cuatro matrices de muestras, el recuento activo y la operación. Su resultado impulsa tanto el gráfico como el pico absoluto. Prueba **Control remoto de señal** para cambiar las mismas entradas desde una segunda página.
