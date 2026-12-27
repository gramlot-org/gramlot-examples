# Explorar facturas de clientes

El árbol muestra hasta 25 clientes con facturas, ordenados por nombre. Cada cliente aparece una sola vez, aunque tenga varias facturas. Abre un cliente y luego una de sus facturas. Expande una línea para ver su producto. Compara dos facturas para ver qué líneas pertenecen a cada una. El árbol lee registros de PostgreSQL mientras abres sus ramas.

Abre **Código → Lógica** para seguir dos tipos de relación. Un cliente puede tener muchas facturas y una factura puede tener muchas líneas. En ambos casos, `relManyResolver` utiliza el ID del elemento padre. Una línea se refiere a un producto. Aquí `relOneResolver` lee `product_id` cuando abres la línea. Por ejemplo, «Línea 2 · Cantidad 79» significa 79 unidades del producto que se muestra debajo.

Este árbol de solo lectura muestra una relación por fila. El servidor verifica la ruta completa antes de devolver un producto. Los productos son hojas.
