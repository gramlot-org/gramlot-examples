# Tiempo real

Estas páginas muestran Data que cambia muchas veces por segundo y los gráficos que lo siguen a través de bindings ordinarios.

- **Ondas sinusoidales en streaming:** un temporizador del navegador reemplaza la más antigua de 600 muestras
  en una Bag; el gráfico compartido se redibuja desde Data.
- **Análisis de micrófono:** el navegador captura muestras de micrófono bajo demanda
  y actualiza gráficos de forma de onda y espectro. El audio permanece en el navegador.
- **Monitor del sistema** (galerías Python con el `system-monitor` extra): el
  servidor lee datos de CPU, memoria, proceso, disco y red con psutil y
  los entrega a paneles de panel de control móviles.
