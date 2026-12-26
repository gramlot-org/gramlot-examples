# Bandas de confianza

Muestra el intervalo alrededor de una serie de estimaciones utilizando dos límites proporcionados.

## Pruébalo

En el paso 2, el intervalo va de 14 a 16. En el paso 7, va de 18 a 32. Elige **Solo contorno** para ver cómo las líneas superior e inferior definen la región sombreada. La estimación permanece en su lugar.

## Cómo funciona

La muestra incluye una estimación precomputada y dos límites de confianza ilustrativos para cada paso. El gráfico no realiza ningún cálculo estadístico. El `range` Bag bajo `.options.bands` nombra las series superior e inferior en el mismo eje. El selector cambia el color de relleno entre ellas.
