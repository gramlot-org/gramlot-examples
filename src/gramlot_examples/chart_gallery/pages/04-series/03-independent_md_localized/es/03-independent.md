# Serie independiente

Compara dos instrumentos que informan sus mediciones en tiempos diferentes.

## Pruébalo

El pico de referencia está en el segundo 4. La sonda alcanza su máximo en el segundo 6. Elige **Reloj de referencia** para alinear ambos picos por fila, luego vuelve a **Reloj de sonda** para recuperar su temporización real.

## Cómo funciona

La referencia utiliza `captionField="second"`. La asignación en `.options.xFields.probe` selecciona la columna X solo para la sonda. Sus valores Y nunca cambian. Ambas columnas contienen segundos estrictamente crecientes. Tratar el número de fila como una marca de tiempo compartida ocultaría el retraso.
