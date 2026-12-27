# Acciones diferidas

**Prueba esto:** Haz clic varias veces rápidamente en un botón diferido, luego espera. Compara su ejecución agrupada única con la acción inmediata y el reinicio de formulario nativo.

Reinicia un formulario HTML ordinario, luego compara la misma acción Gramlot con y sin demora. Varios clics rápidos se convierten en una ejecución, con el tamaño del grupo mostrado a continuación.

**Usos:** Acciones Source, Data y button/controllers; adiciones de core 0.2.19: `html_button` y button `_delay`. Sin Web Components ni llamadas a endpoint. Las lecciones anteriores mantienen su alcance de versión original.

**Pruébalo:** edita el valor nativo y presiona reinicio nativo. Haz clic en acción inmediata dos veces: Ejecuciones aumenta dos veces. Haz clic en acción diferida tres veces rápidamente: después de 600 ms desde el último clic, Ejecuciones aumenta una vez y Clics muestra 3. Un nuevo grupo comienza nuevamente desde 1. El controller diferido hace lo mismo con un método nombrado. La confirmación diferida abre una pregunta después del grupo; Cancelar no ejecuta la acción.

<details>
<summary>Más detalle</summary>

`html_button` renderiza un nativo `<button>` sin tipo implícito ni mecanismo de clic Gramlot. Aquí `type="reset"` permite al navegador reiniciar un campo sin enlace. Usa `type="button"` para un botón simple que no debe enviar un formulario; los eventos explícitos usan `connect_onclick`. `action`, `ask`, `fire` y `_delay` pertenecen a `button`, no `html_button`.

Los botones inmediatos y diferidos se renderizan como `<button>`. El ejemplo diferido añade solo `_delay=600`; la acción permanece igual. Cada clic reinicia el temporizador. El último evento proporciona modificadores, y la acción diferida lee sus argumentos cuando se ejecuta. `_counter` es el recuento de grupo; un controller anidado lo recibe como `button_counter`. Sin demora, el contador existente cuenta toda la vida útil del botón.

Un contenedor puede definir un valor de `_delay` que heredan sus botones. Si se establece en cero en un botón, este responde de inmediato. El retardo del botón se aplica antes de action, ask, fire y el proveedor anidado. El `_delay` propio del controlador retrasa por separado los eventos de Data y de las suscripciones. Los manejadores explícitos de eventos nativos se ejecutan en cada clic. Quitar el botón o cerrar la página cancela el trabajo pendiente. Los clics inmediatos ya no desactivan el botón durante 200 ms.

**Ejercicio:** cambia solo `_delay` de 600 a 1200. **Resultado:** el último clic pospone la misma acción durante 1,2 segundos; la acción y su lógica de recuento no cambian.

**Datos de ejemplo:** `03-plain_and_delayed_buttons_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de UI; los enlaces manejan ediciones posteriores.

</details>
