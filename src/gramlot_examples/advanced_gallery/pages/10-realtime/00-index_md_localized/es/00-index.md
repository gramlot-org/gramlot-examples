# Tiempo real

Estas páginas muestran Data que cambia muchas veces por segundo y los gráficos que lo siguen a través de bindings ordinarios.

- **Laboratorio de señales interactivo** mezcla hasta cuatro ondas y traza el resultado.
- **Control remoto de señales** envía configuraciones al laboratorio en un iframe y lee el pico de retorno.
- **Ondas sinusoidales en transmisión:** un temporizador del navegador reemplaza la más antigua de 600 muestras
  en una Bag; el gráfico compartido se redibuja desde Data.
- **Análisis de micrófono:** el navegador captura muestras del micrófono bajo demanda
  y actualiza gráficos de forma de onda y espectro. El audio permanece en el navegador.
- **Monitor del sistema** (galerías Python con la `system-monitor` extensión): el
  servidor lee datos de CPU, memoria, proceso, disco y red con psutil y
  los entrega a paneles de panel de control movibles.
