# Clientes en adaptadores de base de datos

Busca un cliente, selecciónalo y comprueba la localidad y el nombre completo del estado. Reabre y borra la selección. En dbComboBox, Intro mantiene el texto libre; las flechas o hacer clic seleccionan una sugerencia.

El host Asqueel pasa `auxColumns='@state.name'` directamente, sin una aliasColumn de modelo. Asqueel devuelve `_state_name`; `selected__state_name` lo escribe en los datos de la página. Las columnas auxiliares muestran el cliente y el estado con etiquetas de modelo. La misma página Python recibe la `state_name` proyección registrada de SQLAlchemy/Django desde sus ejecutores; esos proveedores conservan su combinación externa nativa y anotación F.

La fuente tiene 3200 clientes. La copia conserva todas las filas y sus 21 columnas físicas. No se añade ninguna política de eliminación lógica ni columna física de nombre de estado. El proveedor de solo lectura devuelve como máximo diez sugerencias.
