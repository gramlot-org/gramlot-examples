# Editores de dirección independientes

Editar la dirección de entrega de un pedido mientras su dirección de facturación permanece sin cambios.

## ¿Por qué usar un grouplet aquí?

Un @source address_fields method construye dos editores completos bajo rutas order.billing y order.shipping separadas. Los previsualizadores de enrutamiento siguen los Data sin llamadas RPC adicionales.

Este es un escenario empresarial editable, con campos completos y una vista previa en vivo. Los mismos mecanismos Source/Data tipados manejan todas las entradas y actualizaciones. Cada `@source` method requerido es visible en Code; la página JavaScript es equivalente.

## Pruébalo

Editar la dirección de entrega de un pedido mientras su dirección de facturación permanece sin cambios. Editar varios campos y comparar la vista previa. Los campos de texto se actualizan mientras escribes. Abre el Inspector para ver las rutas Data distintas. Al recargar la página del navegador se restablece la muestra; no hay almacenamiento en base de datos en esta lección.

## Referencia heredada

GenroPy `test_grouplets/01_grouplet_basics.py` demuestra editores de dirección y contacto completos, rutas de valor explícitas y grouplets simultáneos. El caso anidado también utiliza la lección composition/relative-scope de `08_grouplet_edge_cases.py` y
`resources/grouplets/examples/recursive_grouplet.py`. Estos ejemplos usan métodos `@source` explícitos de Gramlot. Esto no implica que se hayan migrado el cargador de recursos anterior o las pestañas recursivas de carga diferida.

## Límite

Los Grouplets componen secciones editables. No suministran por sí solos guardado/cancelación de formulario, persistencia de base de datos, asistente o cuadrícula. Los paneles aquí son diseño ordinario y CSS, no implementaciones de GroupletCard o GroupletForm.
