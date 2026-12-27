# Opción única: un código o indicadores individuales

Un pedido necesita un método de entrega. Elige **Exprés**. Su etiqueta es legible para el cliente, mientras que el campo almacena el código `express`. Usa este grupo cuando el resto de tu aplicación necesita un valor para un registro, filtro o comando.

Ahora elige **Sobre** en el grupo de empaque. Compara los dos indicadores: el sobre se vuelve verdadero y la caja se vuelve falsa. El código de entrega no cambia. Los botones de radio individuales son adecuados para un modelo que ya tiene campos booleanos separados y requiere exclusión mutua dentro de un grupo.

Para un nuevo registro con una única columna de entrega, usa el grupo con valor de código directamente. Construir indicadores y escribir un controlador para traducirlos de vuelta en un código duplicaría el trabajo del widget.
