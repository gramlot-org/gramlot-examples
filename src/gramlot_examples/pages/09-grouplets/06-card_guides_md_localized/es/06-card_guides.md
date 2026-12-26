# Guías de tarjetas

Un nuevo operador se hace cargo del pedido de North Workshop de doce luces. La tarjeta del cliente identifica quién puede aprobar cambios; las tarjetas de entrega y dirección anidada especifican cuándo y dónde deben llegar los bienes. Un resumen de entrega en directo sigue al borrador.

## Prueba el flujo de trabajo completo

1. Abre **Guía de North Workshop Ltd** usando el botón de información. Lee la
   orientación sobre el contacto de compras, correo electrónico y teléfono, luego cierra con Escape.
2. Cambia el contacto a **Sam Taylor** y la ciudad de entrega a **Bath**.
3. Abre **Guía del plan de entrega**. Sus párrafos de destino actual y contacto
   utilizan esos valores, seguidos de la lista de verificación de reserva del transportista.
4. Marca Entrega **Revisada**, pliégala, luego abre su guía desde el
   encabezado retenido. Leer las instrucciones no expande la tarjeta ni altera el borrador.
5. Expande entrega y abre **Guía de dirección del taller**. Explica los seis
   campos de destino y proporciona un ejemplo significativo de puerta/bahía de carga.
6. Desactiva **Mostrar guía de entrega**: la guía vacía no tiene botón de información.
   Restáurala y recarga las tarjetas. Las ediciones, marcas de revisión y estados de plegado se conservan.

Las guías de cliente y dirección son valores Markdown en `06-card_guides_data.tytx`. Cada tarjeta utiliza `doc="^.guide"` relativo a su propia ruta de datos, manteniendo el contenido del documento de ejemplo fuera de las declaraciones de Python y JavaScript. La guía de entrega es un valor Data producido por una dataFormula ordinaria del cliente, destino y contacto; doc="^.guide" la sigue. No hay un lenguaje de plantilla de tarjeta separado ni doc_kw combinación implícita. Si esos valores Data cambian mientras la ventana emergente está abierta, su contenido se actualiza sin cambiar los datos comerciales.

## Origen y alcance

Python @source guided_cards construye las tarjetas de cliente y entrega;
guided_delivery proporciona campos de entrega y la tarjeta anidada; guided_address
proporciona el formulario de dirección completo. Los tres se muestran en Código con gemelos de JavaScript. Abrir/cerrar una guía no realiza RPC. El botón de información es un botón nativo; Intro/Espacio lo activan, Escape o Cerrar devuelven el enfoque, y los clics externos descartan.

Este incremento muestra Markdown de solo lectura en la página. El HTML sin procesar se muestra como texto y los esquemas de URL no seguros son rechazados por el procesador de Markdown compartido. El archivo compartido de direcciones de documentación, secciones de manuales, notas editables, idiomas y permisos sigue siendo un recurso separado del incremento resources/Kajenn seleccionado explícitamente por el propietario. Aquí no se simula ningún archivo, edición o persistencia de registros de clientes.
