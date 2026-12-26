# Bordes anidados y diseños de diseño

**Prueba esto:** Redimensiona una región externa y luego una región dentro del editor. Cada borderContainer gestiona su diseño de forma independiente.

Una aplicación completa y uno de sus editores rara vez necesitan el mismo diseño. La aplicación puede necesitar navegación y un encabezado; el editor puede necesitar sus propias herramientas y salida. Puedes darle a cada uno su propio **borderContainer**, colocando el contenedor del editor en el centro del contenedor de la aplicación.

Piénsalo como habitaciones dentro de una casa: cambiar la disposición de una habitación no requiere reconstruir la casa.

## Pruébalo

Busca los campos de cliente y nota e ingresa algo que reconocerás. Ahora cambia **Diseño externo** de Headline a Sidebar. Mira las esquinas: Headline da al encabezado el ancho completo, mientras que Sidebar permite que la región lateral se extienda a lo largo de la altura. Tu texto permanece en el editor.

Luego, arrastra el separador encima del área de salida interna. Solo ese diseño interno cambia. El encabezado externo y la navegación aún pertenecen al contenedor externo.

Cerrar **Side** usando su pequeña manija, luego abrelo de nuevo. Este cajón en particular tiene un ancho fijo: puedes abrirlo y cerrarlo, pero no es un divisor redimensionable. Un cajón y un divisor son dos opciones independientes.

## Cómo encajan las piezas

Cada contenedor organiza sus hijos directos. Un hijo puede ser un contentPane ordinario que contenga campos, u otro borderContainer que contenga más regiones. El contenedor interno solo necesita conocer sus propios hijos.

El selector de diseño escribe un valor de Data compartido. El contenedor externo lee ese valor a través de un **binding**, una conexión que actualiza un atributo cuando su Data cambia. Cambiar el diseño reorganiza la pantalla existente; no crea un nuevo formulario de cliente.

## Cuándo esto es útil

Usa el anidamiento cuando una sección necesita sus propias reglas de diseño. Evita agregar otro contenedor solo para agregar espaciado: el relleno es suficiente para eso. La siguiente lección combina diseños anidados con bordes redondeados y ventanas emergentes.

**Datos de ejemplo:** `02-nested_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los bindings manejan ediciones posteriores.
