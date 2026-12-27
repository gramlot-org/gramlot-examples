# Cambiar páginas en una pila única

**Prueba esto:** Utiliza el deslizador encima de la pila para visitar una demostración, editarla y volver más tarde. Hay una pila central; una página visitada conserva su estado.

Un **stackContainer** contiene varios paneles pero muestra solo uno a la vez. A diferencia de un tabContainer, no añade pestañas. Aquí un deslizador se sitúa encima de una pila central: cada demostración tiene un iframe y un conjunto de Data, sin miniatura separada.

## Pruébalo

Mueve el deslizador y detente en una demostración. Después de 350 milisegundos, la vista central y su título cambian a esa demostración. Mientras lo mueves, la demostración anterior sigue visible.

Desliza rápidamente sobre varias entradas. Solo se carga la opción en la que te detienes; las demostraciones omitidas no se inician en segundo plano.

Elige una demostración con un campo de texto. Escribe algo, visita otra demostración y luego vuelve. Tu edición sigue ahí: la pila ocultó la página sin recargarla. El deslizador permanece encima de la demostración de ancho completo también en pantallas estrechas.

## Una pila, una instancia por demostración

La región superior del borderContainer contiene el título y el deslizador. Su centro contiene el único stackContainer. Cada panel declara su iframe con la URL proporcionada por el host. Gramlot espera hasta que el panel aparece por primera vez antes de asignar la URL al navegador. El carrusel se excluye a sí mismo para evitar anidamiento recursivo.

Cada iframe declara `src_wrapper="data"` para cargar los Data iniciales del ejemplo sin las pestañas de la galería. El valor por defecto `lazy=True` mantiene los paneles no visitados inactivos.

Los paneles visitados permanecen montados para que sus Data y ediciones sobrevivan a los cambios de selección. Solo un panel es visible; visitar otra demostración no crea una segunda copia de una existente.

## Cómo funciona la pausa

El deslizador escribe `.panel`, con valor por defecto cero. Un dataController observa ese índice con `_delay=350`, busca la clave y el título, luego actualiza `.active` y `.activeCaption`La pila vincula `selectedPage` a `.active`.

Esto es **debouncing**: esperar hasta que el usuario se detenga y luego actuar sobre su elección final. Mantiene la página actual visible mientras el deslizador se mueve y evita cargar demostraciones que el usuario simplemente pasa.

## Selección inicial

Dos asignadores de datos seleccionan la primera demostración y su título. El deslizador comienza en cero. Cada lección posee sus propios Data y el iframe gestiona su primera carga.
