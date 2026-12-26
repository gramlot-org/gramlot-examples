# Regiones de borde y divisores

**Prueba esto:** Redimensiona Filtros y Detalles mientras editas el cliente. El centro toma el espacio restante y el resumen sigue los Datos aceptados.

Imagina una pantalla de cliente: filtros a la izquierda, un formulario en el medio y un resumen a la derecha. Quieres que la gente le dé más espacio al formulario sin tener que cerrar su trabajo. Para esto sirve un **borderContainer** te ayuda a construir.

Una *región* es simplemente una de sus áreas: superior, inferior, izquierda, derecha o centro. El centro toma el espacio que queda. No tienes que calcular su ancho tú mismo.

## Pruébalo

Comienza arrastrando la línea fina junto a los filtros. Esta línea es un **divisor**. A medida que los filtros se hacen más anchos, el formulario se vuelve más estrecho. Suéltalo donde te sientas cómodo: has cambiado el diseño, no el formulario.

Ahora ingresa un nombre de cliente de al menos dos caracteres y sal del campo. Mira el resumen. Muestra tu nuevo nombre porque ambos lugares usan el mismo valor almacenado. En Gramlot, estos valores compartidos se llaman **Data**.

Para un contraste útil, ingresa solo una letra. El campo reporta que el nombre es demasiado corto, mientras que el resumen mantiene el último nombre aceptado. Redimensiona el panel nuevamente: incluso la edición inacabada e inválida permanece en el campo. Mover un separador no reconstruye el editor.

## Cómo construirías esto

Primero crea un borderContainer. Añade un contentPane para cada región que necesites. Para un panel a la izquierda, establece región a izquierda, elige un ancho inicial y habilita divisor. Añade otro panel con región establecida en centro para el formulario principal. Ese es el diseño: no se necesita fórmula de redimensionamiento para el centro.

Los tamaños mínimo y máximo mantienen un panel útil cuando alguien arrastra demasiado lejos. Un usuario de teclado puede enfocar un divisor y usar sus teclas de flecha.

## Llévate una idea contigo

Un contenedor organiza el espacio; los campos continúan siendo propietarios de su estado de edición. Usa **Código** cuando quieras encontrar las declaraciones de región, luego vuelve al ejemplo e intenta un ancho diferente. Luego, **Bordes anidados** muestra cómo un área puede contener un diseño propio.

**Datos de ejemplo:** `01-border_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan ediciones posteriores.
