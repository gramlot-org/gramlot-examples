# Mantén un borrador mientras exploras la configuración

1. Abre **Configuración** con el engranaje justo antes de **Detalles**. En **General**, reemplaza Alex con tu nombre de visualización.
2. Expande **Conexiones** y elige **Proxy**. Ingresa `proxy.example.org`. Con el teclado, enfoca Conexiones, presiona Flecha Derecha para expandirlo, Flecha Derecha de nuevo para alcanzar Proxy, luego Ingresa.
3. Vuelve a **General**. Tu nombre sigue ahí. Establece un modelo en **LLM** y una rama en **Repository**. Cierra Configuración y abre **Detalles** para ver el host proxy junto al perfil actualizado.
4. Arrastra el divisor para redimensionar el árbol. Expande **Appearance** y selecciona **Theme**, **Style** o **Widgets**. Estrecha la ventana y la navegación se mueve encima del editor.
5. Abre **Detalles**. Cambia de **Connection** a **Branch** para ver un OptionsPane genérico con navegación independiente.

## Cómo funciona la selección

Cada llamada a `section(path, title)` añade una entrada de árbol y devuelve un panel de contenido. Declara `connections` antes de `connections.proxy`. El árbol escribe la ruta seleccionada en `.selectedPath`. La pila la lee como `selectedPage` y muestra el panel coincidente. Los editores ocultos permanecen montados. La vista previa lee los mismos bindings relativos que las entradas.

IndexPage pasa un **SettingsPane** al método de configuración de la página. Declara solo las secciones específicas de tu aplicación. Gramlot añade **Appearance** al final, incluyendo el heredado **Tema**, **Estilo** y **Widgets** subsecciones secundarias. Llamar al método de configuración principal o añadir Appearance por ti mismo duplicaría ese trabajo.

**Detalles** utiliza un **OptionsPane** directamente. Muestra solo las secciones que declaras. Su propio `connectionPreview` datapath mantiene la selección independiente de Settings. Los campos de solo lectura utilizan punteros absolutos como `^index.proxy` para seguir ediciones en el espacio de trabajo.

El perfil de ejemplo reside en Data de página. No realiza solicitudes de repositorio ni de modelo. Una aplicación proporciona su propia operación de guardado y mantiene las credenciales en el servidor.
