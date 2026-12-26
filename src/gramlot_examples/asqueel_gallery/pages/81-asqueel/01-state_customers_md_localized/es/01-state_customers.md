# Estado y cliente

Cambiar Estado después de elegir un Cliente. Una condición dura retiene la selección anterior con un error; una condición débil es una preferencia. Los parámetros son enlaces de datos reactivos. Cambiar la etiqueta Estado entre Nombre completo y Código: caption_field actualiza la etiqueta mientras retiene la clave seleccionada.

**Texto libre o cliente** es un `dbComboBox`: su valor es el texto en sí. Intro mantiene el texto libre; las flechas o un clic eligen una sugerencia de la misma tabla de clientes, y `selected_suburb` copia la localidad de ese cliente en Data.

El host proporciona un servicio de selector Asqueel de solo lectura para la base de datos PostgreSQL de Invoice. Los dos `dbSelect` controles y el `dbComboBox` llaman al mismo `dbSelect` endpoint. Sus valores seleccionados y títulos pertenecen a la rama `selection` Data de esta página.
