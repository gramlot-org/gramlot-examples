# Botones desplegables y menús de comandos

**Prueba esto:** Abre Exportar y elige CSV. Repite con Mayús pulsada: el comando se convierte también en la acción principal. El elemento no disponible no puede ejecutarse.

La superficie principal ejecuta; la flecha abre el menú. Selecciona un comando con Mayús para ejecutarlo y convertirlo en el predeterminado.

**Usos:** componentes de comando integrados, Source, Data y el motor de acción compartida. Sin puntos finales ni base de datos.

<details>
<summary>Más detalle</summary>

`dropDownButton` es un comando dividido: la superficie principal nunca abre su menú. La flecha lo abre; las teclas de flecha, Inicio/Fin y Escape navegan o lo cierran. La selección normal solo ejecuta; Mayús+selección ejecuta y cambia la acción/título predeterminado. `persist=True` requiere un id estable y guarda el código del elemento para esta URL de página en el almacenamiento del navegador. No se almacena nada ejecutable. En táctil, la selección normal ejecuta; configurar un predeterminado actualmente requiere Mayús. Este es un menú plano local, sin menús anidados ni barras de botones.

**Datos de ejemplo:** `03-dropdown_button_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan ediciones posteriores.

</details>
