# Grouplets en flujos de edición real

- [Incorporación de clientes: adaptar los detalles del cliente](01-remote_fragment.md): Cambiar el tipo de cliente, editar los detalles de contacto y volver al tipo anterior: su borrador permanece disponible.
- [Direcciones de pedidos: reutilizar un editor dos veces](02-independent_instances.md): Editar la dirección de entrega de un pedido mientras su dirección de facturación permanece sin cambios.
- [Visita de servicio: componer un expediente del sitio](03-nested_fragments.md): Editar el contacto del sitio, la dirección y las notas de acceso, luego recargar la sección compuesta sin perder el borrador.

Basado en las pruebas de dirección/contacto heredadas y grouplet anidados. Cada página incluye métodos completos de Python @source, un gemelo JS y datos de ejemplo. Utilizar la compilación de desarrollo principal de grouplets correspondiente. La edición de borradores no implica guardar en la base de datos.

## Revisión de pedidos con tarjetas (g04)

Un expediente completo de cliente/factura/entrega demuestra encabezados groupletCard, casillas de verificación de revisión independientes, colapso anidado, todos los lados del encabezado, dirección compartida @source y una actualización remota que conserva el borrador. Ver 04-order_cards.md.


## Mostrador de envíos con acciones de tarjeta (g05)

Un banco de trabajo de envíos completo agrega acciones de menú de encabezado personalizadas y Limpiar confirmado. Prueba la limpieza de padre/anidada, Cancelar y el bloqueo de factura; inspeccionar el estado de pedido, factura, seguimiento y pliegue/revisión conservados. Python @source shipping_card y
shipping_address se incluyen en Código, con una explicación paso a paso.


## Entrega de cliente con guías en línea (g06)

Los formularios completos de cliente, entrega y dirección anidada incluyen guías Markdown significativas. Las instrucciones de entrega nombran el contacto/destino actual a través de Datos. Prueba la apertura con teclado, guías en tarjetas plegadas, ocultamiento y recarga mientras se retiene el borrador. Los tres métodos necesarios de Python @source se incluyen en Código.
