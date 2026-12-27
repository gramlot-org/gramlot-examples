<a id="ge-db-grid-05"></a>
# Prueba de selección · JSONL / HTTP

JSONL es la ruta de selección completa seleccionada para esta lección y la factura flotante de Grid. Los iteradores TYTX preservan Dates y Decimals mientras el navegador construye un Bag aislado. Solo un recibo de finalización válido publica la nueva selección. Las solicitudes canceladas, fallidas o supercedidas preservan el último Bag exitoso.

Elige hasta 100.000 filas de factura. Query mide la ejecución y la captura completa; la codificación del servidor mide la codificación de línea TYTX/JSON. La recepción del cuerpo se superpone con la decodificación e inserción del cliente y no es un tiempo de red aislado. Ready finaliza antes de la publicación y renderización de Data. Search permanece local y excluye debounce y paint.

Las lecciones anteriores de JSON HTTP y respuesta WebSocket completa están retiradas. Su comparación de 100.000 filas sigue siendo evidencia histórica en GC-375. cachedFetch sigue siendo una página separada solo para Asqueel con búsqueda/ordenamiento del servidor y una pequeña ventana del navegador. Esta ruta JSONL está disponible en Kajenn Base local y hosts de vista previa de lanzamiento.
