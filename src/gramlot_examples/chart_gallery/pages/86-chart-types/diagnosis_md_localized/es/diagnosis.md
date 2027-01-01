# Cuando no se puede dibujar un gráfico

Elimina una columna que necesita un gráfico y ve qué la reemplaza.

## Pruébalo

Establece **Columna de cierre** a Ninguno. El candlestick necesita cuatro medidas: en lugar del gráfico aparece un aviso diciendo que recibió tres. Presiona **Más información**: el diálogo dice qué está mal, qué se esperaba, qué se recibió y cómo solucionarlo, luego enumera las columnas que lee el candlestick.

Establece **Medidas de barras** a Ninguno. Un gráfico de barras sin medidas no dibuja nada, así que lo indica.

Establece **Columna de cierre** a Volumen. El gráfico se dibuja de nuevo: el elemento solo verifica que cada rol tenga una columna, no qué significa la columna.

## Lee las declaraciones

- `chartCandlestick(open=…, high=…, low=…, close='^.close')`: cada medida es su propio atributo. Aquí `close` sigue una ruta de datos, así que la selección la cambia.
- `chartBar(measures='^.measures')`: una lista de medidas, separadas por comas.
- `filteringSelect(value='^.closeChoice', values='^.closeValues', separator='|')`: el campo guarda un código. Un código no puede estar vacío, así que Ninguno tiene el código `none`. Una `dataFormula` escribe la cadena vacía en `.close` para `none`. El separador `|` mantiene `open,close` como un solo código.
- El Constructor rechaza un elemento sin un atributo requerido. Un valor que llega en tiempo de ejecución, como un `close`vacío, se verifica cuando se dibuja el gráfico.
- Un aviso de error tiene un icono rojo; un aviso que solo informa, como sin datos para mostrar, tiene uno gris.

## Lo que esto enseña

Un gráfico que no se dibuja siempre indica por qué. La explicación proviene de la sintaxis que declara cada tipo de gráfico.
