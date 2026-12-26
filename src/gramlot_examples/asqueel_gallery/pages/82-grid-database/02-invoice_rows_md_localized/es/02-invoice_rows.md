<a id="ge-db-grid-03"></a>
# Cuadrícula en una consulta de base de datos

> **Lo que aprenderá** — Coloque el resultado de una consulta del servidor en Data y muéstrelo en una cuadrícula: `dataRpc` → `.selection` → cuadrícula enlazada a `.selection.rows`.

La página lee `invc.invoice_row` desde la copia de solo lectura de `test_invoice_pg_xl`
(60.179 facturas, 410.429 filas de facturas) a través del modelo Asqueel existente.

## Tres pasos

1. **`dataRpc`** llama al punto final `load_rows` cuando la página comienza, cuando
   **Máximo de filas** cambia (`limit="^.limit"`) y cuando **Recargar** se activa `.reload`.
   El punto final ejecuta una consulta y devuelve un Bag: `rows`, `count` y `requested`.
2. **`.selection`** recibe ese Bag (`result_path=".selection"`). La barra de estado
   se enlaza a `.selection.requested` y `.selection.count`.
3. **La cuadrícula** es un `frameGrid` con `storepath=".selection.rows"`. Cada registro es
   una fila cuyos campos son atributos de nodo (`rowMode="attributes"`).

Las columnas provienen de relaciones de la fila de factura: el nombre y estado del cliente siguen
`@invoice_id.@customer_id`, el número y la fecha de la factura siguen `@invoice_id`, código y descripción del producto siguen `@product_id`. La cantidad, el precio unitario y el total son los valores de fila de factura almacenados.

## Datos residentes

Todas las filas devueltas permanecen en el navegador. El desplazamiento solo representa la porción visible; la búsqueda y la ordenación de múltiples columnas funcionan en cada fila cargada sin una nueva consulta. Elija de 100 a 100.000 filas (predeterminado 1.000) para ver cómo cambia el tamaño de la selección al cargar y buscar. Una recarga fallida notifica el error y conserva la última selección.

## Lea el código

En **Código**, elija un idioma y siga las mismas tres partes. La cuadrícula se enlaza a las filas, su barra de herramientas inferior muestra el recuento cargado y el punto final lee el número de registros solicitado. La consulta sigue las relaciones del cliente y el producto en el servidor. La ordenación y la búsqueda operan en las filas ya cargadas.
