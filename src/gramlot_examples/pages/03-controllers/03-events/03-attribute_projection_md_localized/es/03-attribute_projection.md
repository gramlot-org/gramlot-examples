# Atributos del proyecto y vista previa HTML

**Prueba esto:** Edita el valor vinculado y compara su texto, atributos y vista previa HTML. La vista previa está en zona de pruebas y no ejecuta scripts.

Un nombre aparece en un saludo y una información sobre herramientas con formato diferente. Aprende cómo las plantillas y máscaras reutilizan un valor vinculado sin copiar texto. El posterior **0.2.3** apartado obtiene una vista previa de HTML en un marco de zona de pruebas separado.

**Utiliza:** Vinculación de datos, plantillas de puntero explícitas y máscaras de texto; Data en zona de pruebas `srcdoc` solo en la parte posterior (0.2.3).

<details>
<summary>Más detalle</summary>

**Objetivo:** Reutiliza un valor Data en texto y atributos, luego distingue el texto de un documento HTML en zona de pruebas.

**Antes de esta lección:** [b01 · Punteros](../../02-binding/01-paths_and_updates/01-pointers.md), [b06 · Estilo y visibilidad](../../02-binding/03-presentation/01-style_and_visibility.md), [c04 · Expresiones en línea](../01-logic/04-inline_expressions.md).

## Lee la página

Una plantilla lee otro atributo de su propio nodo Source **después de la resolución del puntero**:

```python
pane.div("Hover to read the title", customer="^.name",
         title="^.name:Customer: {customer}")
pane.p("^.name", mask="Hello, {}")
```

`:` abre la plantilla de puntero. `{customer}` lee el atributo Source actual; `customer` permanece como un atributo DOM proyectado normal. Ordinario `${customer}` es texto literal. `mask` formatea el texto proyectado; no habilita HTML. La sintaxis mantenida utiliza `{}`; versiones anteriores utilizaron `%s`.

La sección posterior utiliza `pane.iframe(srcdoc="^.html", ...)`. El HTML proporcionado por Data obtiene `sandbox=""`: es un documento aislado, con scripts/formularios/ventanas emergentes bloqueados de forma predeterminada. Ordinario `pane.p("^.html")` mostraría markup literal en su lugar.

## Pruébalo y predice el resultado

1. Inicialmente el saludo es "Hola, Ada"; pasa el cursor sobre la tarjeta y espera el título "Cliente: Ada".
2. Escribe Grace: ambos siguen el mismo valor Data. Inspecciona la tarjeta: tiene tanto el formateado `title` como el resuelto `customer` atributo.
3. Borra Name: el saludo se vacía; el título conserva su prefijo redactado.
4. Reemplaza Preview HTML con `<h2>Preview two</h2><p>Only this frame changes.</p>`. El encabezado aparece dentro del marco; la página exterior permanece intacta. Inspecciona el `sandbox` atributo del iframe: está presente con un valor vacío.

## Cámbialo y verifica

Cambia la máscara a `Welcome, {}` y el título a `^.name:Guest: {customer}`. Deja el puntero Data sin cambios.

**Respuesta:** una edición de Name sigue actualizando ambos destinos con formato diferente; no se necesita proveedor adicional ni valor Data formateado compartido.

Ejercicio de edición inválida separado: renombra solo la ranura de plantilla a `{missing}`, luego recarga. Espera un error de atributo Source faltante. Restáuralo. Utiliza `:=` para una expresión con ranuras tipadas; ordinario `${...}` el texto no se interpola ni se consume.

## El mismo ejemplo en etapas

e02 enseñó texto literal; b01 agregó un puntero. La etapa 0.2.0 ahora añade presentación alrededor de ese mismo valor sin un controlador copiando cadenas en múltiples salidas. La sección 0.2.3 es explícitamente posterior: una vista previa iframe no es un reemplazo para texto literal seguro, y el sandbox no implica un widget o API de inyección HTML sin procesar.

## Límites y próximo paso

Las plantillas se aplican a atributos visuales, no a texto de nodos o declaraciones de elementos de datos. Una f-string de Python estática se ejecuta en el host una vez. Una máscara nunca interpreta HTML. Mantenga el sandbox vacío predeterminado para este ejercicio; no agregue permisos de script. Un srcdoc escrito literal tiene un contrato diferente. Las contrapartes JavaScript usan texto de plantilla entrecomillado aquí, no interpolación de comillas invertidas JS.

Continúe con [c17 · Intercambio de datos](../../04-rpc/03-data_exchange.md). El [guía de vinculación de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-130) proporciona el contrato completo.

**Datos de muestra:** `03-attribute_projection_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la UI; los vinculadores manejan ediciones posteriores.

</details>
