# Ventas a lo largo del tiempo

> **Lo que aprendes** — Reproduce ventas diarias o mensuales preparadas por el servidor.

Elige datos diarios o mensuales para ejecutar la agregación de base de datos original. Las filas devueltas incluyen período, territorio, ingresos, cantidad de facturas, unidades y clientes. Utiliza los controles temporales en la configuración del gráfico para reproducir las instantáneas preparadas.

Los ingresos y los recuentos pueden usar ejes separados. Los recuentos de clientes son distintos dentro de cada período y territorio y no deben sumarse entre períodos. `load_sales` delega en el proveedor existente; el gráfico no calcula estos totales. Cambiar el grano preparado actualiza el intervalo de tiempo del gráfico.
