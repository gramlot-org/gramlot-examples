# Acciones de fila de árbol

Seleccionar **Notas**, luego mueve el puntero a **Lista de verificación** sin hacer clic en su título. El árbol mueve su barra de acciones compartidas a Lista de verificación. Presiona su botón de marca de verificación. La ruta afectada se convierte en `checklist`, mientras que la ruta seleccionada permanece
`notes`. La barra también sigue la fila enfocada al navegar con el teclado.

Mover a **Archivo**. Su `actionMode` atributo oculta el botón inspeccionar, mientras que **Más**
permanece disponible. Abre el menú desplegable y elige **Registrar ruta de fila**. El informe ahora muestra `archive` y sigue mostrando `notes` como la selección.

Con el teclado, presiona Tab para entrar en el árbol y usa Arriba o Abajo para enfocar una fila. Presiona Tab para llegar a sus acciones disponibles, luego Intro para activar una.

El árbol acepta un `rowActions` hijo. Aquí contiene un botón y un menú desplegable. El método nombrado `actionState` recibe `{item, path, action, state}`
para cada control con un `rowAction` código y devuelve `{hidden, icon, title}`
de forma sincrónica. El controlador de acción y menú reciben la `item` y
`path` de la barra. Su único efecto es actualizar el informe de la página.
