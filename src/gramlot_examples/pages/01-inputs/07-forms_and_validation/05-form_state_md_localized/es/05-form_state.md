# Estado del formulario

Un formlet organiza campos. `form=True` da a su ámbito Source un ciclo de vida local del formulario. El formulario más cercano posee la línea base y los registros; los enlaces relativos mantienen el bloque reutilizable.

1. Cambiar **Mario** a **Luigi** y salir del campo: **changed**, amarillo.
2. Escribir **Mario** de nuevo: **ok**, verde. No hay cambio neto que guardar.
3. Borrar Nombre o ingresar cantidad **-3**: **error**, rojo. Data actual contiene ese
   valor escrito aunque no pase la validación.
4. Ingresar **-** como Cantidad o **no es una fecha** como Fecha. Source retiene el
   texto sin terminar; Data retiene el último número/fecha escrito. Guardar sigue no disponible.
5. Ingresar código **taken** y salir del campo: Guardar sigue bloqueado durante la
   verificación remota, luego el campo muestra el rechazo. Un código disponible lo borra.
6. **Guardar localmente** acepta la instantánea válida actual. **Restaurar** la restaura
   sin recrear controles. Recargar descarta esta instantánea local.

`this.formState.registers` contiene línea base, cambios, errores, pendientes y borradores Bags en el Source del formulario. Un cambio retiene su valor de línea base, no solo la última pulsación. `formStatus` es un tema autodefinido que lleva un resumen derivado. Este ejemplo proyecta ese resumen en `ui`, fuera `record`, por lo que los cambios de UI no son ediciones de formulario.

Este es un ejemplo de ciclo de vida de GUI, no persistencia de base de datos. Deshacer/rehacer, almacenes de formularios anidados y reconocimiento de guardado del servidor pertenecen a incrementos posteriores.
