# Eventos de borde y controladores

**Prueba esto:** Abre o cierra un cajón y redimensiona una región. Compara los contadores de eventos y las cargas útiles para ver las notificaciones recibidas por los controladores.

Supongamos que deseas un pequeño mensaje de estado cada vez que alguien cierra un panel. No deberías tener que ver el HTML del navegador ni escribir un segundo controlador de clic para el cajón. El contenedor puede anunciar el cambio y tu página puede escuchar.

Esos anuncios son **eventos**. Un **dataController** es una pequeña pieza de lógica de página que se ejecuta cuando llega un evento al que se suscribe. Aquí, los controladores convierten eventos de cajón y divisor en contadores y mensajes legibles.

## Pruébalo

Cierra Filtros y mira **Eventos de visibilidad**. El conteo aumenta y el mensaje dice que la región izquierda está cerrada. Ábrela de nuevo: recibes otro cambio.

Arrastra el separador izquierdo o inferior lentamente, o enfoca uno y usa las teclas de flecha. El panel sigue tu mano inmediatamente, pero **Redimensionamientos completados** cambia cuando terminas de arrastrar. Esto es útil si tu aplicación quiere reaccionar al tamaño final en lugar de cada pequeño movimiento.

Usa **Ocultar Filtros de Datos**. La región desaparece y el informe de visibilidad también se actualiza. Un evento describe un cambio en la interfaz, no solo un clic del ratón particular. Desactívalo para restaurar la visibilidad; la preferencia abierta o cerrada del propio cajón es una configuración separada.

## Lectura de detalles adicionales

El texto estructurado debajo de cada mensaje es la **carga útil**: del evento, los detalles enviados con el anuncio. Para visibilidad, busca la región y si está abierta. Para redimensionar, compara el tamaño anterior con el nuevo. No necesitas memorizar todo el objeto.

## Conectar tu propio controlador

El panel Filtros tiene un nodeId de eventFilters. El subscribe_eventFilters_closable_change parámetro del controlador escucha su anuncio de visibilidad. La otra suscripción se llama eventWorkspace, el contenedor, y splitter_resize, su evento de redimensionamiento completado.

Lee el nombre en tres partes: suscribirse, la identidad del componente y el evento. El controlador recibe los detalles y escribe su resultado en Datos. Los contadores en pantalla se actualizan a través de enlaces normales.

No se cuenta ningún evento solo porque la página comience. Intenta una acción y observa el resultado: se trata de una conversación entre componentes existentes, no de un reemplazo de su comportamiento normal.

**Datos de ejemplo:** `06-border_events_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan ediciones posteriores.
