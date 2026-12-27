<a id="ge-grid-10"></a>
# Edición · borradores y validación

Una FrameGrid muestra 1000 filas residentes cuyos valores son Bags. Comparte una sesión de formulario con la entrada de nombre de lote. Los controles del tema de galería se aplican normalmente.

1. Haz doble clic en Cantidad y escribe `-` sin completar el número. Desplázate
   y vuelve, luego reabre la celda: el borrador sobrevive a la eliminación del editor.
2. Presiona Intro `-3` y confirma con Intro. El valor escrito inválido permanece en los Datos de trabajo
   y la sesión bloquea la aceptación. El desplazamiento no borra el error. Usa `3`
   para corregirlo.
3. Escribe `taken` en Referencia y confirma. El extremo de validación de solo lectura espera
   1,5 segundos antes de rechazar la referencia. Desplázate durante la espera: pendiente
   se convierte en error incluso sin un editor. Reabrir no repite la solicitud.
   Presiona Intro `available` y espera a que se complete la comprobación.
4. Aceptar localmente establece una nueva instantánea local. Restaurar devuelve todos los campos
   y filas a esa instantánea. No se realiza ninguna guardada en la base de datos.

El estado de la sesión se muestra encima de la cuadrícula. Los borradores incompletos, comprobaciones pendientes y errores bloquean la aceptación local. La descripción y el nombre del lote son obligatorios. Las notas tienen alturas naturales variables hasta un límite de contenido de 96px y utilizan el editor multilínea ordinario. Los Datos, las entradas de Source, las reglas de validación y el estado de edición utilizan el núcleo compartido; no hay desplazamiento, entrada o maquinaria de estado de validación específica de la aplicación.


Los botones Errores y Cambios leen esta misma sesión. Cambios enumera los valores original → actual pendientes, incluido el nombre del lote; no es un historial cronológico. Selecciona una entrada para revelar su celda o enfocar su entrada de formulario. Las filas filtradas no se revelan silenciosamente al cambiar el filtro. Los informes se actualizan cuando se completan comprobaciones asincrónicas incluso mientras sus editores están desmontados.

En un editor de una sola línea, Arriba/Abajo se mueve a la misma columna en la fila visible anterior/siguiente, manteniendo borradores y errores en la sesión. Izquierda/Derecha mueve el cursor dentro del texto; sin selección, Izquierda al principio abre la celda anterior editable y Derecha al final abre la siguiente, incluyendo campos completados. Las flechas Mayús/Ctrl/Alt/Meta conservan el comportamiento del editor. Tab/Mayús+Tab cambia celdas editables. Las notas y los controles de opción/fecha/hora conservan su propio comportamiento de flecha. Intenta dejar una cantidad inválida con Abajo, desplazándote lejos y volviendo a través de la lista de Errores.


La primera fila tiene una nota de entrega de doce líneas. Su columna declara
`white_space='pre-wrap', max_height='96px', edit=dict(tag='textBoxArea')`. Desplázate dentro de Notas antes de abrirla, luego haz doble clic y desplázate dentro del área de texto: ambos usan el máximo de 96px, mientras preservan el texto completo. Haz la fila más alta con su controlador de redimensionamiento de encabezado de fila: la nota/editor limitado permanece a 96px de altura. Otras filas mantienen su altura natural. Este es el comportamiento de columna central, no CSS específico de página ni cableado de evento input/scroll.


Verificación completa: **Prueba celda sin abrir** coloca una cantidad negativa en la fila 801 sin abrirla. Haz clic **Aceptar localmente**: la validación cubre las 1.000 filas, reporta esa celda y rechaza la aceptación. Selecciona el error para abrir y corregir la celda, luego confirma de nuevo. El filtro de cuadrícula normal no reduce la cobertura de validación.

El controlador de Lógica nombrado espera `formState.validate()` antes `accept()`. Las comprobaciones utilizan la sesión compartida y las políticas de entrada declaradas; no se construye ningún editor para celdas sin abrir. El punto final de demostración retrasa el valor reservado `taken` por 1,5 segundos; otros valores se devuelven inmediatamente para que un escaneo completo siga siendo práctico. Se comprueban todas las filas aplicables de forma remota; esto no es una caché de resultados ni una guardación de BD.
