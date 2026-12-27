# Datos faltantes

Mantén una ruptura en una línea o conecta las observaciones a ambos lados de una lectura faltante.

## Pruébalo

Sigue la línea desde el segundo 3 al segundo 6. Activa **Conectar lecturas faltantes**. Un segmento ahora une los dos puntos observados. Busca marcadores en los segundos 4 y 5. Ambos aún faltan.

## Cómo funciona

Las filas conservan sus marcas de tiempo y contienen medidas nulas explícitas. La casilla de verificación edita `.styles.signal.spanGaps` mediante las opciones de serie Bag. La conexión solo cambia el dibujo. No añade mediciones a las filas.
