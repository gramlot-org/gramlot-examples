# Calcular una estimación de habitación

**Pruébalo:** Cambia la habitación, huéspedes y noches. Sigue la tarifa, subtotal, descuento, total y depósito; Preparar resumen captura una instantánea al hacer clic.

Elige Clásica o Superior, 1–4 huéspedes y 1–30 noches. Se incluyen dos huéspedes; cada huésped adicional cuesta €25 por noche. Las tarifas ilustrativas son €90 y €140.

Siete declaraciones dataFormula explícitas forman la cadena:

1. La elección de habitación determina la tarifa base de la habitación.
2. Los huéspedes determinan el suplemento por huésped adicional.
3. Tarifa + suplemento da el precio nocturno.
4. Precio nocturno × noches da el subtotal de la estancia.
5. Siete o más noches generan el 10% del subtotal como descuento.
6. Subtotal − descuento da el total.
7. El 30% del total, redondeado a euros completos, da el depósito.

Para Superior, tres huéspedes y siete noches, el precio nocturno es €165, subtotal €1.155, descuento €115,50, total €1.039,50 y depósito €312. Seis noches eliminan el descuento: total €990 y depósito €297.

Las reglas requeridas, mínimas y máximas mantienen los borradores rechazados fuera de los datos aceptados. Prueba cinco huéspedes o 31 noches: el borrador permanece visible y el cálculo retiene los valores aceptados anteriores. Corrige el campo para reanudar las actualizaciones.

Preparar resumen lee el total actual con `=.total` y almacena una instantánea. Las entradas de fórmula usan `^` y reaccionan a cambios; el resumen cambia solo al hacer clic. Este ejemplo no reserva habitaciones ni procesa pagos.

La página Python mantiene los campos, la cadena de cálculo y la acción de instantánea juntos. La configuración del host habilitada para CSS y colecciones emparejadas son separadas. Las expresiones cortas del navegador son visibles en las declaraciones Python.

Prueba tres ediciones independientes, comenzando con Clásica / dos huéspedes / tres noches:

- Huéspedes `validate_max=4` → `6`: cinco huéspedes producen total €495 y depósito €149.
- Descuento `nights >= 7` → `nights >= 5`: cinco noches producen total €405 y depósito €122.
- Suplemento `* 25` → `* 15`: tres huéspedes producen total €315 y depósito €95.

Las copias descargables cambian una regla cada una; el texto explicativo se actualiza también donde repite esa regla. Restaura la línea base antes de cada edición independiente.

La cualificación del navegador Python en Chromium y WebKit cubre la selección, los siete resultados, el límite de siete/seis noches, borradores inválidos/vacíos, corrección, instantáneas de clics, las tres copias editadas y el desbordamiento móvil. JavaScript se prueba por separado con smoke-test; no es un sustituto de las comprobaciones del navegador Python.

## Inspeccionar, editar Python, recargar

Abra el inspector de galería, seleccione Data → estimate y siga subtotal, discount, total y deposit mientras cambia las noches. Para Classic / dos huéspedes / cinco noches, la regla original da 450 / 0 / 450 / 135. Cambie `nights >= 7` a `nights >= 5` en Python, guarde, deje que el servidor de desarrollo recargue, luego recargue la página e ingrese cinco noches nuevamente. Los nuevos resultados son 450 / 45 / 405 / 122. El inspector sigue Data; no ejecuta una fórmula editada en Source activo. El contrato de activación existente no cambia.

**Datos de ejemplo:** `02-room_estimate_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los bindings manejan ediciones posteriores.
