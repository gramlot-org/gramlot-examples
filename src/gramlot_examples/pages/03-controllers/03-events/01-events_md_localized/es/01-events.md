# Manejar eventos del navegador y de componentes

**Prueba esto:** Haz clic en una etiqueta, escribe en el campo y mueve el puntero sobre el área. Los valores visibles muestran qué evento llegó a cada nodo Source declarante.

Los elementos declaran cómo responden a eventos del navegador. Aprendes dónde se maneja un evento y cómo el nodo Source declarante actualiza Data.

**Usos:** Data y manejadores de eventos en línea. Los grupos de eventos nombrados necesitan el host de recursos Kajenn separado.

<details>
<summary>Más detalles</summary>

**Objetivo:** Seguir un evento declarado hasta el nodo declarante y su escritura en Data.

**Antes de esta lección:** [c02 · Controlador](../01-logic/02-controller.md), [c06 · Controlador de botón](../02-actions/01-button_controller.md).

## Lee la página

`connect_onclick` declara un escuchador propiedad del nodo Source. En línea `this` es el nodo declarante, mientras que `event.target` puede ser un descendiente. La sección registra el ID de la etiqueta pulsada; la escritura registra la longitud y la última tecla; el desplazamiento escribe una clase.

El propio `event.target.value.length` se usa solo para explicar la carga de ese evento, no para extraer controles no relacionados ni crear un estado de formulario paralelo. El estado normal de campo de aplicación usa un `value` binding como en b04.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los bindings, acciones y cualquier Logic se ejecutan en el navegador; Python no ejecuta cadenas de Python que contienen JavaScript.

## Pruébalo y predice el resultado

1. Haz clic en verde: la pantalla de la sección muestra `chip-green`, porque el hijo fue el objetivo del evento.
2. Escribe «cat»: la longitud se convierte en 3 y la última tecla refleja tu última pulsación de tecla.
3. Muévete dentro/fuera del cuadro: su clase cambia y luego vuelve a card.

## Cámbialo y verifica

Añade `connect_onfocus="this.SET('.key', 'focused')"` a la entrada, recarga y enfócala antes de escribir.

**Respuesta:** La última tecla primero muestra enfocada; escribir luego la reemplaza con la tecla del evento del teclado. El mismo contexto Source resuelve `.key`.

## El mismo ejemplo en diferentes etapas

Para la mayoría de ediciones de campo, el `value` pointer de b04 reemplaza un manejador de entrada a Data creado por el autor. Esta lección de evento sigue siendo útil cuando la carga del evento en sí importa. Ambos son mecanismos 0.2.0, no hitos de lanzamiento separados.

## Límites y próximo paso

Eliminar un nodo elimina sus escuchadores. Los manejadores nombrados requieren un `group.method` de `js_requires`; un método Logic raíz usado por `func` no es un sustituto. La galería común no tiene host de recursos; la lección de grupo nombrado pertenece a genro-kajenn. El código en línea necesita el perfil CSP permisivo.

Continúa con [c08 · Historia de extremo a extremo](../04-complete_examples/01-end_to_end.md). Véase también [guía de enlace de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-075) explica el contrato completo.

**Datos de ejemplo:** `01-events_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan las ediciones posteriores.

</details>
