# Explora componentes con gramlotCatalog

Presiona el icono de paleta para abrir el catálogo. Mueve la ventana por su barra de título o redimensiónala desde una esquina. Ciérrala y presiona la paleta nuevamente para reabrirla.

En **Gramlot**, cambia **Variant** de **Default** a **primary**. El botón cambia y el fragmento de Python obtiene `variant="primary"`. Elige **Default** nuevamente para eliminar ese argumento.

Busca `horizontalSlider` y selecciónalo. El catálogo crea una vista previa en vivo para componentes con una muestra autocontenida. Para otras entradas, usa la declaración para ver qué parámetros necesita el componente.

Selecciona un widget para inspeccionar sus **variables CSS** y sus valores en el tema actual.

En **Icons**, abre **base → formatting** para comparar los dibujos Regular y Fill de `align-left`, o busca un icono por nombre. Usa **Icon size (px)** en la barra de herramientas para redimensionar ambas vistas previas. El **Options** cajón te permite ajustar el glifo y su caja para Normal, Hover, Selected y Checked. Un administrador del sitio puede guardar la selección de icono opcional para el sitio y el ajuste de estilo para el tema actual.

## Elige el componente inicial

El botón establece `.open` a true. La ventana flotante se vincula a ese valor y lo borra cuando cierras la ventana. Su centro contiene el catálogo con `datapath=".catalog"`. Un único `dataSetter` en ese nodo Source establece `.components.selectedPath` a `buttons.button` cuando se abre el ejemplo.

Establece `.selectedPage` a `icons` para abrir la cuadrícula de iconos o `gramlot` para volver al árbol de widgets. Usa `html` y `svg` para sus árboles de elementos.
