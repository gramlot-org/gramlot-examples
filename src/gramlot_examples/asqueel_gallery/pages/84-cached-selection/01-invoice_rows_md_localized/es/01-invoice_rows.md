<a id="ge-db-grid-cached-01"></a>
# Solo Asqueel · filas de facturas en caché

La cuadrícula lee filas de facturas unidas a clientes, facturas y productos desde la copia local de Base XL. Elige hasta 500 000 filas; la fixture contiene 410 429.

Hasta el umbral mostrado en la cuadrícula, la selección se carga completamente. Por encima de él, Asqueel materializa una instantánea numerada en su esquema de caché. El navegador normalmente retiene solo 200 filas. Las solicitudes de desplazamiento obtienen otra ventana; las respuestas reemplazan la pequeña Bag. Los encabezados y números de fila describen el total del servidor.

Haz clic en un encabezado de columna para ordenar; haz clic de nuevo para invertirlo. Mayús+clic en otro encabezado añade un criterio. Las flechas y números muestran dirección y prioridad. La búsqueda requiere que todas las palabras aparezcan en las columnas de texto; se ejecuta en el servidor y es diferente de searchOn numérico/de fecha escrito. Ambas reinician el desplazamiento al inicio.

Los tiempos muestran recuento, materialización, primera ventana lista, lectura de ventana del servidor, desplazamiento a listo, búsqueda en servidor, búsqueda a listo y ordenación del servidor. Listo del cliente excluye pintura; el total de búsqueda incluye el debounce de 200 ms. La latencia de la primera ventana no es el tiempo de transferencia de selección completa. La lección JSONL permanece disponible para selecciones residentes completas.

El caché es por página y se limpia al cerrar; Recargar reconstruye la instantánea. Una salida abrupta del servidor requiere limpieza explícita del caché. Las alturas de fila no cargadas se estiman. Este experimento desactiva el cambio de tamaño/reorden manual de filas y no tiene ediciones.

## Explora la misma selección por grupo

Elige 1000 filas y abre **Vista agrupada** a la izquierda. Selecciona un estado para ver sus líneas de factura. Cierra el panel para borrar el filtro de rama. Elige **Plano**, arrastra un encabezado de fecha desde la cuadrícula principal a la cuadrícula agrupada y elige año y mes. Arrastra un importe numérico y elige **Suma**.
Mueve el mes antes del estado, cambia a **Jerárquico** y expande un mes. Usa el menú de configuración de la cuadrícula agrupada para guardar el plan en este navegador. Las selecciones pequeñas por debajo del umbral de caché solo muestran un resumen.
