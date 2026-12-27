# Variables CSS del tema

Usa la búsqueda de la barra de herramientas para filtrar por ruta o valor de variable. Expande un grupo coincidente para ver el nombre completo de la propiedad CSS y el valor calculado en la raíz de la página. Cambiar el tema de la Galería o esquema de color actualiza los valores mientras se preservan los grupos expandidos.

**Declaraciones con ámbito** enumera propiedades sin valor calculado en la raíz de la página. Sus ramas identifican la hoja de estilos, las reglas CSS envolventes y el selector. El valor en esa rama es la declaración CSS.

El catálogo de variables proporciona las rutas de grupo. El manifiesto de metadatos complementario proporciona títulos, iconos y colores de título. Por ejemplo, la rama con identificador `Material` aparece como **Material Design**. Expande **Sistema → Colores del sistema → Principal** para ver un título coloreado según el tema actual.

Haz doble clic en una celda **Valor** , o enfócala y presiona **F2**. El tipo de manifiesto selecciona un selector de color para colores hexadecimales de seis dígitos, un control deslizante para opacidad numérica, una lista para opciones declaradas, sugerencias de unidades para medidas simples y un campo de texto para expresiones CSS. Presiona Enter para confirmar una edición de texto. La vista previa actualiza la raíz de la página o la declaración con ámbito individual. Recarga para restaurar los valores originales del tema.

La página usa el estándar `cssVariableEditor` de **Gramlot → systools**. Omite `variables` para todo el tema, pasa `variables=["--gramlot-border-width"]` solo para el ancho del borde, o vincula `variables="^.names"` a una lista. Una lista vacía no muestra filas.
