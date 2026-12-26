# Gráficos y tiempo

`chartPane` construye el gráfico compartido y su configuración. `storepath` identifica las filas originales de Bag; `configpath` identifica su Bag de configuración. Ambos residen en Data. El TYTX adyacente proporciona ventas mensuales preparadas y la configuración inicial, por lo que la página contiene solo la declaración del componente. No se requiere base de datos.

Abrir **Configuración de gráficos** para cambiar el motor, tipo de gráfico, categoría, medidas seleccionadas, colores y ejes. Solo se ofrecen los tipos implementados por ese motor. Los motores externos se cargan cuando se seleccionan. La configuración y las filas no se copian en una implementación de gráfico de propiedad de la aplicación.

La categoría inicial es Región y la medida es Ingresos. En la animación temporal, elige Mes y utiliza Reproducir, Pausa, Anterior, Siguiente o el deslizador. Las filas ya están preparadas por mes: el gráfico no calcula agregados empresariales. Los ejes mantienen rangos estables durante la reproducción. Desactivado muestra la selección completa.

Compara ECharts, Plotly y Vega. Para uPlot, elige Líneas y Clasificación como categoría: uPlot requiere un eje X numérico. Una configuración no compatible permanece visible con un error explicativo; no se convierte silenciosamente.

El gráfico retiene su configuración cuando el Bag de Data cambia. Este ejemplo enseña la configuración de gráficos y reproducción temporal; la preparación de datos geográficos y las consultas de base de datos pertenecen a sus ejemplos de host separados.
