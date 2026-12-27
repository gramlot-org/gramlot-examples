# Detalles del cliente

Cambia el tipo de cliente, edita los detalles de contacto y vuelve al tipo anterior: su borrador permanece disponible.

## ¿Por qué usar un grouplet aquí?

Un parámetro remoto selecciona los campos del cliente. Los datos de contacto común permanecen compartidos con una vista previa en vivo; cambiar el fragmento no descarta el borrador.

Este es un escenario empresarial editable, con campos completos y una vista previa en vivo. Los mismos mecanismos tipados de Source/Data manejan todas las entradas y actualizaciones. Cada método requerido de `@source` es visible en Code; la página JavaScript es equivalente.

## Pruébalo

Cambia el tipo de cliente, edita los detalles de contacto y vuelve al tipo anterior: su borrador permanece disponible. Edita varios campos y compara la vista previa. Los campos de texto se actualizan mientras escribes. Abre el Inspector para ver las rutas de Data distintas. Recargar la página del navegador restablece el ejemplo; no hay almacenamiento de base de datos en esta lección.

## Referencia heredada

GenroPy `test_grouplets/01_grouplet_basics.py` demuestra editores completos de direcciones y contactos, rutas de valor explícitas y grouplets simultáneos. El caso anidado también utiliza la lección de composición/ámbito relativo de `08_grouplet_edge_cases.py` y
`resources/grouplets/examples/recursive_grouplet.py`. Estos ejemplos usan métodos `@source` explícitos de Gramlot. Esto no implica que se hayan migrado el cargador de recursos anterior o las pestañas recursivas de carga diferida.

## Límite

Los grouplets componen secciones editables. Por sí solos no proporcionan guardado/cancelación de formulario, persistencia de base de datos, asistente o cuadrícula. Los paneles aquí son diseño ordinario y CSS, no implementaciones de GroupletCard o GroupletForm.
