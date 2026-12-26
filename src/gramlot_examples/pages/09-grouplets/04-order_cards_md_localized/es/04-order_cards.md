# Tarjetas de pedido

Prepare un pedido de doce luces de taller: confirme el contacto del cliente, verifique la dirección de facturación y organice la entrega al taller. Cada tarjeta proporciona un límite reconocible a un grupo relacionado de campos. Su encabezado permanece disponible cuando los campos se cierran. El resumen a continuación siempre sigue los mismos Datos.

## Pruebe el flujo de trabajo completo

1. Cambie el nombre del cliente; el título de la tarjeta y el resumen se actualizan juntos.
2. Corrija la ciudad del taller e instrucciones de descarga. La dirección de facturación permanece
   sin cambios porque cada tarjeta tiene su propia ruta de datos.
3. Marque **Revisado** en cada cliente, factura y encabezado de entrega después de verificar
   esa sección. El título se declara con `checkboxLabel="Reviewed"`.
   El contador informa las tres secciones revisadas. La casilla externa Entrega revisada
   edita el mismo estado que el encabezado de entrega.
4. Cierre la dirección del taller y luego su elemento principal de entrega. Reabra el elemento principal: la
   sigue cerrada. Intro o Espacio activa el chevrón. Al pulsar el
   título se expande la tarjeta. También funciona la casilla externa para plegar la entrega.
5. Recarga las tarjetas de pedido. Source se obtiene de nuevo, pero los borradores, las marcas de revisión y los
   estados de plegado se restauran desde Data. Plegar una tarjeta no genera solicitudes.

## Source y propiedad

`order_cards` devuelve la tarjeta de cliente con campos creados y dos tarjetas de dirección/entrega rellenadas remotamente. `order_delivery_fields` compone la tarjeta anidada del taller. `order_address_fields` se reutiliza para facturación y envío. Todas las definiciones de Python
`@source` están en Code, con una página JavaScript equivalente.

El encabezado del cliente está en la parte superior; el encabezado de factura está a la izquierda y el encabezado de entrega a la derecha. Los encabezados secundarios cerrados se distribuyen en una fila. `title` utiliza un enlace ordinario; no se necesita una plantilla de título específica de la tarjeta. `collapsed` y `checkbox`
utilizan punteros ^ escribibles, relativos a la ruta de datos de cada tarjeta. Los parámetros de solo lectura/literales no adquieren un estado local separado. Los Datos de ejemplo se inicializan por `_data.tytx` acompañante de mismo nombre estándar.

## Referencia heredada y alcance

Basado en `projects/gnrcore/packages/test/webpages/gnrwdg/test_grouplet_card.py`, especialmente test_0_plain, test_3_sides, test_4_bound_state y test_5_nested, más
`gnrjs/tests/grouplet_card.test.js` y `gnrpy/tests/web/grouplet_card_test.py`. A diferencia de las rutas de estado relativas del llamador heredadas, todos los parámetros de la tarjeta siguen la resolución de ruta de datos ordinaria de Gramlot. Use colapsable/contraído booleano, no «cerrado».

Las marcas de revisión son una lista de verificación local, no una validación ni una confirmación en la base de datos. Este incremento aún no incluye menú/Limpiar, documentación en línea, useForm, guardado automático o carga de perfil de recursos. Esos son incrementos planificados por separado.
