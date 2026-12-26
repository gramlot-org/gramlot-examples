# Datos y enlaces

## Pruébalo

Escribe en el campo de texto: el párrafo cambia inmediatamente. Pasa el cursor sobre el párrafo para ver el mismo texto como información sobre herramientas. Mueve el control deslizante: el párrafo se desvanece sin cambiar su texto. El mensaje utiliza texto de 48 px para que el cambio de opacidad sea fácil de ver.

## Por qué estas líneas

`default` inicializa la entrada vinculada en el **Almacén de datos**, una Bag, cuando aún no tiene valor; se conserva un valor existente:
`message` contiene texto y `opacity` contiene un número. Data es el estado actual de la página; es independiente de las declaraciones que describen su interfaz.

`^message` conecta una declaración a la `message` entrada. En la entrada HTML,
`value` lee esa entrada y los cambios del usuario se escriben de vuelta en ella. `live=True` en Python (`live: true` en JavaScript) escribe mientras se escribe o se arrastra, en lugar de esperar El evento de cambio del control.

La segunda entrada es también HTML ordinario: `type="range"` lo hace un control deslizante.
`min`, `max` y `step` son atributos fijos que definen su rango. Su `value`
está conectado a `opacity`; por lo tanto, mover el control deslizante actualiza esa entrada Data.
`lbl` proporciona cada etiqueta visible y la asocia automáticamente con su entrada. No es necesario repetir la etiqueta en un atributo ARIA.

`root.p("^message", ...)` conecta el **contenido** del párrafo a Data. Su `title="^message"` conecta un **atributo HTML** a la misma entrada. Su `opacity="^opacity"` conecta un **atributo de estilo** a la entrada del control deslizante. Un mecanismo de enlace funciona para valores, contenido y atributos; no se necesita manipulador de eventos ni redibujado manual. El control deslizante se detiene en 0.2 para que el texto permanezca visible.

## Inspecciona el interior con Inspector

Con este ejemplo abierto, elige **Inspector** en el carril de la galería. En **Data**, busca `message` y `opacity`; luego escribe y arrastra de nuevo: sus valores cambian con los controles. En **Source**, busca los dos `input` nodos y el `p`
nodo. Inspecciona el valor y los atributos del párrafo: contienen los `^`
enlaces declarados en el código.

Source describe lo que contiene la página y cómo está conectado. Data contiene lo que esas conexiones leen actualmente. Esta distinción también se aplica a los componentes Gramlot introducidos después de Fundamentals.
