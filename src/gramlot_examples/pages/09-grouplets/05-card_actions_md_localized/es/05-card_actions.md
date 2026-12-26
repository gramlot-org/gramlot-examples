# Acciones de tarjeta

Gestionar la entrega del pedido SO-1042, doce lámparas de taller para el Taller del Norte. La descripción general del pedido e factura proporciona contexto; la tarjeta de entrega agrupa el contacto, la ventana de tiempo e instrucciones de descarga, con un editor de direcciones anidado. El resumen del envío sigue los mismos datos mientras edita.

## Prueba el flujo de trabajo completo

1. Abre **Acciones** en Acuerdos de entrega. Elige **Entrega matutina** y verás
   la ventana, instrucciones y cambio de estado. **Preparar nota de contacto** usa el
   contacto/teléfono actual y muestra una nota en el resumen; no envía nada.
2. Edita la ciudad de la dirección. Marca **Revisado** y pliega Dirección de entrega.
3. Elige **Borrar** en Acuerdos de entrega, luego **Cancelar**. Cada campo permanece.
4. Elige Borrar de nuevo y **Confirma**. El contacto, teléfono, ventana, instrucciones
   y la dirección anidada se vacían, incluidos los campos dentro de una tarjeta plegada.
5. Verifica que la referencia del pedido, dirección de facturación, referencia de seguimiento, nota de acción
   y estado de plegado/revisión permanezcan. Incluso el campo de referencia de pedido editable dentro
   de la tarjeta se retiene: su vinculación apunta fuera del alcance de datos de la tarjeta.
6. Marca **Pedido facturado — bloquea Borrar**. Borrar está deshabilitado en ambos menús de tarjeta;
   otras acciones de menú permanecen utilizables. Desmarca para habilitarlo de nuevo.
7. Vuelve a ingresar una dirección, luego usa la función Borrar propia de la tarjeta de dirección anidada: solo se
   borra el destino. **Recargar tarjetas de envío** preserva los datos actuales.

## Origen y propiedad

Python `@source shipping_card` declara la tarjeta, sus entradas `menu()`/`menuline`
ordinarias y una tarjeta anidada. `@source shipping_address` proporciona los seis campos de dirección. Ambos métodos se incluyen en Código, con definiciones de JavaScript coincidentes. El mecanismo remoto existente carga estos fragmentos; el plegado no envía RPC.

`delitem="^.canClear"` habilita la entrada Borrar integrada. Una dataFormula deriva ese booleano de la casilla de factura. La omisión/null oculta Borrar; falso lo deshabilita. Las entradas de encabezado personalizado se crean como un único menú emergente directo. Los menús más profundos en el cuerpo conservan su comportamiento ordinario.

Borrar usa el diálogo de confirmación compartido y escribe null solo a través de punteros escribibles
`value` dentro del subárbol de datos resueltos de la tarjeta. No reemplaza la Bolsa ni lee valores de las entradas del navegador. Punteros externos, `=` leer vinculaciones, se retienen punteros transformados y Data no de campos. Un bloqueo adquirido durante la confirmación, extracción de tarjeta o reemplazo de cuerpo remoto cancela la limpieza pendiente. Estas son acciones de borrador local, sin comportamiento de guardado o eliminación de formulario/base de datos.
