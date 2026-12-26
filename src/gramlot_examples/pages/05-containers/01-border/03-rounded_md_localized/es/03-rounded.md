# Bordes redondeados y ventanas emergentes

**Prueba esto:** Cambia el radio de las esquinas y luego abre un calendario o una ventana emergente de opciones. Compara los bordes del contenedor anidado y los controles dentro de él.

Las esquinas redondeadas pueden hacer que un espacio de trabajo se sienta más suave, pero nunca deben interferir con un calendario, una lista de opciones o un mensaje de error útil. Este ejemplo te permite probar esas cosas juntas.

El diseño externo y el diseño dentro de él comparten una configuración de radio de esquina. Verás que ambos responden a un control.

## Pruébalo

Mover **Radio de esquina** lentamente de cero a 48. En cero las esquinas son cuadradas. A medida que aumenta el valor, observa también los límites internos y el contorno exterior. La página está modificando un diseño existente, no cargando otra versión de él.

Abre el calendario de citas y luego abre la lista de Entregas. Prueba esto con un radio de esquina generoso y con un editor estrecho. Una ventana emergente debe seguir siendo usable incluso cuando el campo está cerca de un borde redondeado.

Introduce un nombre de una letra. El mensaje de error flota junto al campo inválido en lugar de empujar hacia abajo los campos siguientes. Puedes seguir leyendo el formulario sin perder tu lugar.

Finalmente, cambia el tamaño de una región o cierra un cajón y vuelve a abrirlo. Tus ediciones deberían seguir estando ahí.

## Por qué un deslizador cambia ambos diseños

Ambos contenedores leen el mismo valor de Datos para su atributo redondeado. Esto es un binding: en lugar de asignar un radio una sola vez, le dices al contenedor dónde leerlo. Cuando el deslizador cambia ese valor, ambos contenedores se actualizan.

El fondo redondeado y la ventana emergente tienen trabajos diferentes. El fondo permanece dentro de la forma del panel. El calendario y la ventana emergente de opciones pueden aparecer encima de él, por lo que el borde redondeado no corta las opciones.

## Tu próximo experimento

Prueba los temas Blueprint y Pillow desde Configuración. La presentación cambia, pero el diseño y los valores que ingresaste permanecen igual. Luego visita **Cajones** para explorar cómo un panel puede apartarse de tu camino sin descartar tu trabajo.

**Datos de ejemplo:** `03-rounded_data.tytx` suministra el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los bindings manejan las ediciones posteriores.
