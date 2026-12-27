# Anotaciones de imagen

> **Qué aprenderás**
>
> Anota una imagen con una `drawingPane`. El componente proporciona su barra de herramientas
> y escribe las formas editables directamente en una Data Bag.

## Pruébalo

Elige **Flecha**, **Dibujar** o **Círculo** y arrastra en el plano. Elige **Texto**,
haz clic en la imagen, escribe una nota y presiona Intro. Escape cancela la edición de texto. Usa **Seleccionar** para mover una anotación; haz doble clic en una nota de texto para editarla.
**Color** y **Tamaño de trazo** cambian la anotación seleccionada y los trazos posteriores.
**Eliminar** elimina la anotación seleccionada.

Abre Inspector e inspecciona `drawing.annotations` en Data mientras dibujas o mueves una anotación. La imagen permanece sin cambios: las anotaciones son una superposición separada. Puedes desprender Ejemplo, Explicación y Código para compararlos lado a lado; al cerrar un panel desprendido lo devuelve a su pestaña.

## El código esencial

`datapath="drawing"` le da al ejemplo su propia área Data. La ruta relativa
`.annotations` pertenece a esa área. El complemento `06-drawing_data.tytx`
lo inicializa como un **Bag**, vacío cargado por la galería antes de que se ejecute la página.
`drawingPane` edita el Bag original; la página no necesita código de inicialización.

`image=IMAGE` proporciona un pequeño plano de planta SVG independiente, por lo que este ejemplo no necesita servidor de imágenes. Reemplaza esa constante con tu propia URL de imagen.
`annotations="^.annotations"` vincula el componente al Bag original. El componente proporciona sus herramientas; la página no implementa eventos de dibujo ni duplica la barra de herramientas. `height="480px"` reserva un área de edición utilizable.

## Qué contiene la Bag

Cada anotación es una Bag hijo con tipo, coordenadas, color y ancho de trazo. Las flechas almacenan sus dos puntos finales; los círculos almacenan un centro y radio; los trazos a mano alzada almacenan una lista de puntos; las anotaciones de texto almacenan su texto y posición. Las coordenadas hacen referencia a las dimensiones de la imagen original, por lo que cambiar el tamaño de la vista no cambia la geometría guardada. Editar o eliminar una forma actualiza esta Bag.

Este ejemplo mantiene anotaciones **solo en Data de la página actual**. No carga la imagen, fusiona anotaciones en ella ni guarda en un servidor. Recargar la página comienza con una Bag vacía. La persistencia del servidor es un paso separado.
