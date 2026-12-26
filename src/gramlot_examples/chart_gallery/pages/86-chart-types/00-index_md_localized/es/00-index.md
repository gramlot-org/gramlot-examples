# Gráficos · Tipos de valor y gráfico

> **Lo que aprenderás** — Muestra un valor o una forma de datos diferente a filas, con un elemento de gráfico que tiene sus propios parámetros.

## Comienza aquí

- **Medidores:** un valor en una aguja de marcador, un anillo de progreso o un arco semicircular. Cambia el valor, el rango, los umbrales, la máscara y la presentación, y observa cómo los mismos datos impulsan cada medidor.
- **Embudo:** etapas de canalización en una medida, en el orden de las filas.
- **Radar:** un polígono por fila, un eje por medida.
- **Coordenadas paralelas:** una polilínea por fila, un eje vertical por medida.
- **Mapa de calor:** dos categorías y una medida como color de celda.
- **Sankey:** enlaces de una columna de origen a una columna de destino, con detección de ciclos.
- **Vela:** una vela por fila desde apertura, máximo, mínimo y cierre.
- **Diagrama de caja:** una caja por fila desde mín, q1, mediana, q3 y máx.
- **Treemap:** un Bag anidado de departamento, equipo y artículo de costo como rectángulos anidados, con exploración.
- **Sunburst:** el mismo Bag anidado como anillos concéntricos.
- **Cuando no se puede dibujar un gráfico:** elimina una columna que necesita un gráfico y lee el aviso que lo reemplaza, con Más información.

Las nueve páginas de gráficos utilizan un elemento por tipo de gráfico, como `chartFunnel` o `chartCandlestick` (motor ECharts). Cada elemento es `chartView` con un `chartType`fijo; sus atributos son las columnas que lee el tipo, y una que falta es rechazada por el Constructor. Cada página coloca una cuadrícula editable junto al gráfico en el mismo Bag de datos, por lo que editar una celda actualiza el gráfico. Treemap y sunburst leen un Bag anidado con `rowMode='attributes'`.

## Cómo el medidor difiere de los elementos del gráfico

Los elementos del gráfico, `chartView` y `chartPane` dibujan las filas de un almacén. El medidor dibuja los datos a los que apuntan: el valor del nodo es el valor, escrito como un puntero de datos como `^.cpu.load` o `^.cpu.load?percent`. No escribe nada de vuelta.

Esta familia es experimental. Todo aquí está en la `charts` colección del núcleo, que el servidor proporciona a cada página.
