# Filtros de columna

Abra el embudo junto a **Ciudad**. Inicialmente Milán tiene 2 clientes, Turín 2, Roma 1 y Vacío 1. Todos los valores están permitidos hasta que cambie la selección.

## Pruebe la composición

1. Pulse **Ninguno**, luego marque **Milán** y **Turín**: los valores dentro de una columna se combinan con O.
2. Abra **Categoría**, seleccione solo **Minorista**: las columnas diferentes se combinan con Y.
3. Reabre Ciudad: los recuentos son ahora Milán 1, Turín 1, Roma 0, Vacío 1. Respetan Categoría pero deliberadamente ignoran la propia selección de Ciudad. Puede agregar otra ciudad sin borrar el filtro actual.
4. Elija **John e Fred** para intersectar también los dos conjuntos de ID. Busque un nombre de cliente para estrechar aún más la misma vista.
5. Elija **Todos**: solo la restricción de conjunto desaparece; la búsqueda y las selecciones de columna permanecen.

**Restablecer** borra solo la columna abierta. **Ninguno** es un filtro activo que no coincide con ninguna fila, no una solicitud para borrarlo. **Todos** selecciona explícitamente los valores listados. Los valores seleccionados permanecen en el menú incluso con recuento cero o si ningún registro coincidente permanece en la Bolsa. El embudo y el borde del encabezado marcan un filtro activo. Escape cierra la ventana emergente y devuelve el enfoque a su botón.

## Lea el código

`columnFilters=True` habilita los menús de encabezado de cuadrícula compartida; el ejemplo no construye menús, cuenta filas ni conecta eventos del navegador. `frameGrid` suministra el control de búsqueda normal. `setFilter` utiliza las columnas de casilla de verificación John/Fred externas introducidas en Conjuntos de clientes. Sus títulos abreviados conservan la versión completa `title` etiquetas.

El adyacente `_data.tytx` suministra seis clientes inventados y las cadenas de membresía iniciales. Las seis filas ya están en la Bolsa residente. Una cuadrícula con `windowInfo` rechaza `columnFilters=True`: una ventana cargada no puede proporcionar valores distintos completos y recuentos.

## Lo que significa un recuento

Cada recuento se aplica filtro base Y búsqueda Y conjuntos Y todos los otros filtros de columna. Excluye solo el filtro de la columna actual. Editar una fila o un conjunto recalcula los recuentos y las filas visibles, incluidos los cambios en los registros actualmente ocultos. Los filtros nunca reescriben registros ni borran membresías.

Las selecciones comparan valores escritos en lugar de etiquetas formateadas. El texto vacío y los valores nulos comparten la **Vacío** opción; cero y falso son valores ordinarios. Los números, booleanos y fechas conservan sus tipos. Las celdas agregadas, las facetas remotas y los cambios de registros masivos están fuera de este ejemplo.

### Busque dentro de la ventana emergente

La ventana emergente utiliza frameGrid con el mismo searchBox y CSS de tema que la cuadrícula exterior. Su cuadrícula Gramlot compartida muestra: casilla de verificación, valor y recuento de filas. El searchBox compartido (Valor y lupa) restringe solo esa cuadrícula interna, con texto literal sin distinción de mayúsculas y minúsculas. Las selecciones ocultas permanecen seleccionadas; limpiar esta búsqueda restaura la lista, sin cambiar la búsqueda de la cuadrícula principal ni sus criterios. Todos y Ninguno actúan sobre todos los valores de la columna, incluidos los valores ocultos por la búsqueda emergente; Restablecer elimina solo este criterio de columna. Haga clic en Valor o Filas para ordenar las opciones. La ventana emergente reutiliza su instancia de cuadrícula cuando se reabre.

## Fechas y períodos

Abrir **Unido**. Escribir **marzo 2026** en **Desde** (**marzo 2026** con configuración regional italiana): el editor de fecha compartido completa Desde con el 1 de marzo y Hasta con el 31 de marzo. Quedan tres clientes. También puede usar el calendario, una fecha localizada, o un período relativo como **mes pasado** (relativo a hoy). Esto requiere solo `dtype="D"` en la columna: la cuadrícula proporciona controles de rango.

Ambos extremos son inclusivos; dejar uno vacío significa un extremo abierto. Las fechas vacías no coinciden con un rango. Cambiar un rango válido selecciona todas las fechas en ese rango; las casillas de verificación individuales lo refinan. Reactivar cada fecha vuelve al rango puro, por lo que las nuevas fechas dentro de él también coincidirán. Los recuentos aún excluyen el criterio Unido completo y respetan todos los demás filtros.

Limpiar Desde también limpia Hasta y mantiene las fechas marcadas como selección explícita. **Restablecer** en su lugar elimina tanto el rango como la selección de fecha. El texto inválido o incompleto y los extremos invertidos mantienen el último filtro aceptado en vigor y muestran un error. Para columnas de fecha y hora, se incluye todo el día del extremo, utilizando la misma convención de zona horaria que su visualización.

La ventana emergente reutiliza `dateTextBox(value="^.from", period_to=".to")`: `period_to` es el destino de Datos relativo para el final de un período aceptado. Sin él, un dateTextBox acepta una única fecha. La página misma no tiene análisis de fecha ni controladores de filtro.

El título de búsqueda se encuentra fuera de la cápsula de entrada. Su pequeño chevron abre el menú Labelbox compartido (`lbl_value`/`lbl_values`), también utilizado por encabezados de grupo; la ventana emergente de cuadrícula utiliza el mismo searchBox y CSS.
