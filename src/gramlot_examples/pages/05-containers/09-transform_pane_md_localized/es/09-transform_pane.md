# Mover, rotar y ampliar una tarjeta

Una superficie de gesto y cuatro campos numéricos comparten la misma pose en Data. Un enlace de estilo separado mueve la tarjeta dentro del escenario.

## Pruébalo

1. Arrastra el escenario con un ratón, lápiz o un dedo. **X** y **Y** siguen el arrastre, y la tarjeta se mueve con ellas.
2. En una pantalla táctil, separa o junta dos dedos para ampliar. Gíralos para rotar, o muévelos juntos para trasladar. Levanta un dedo y continúa arrastrando con el otro. El contador de finalización se actualiza después de que se levante el último dedo, siempre que la pose final sea diferente de la pose inicial.
3. Cambia **Ángulo** o **Zoom** con los campos numéricos. Usa el separador decimal de tu región para valores fraccionarios, como `1.5` en inglés o `1,5` en italiano. La tarjeta se mueve a través de los mismos enlaces, mientras que el contador de finalización y el informe del último gesto conservan sus valores anteriores.
4. Edita **Nota de tarjeta**, mueve la tarjeta, luego presiona **Restablecer pose**. La pose vuelve a sus valores originales y la nota mantiene tu texto. Restablecer también devuelve la tarjeta a la vista si la mueves más allá del escenario recortado.

## Cómo funciona

`transformPane` registra el gesto y escribe `x`, `y`, `rotate` y `zoom` a través de punteros reactivos simples. Allí esos punteros apuntan a `pose` Bag inicializado por el archivo de datos TYTX complementario. X e Y son desplazamientos de píxeles, la rotación está en grados y el zoom es un factor de escala. El panel limita el zoom a 0,5–3 en pasos de 0,01.

Una `dataFormula` lee las mismas cuatro rutas y produce una declaración de transformación CSS. La tarjeta secundaria lee esa declaración a través de su `style` enlace, por lo que el escenario permanece fijo mientras la tarjeta se mueve. Los campos numéricos y el comando de restablecimiento escriben en las mismas rutas de pose. Los campos requieren valores porque la superficie de gesto necesita números finitos.

El método `onEnd` nombrado Logic recibe los cuatro valores finales y los registra en Data. Un gesto estacionario o una cancelación no lo ejecuta. El módulo Logic es compartido por las versiones de Python y JavaScript.
