# Creador de colores reutilizable

**Prueba esto:** Abre la paleta, selecciona Fondo, Texto u Sombra y mueve un regulador. Aleatorio solo cambia el bloque seleccionado; los tres editores usan el mismo método bajo rutas de datos diferentes.

Este es un ejemplo de aprendizaje de bloques Source reutilizables.

Abre la paleta flotante con el icono de paleta junto al título. Selecciona un bloque haciendo clic dentro de él o enfocando uno de sus reguladores; su fondo se resalta. La ventana flotante no es modal y se puede mover. Ciérrala y reabre para conservar los colores.

Mueve **Rojo**, **Verde** o **Azul** en un panel. Su muestra, valor RGB numérico y parte del póster se actualizan inmediatamente. Los otros dos paneles conservan sus valores. La paleta tiene **un botón Aleatorio**. Asigna tres enteros aleatorios de 0 a 255 solo al bloque seleccionado. Fondo se selecciona inicialmente usando un valor predeterminado de Data. La selección pertenece a la paleta; el ayudante RGB reutilizable no sabe qué bloque está seleccionado y aún usa solo su propia ruta de datos relativa.

Prueba los reguladores también con el teclado: enfoca un regulador y usa las teclas de flecha.

## Qué notar

Los nueve reguladores se crean con dos bucles, no nueve declaraciones copiadas.
`palette()` llama `color_rgb()` en tres secciones con rutas de datos relativas diferentes:
`.background`, `.ink` y `.shadow`, debajo de `maker` del contexto de la página. El `^.red`, `^.green`, `^.blue` y `.rgb` del método permanecen sin cambios.

`color_rgb()` define una fórmula local; sus tres instancias calculan independientemente.
`preview()` se vincula a sus resultados. Una acción de botón corta usa el contexto seleccionado para escribir valores de canal aleatorios. No hay actualizaciones manuales del DOM, RPC ni Lógica personalizada del navegador. Los colores iniciales son valores predeterminados de interfaz en los reguladores. Recargar los restaura; este ejemplo no guarda una paleta.

## Lee el código en este orden

1. **principal**: abre la paleta y compone el ejemplo.
2. **paleta**: crea tres contextos, rastrea la selección y aleatoriza la seleccionada.
3. **color_rgb / colorRgb**: itera sobre canales y calcula el valor RGB local.
4. **vista previa**: consume los tres resultados en estilos de fondo, texto y sombra.

La hoja de estilos complementaria gestiona la disposición, tipografía y presentación adaptable; no contiene comportamiento de aplicación. Los controles se encuentran en una paleta flotante separada, dejando visible la vista previa principal. Los temas de galería claro y oscuro proporcionan estilo a los controles circundantes; los colores del póster elegidos son propios y pueden producir intencionadamente un contraste deficiente.

## Reutilizarlo en un proyecto

Consulta la [guía de composición](README.md) para `from mywidgets import color_rgb`. Extrae el método en una función que acepte un nodo Source primario, sin `self`. Un primario diferente `datapath` traslada todos sus enlaces locales. Pasar el mismo contexto a dos instancias hace que ambas editen los mismos datos.

La misma regla se aplica a bloques más grandes: un formulario de dirección de cliente, un panel de filtros o una tarjeta de resumen pueden ser una función antes de necesitar convertirse en un componente nuevo.
