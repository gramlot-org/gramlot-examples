# Grouplets anidados

Edite el contacto del sitio, la dirección y las notas de acceso, luego recargue la sección compuesta sin perder el borrador.

## ¿Por qué usar un grouplet aquí?

El @source externo site_profile compone contact_fields y address_fields en rutas relativas. Una recarga reconstruye esos fragmentos mientras preserva su Data editable.

Este es un escenario empresarial editable, con campos completos y una vista previa en vivo. Los mismos mecanismos Source/Data tipados manejan todas las entradas y actualizaciones. Cada método `@source` requerido de Python es visible en Code; la página JavaScript es equivalente.

## Pruébelo

Edite el contacto del sitio, la dirección y las notas de acceso, luego recargue la sección compuesta sin perder el borrador. Edite varios campos y compare la vista previa. Los campos de texto se actualizan mientras escribe. Abra el Inspector para ver las rutas Data distintas. Recargar la página del navegador restablece la muestra; no hay guardado en base de datos en esta lección.

## Referencia heredada

GenroPy `test_grouplets/01_grouplet_basics.py` demuestra editores de direcciones y contactos completos, rutas de valor explícitas y grouplets simultáneos. El caso anidado también utiliza la lección de composición/ámbito relativo de `08_grouplet_edge_cases.py` y
`resources/grouplets/examples/recursive_grouplet.py`. Estos ejemplos usan métodos `@source` explícitos de Gramlot. Esto no implica que se hayan migrado el cargador de recursos anterior o las pestañas recursivas de carga diferida.

## Límite

Los grouplets componen secciones editables. Por sí solos no proporcionan guardado/cancelación de formularios, persistencia de base de datos, asistente o cuadrícula. Los paneles aquí son diseño ordinario y CSS, no implementaciones de GroupletCard o GroupletForm.
