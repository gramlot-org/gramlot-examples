# Expresiones de binding

**Prueba esto:** Cambia el número y compara su ancho CSS y texto formateado. La presentación cambia; el número almacenado mantiene su tipo.

Redimensiona una barra, activa un campo y muestra una cantidad. Los mismos datos tipados impulsan los tres: aprendes cuándo producir texto y cuándo mantener un booleano o número.

**Usos:** Source, Data, punteros de atributo y el formateador de página. Sin Web Components ni llamadas a endpoint. Las lecciones anteriores conservan su alcance de lanzamiento.

**Pruébalo:** ingresa 80 en Width, luego bórralo. Activa Draft para editar Name. Cambia Amount y compara el texto mostrado con el título que aparece al pasar el cursor.

<details>
<summary>Más detalle</summary>

## Un valor, una plantilla

Un número se convierte en texto CSS con una plantilla después del puntero:

```python
main_content.div(width="^.width:{}px")
```

Lee `.width`, luego reemplaza `{}` en el texto después de `:`. Un número Data 38 se convierte en la cadena CSS `38px`; Data sigue conteniendo 38. El texto ordinario `${...}` es literal: `width="${pixels}px"` establecería esa cadena exacta y no leería nada. Para usar otro atributo del mismo nodo, escribe su nombre en un slot después de `:`, como [c16 · Proyección de atributos](../03-events/03-attribute_projection.md) muestra.

## Una expresión mantiene su tipo de resultado

```python
state.textbox(lbl="Name", id="name-input", value="^.name", readonly="^.draft:=!{}")
```

Después de `:=` viene una expresión JavaScript. Si Draft es false, `!{}` es true: Name es de solo lectura. Con Draft true se vuelve editable. `:!{}` crearía texto en su lugar, que no es el resultado booleano previsto.

Mantén `value` como un puntero simple: las transformaciones de sufijo no están permitidas en el valor del widget. No definen cómo convertir el texto editado nuevamente en Data.

## Formatea primero, enmascara segundo

Para el contenido de un párrafo, los atributos ordinarios son la opción más clara:

```python
main_content.p("^.amount", format="0.00", mask="Total: {} €")
```

`format` produce el texto del número usando la configuración regional de la página; `mask` envuelve ese texto. Esta página declara `locale = "it-IT"`, entonces 1234.5 se muestra como `Total: 1234,50 €`.

Para un atributo como un tooltip, usa el mismo formateador dentro de una expresión:

```python
main_content.p("Amount tooltip", title="^.amount:=_F({}, {pattern: '0.00', mask: '{} €'})")
```

El primer `{}` pasa la cantidad tipada. El entrecomillado `'{} €'` es la máscara pasada a `_F`; no es otro placeholder de puntero. `_F` llama a `gramlot.format` de esta página y no crea una función global.

## Valores vacíos

Un slot de plantilla ordinario requiere un valor no vacío. Null o una cadena vacía hace que toda la plantilla sea null; el destino aplica su comportamiento usual con null. `0` y `False` son valores válidos. Usa `{?}` para permitir explícitamente una cadena vacía, por ejemplo `title="^.name:Customer: {?}"`. Aún así no admite null.

Las expresiones reciben valores tipados, incluido null. El `mask` envuelve texto formateado; `gramlot.format(None)` devuelve texto vacío sin aplicar la máscara.

**Ejercicio:** cambiar solo `readonly="^.draft:=!{}"` a `readonly="^.draft"`. **Resultado:** la casilla ahora tiene el efecto opuesto; el enlace de nombre no cambia.

**Datos de ejemplo:** `06-pointer_transforms_data.tytx` suministra la Bag inicial en Python y JavaScript. Los valores predeterminados de la interfaz inicializan el estado de la UI; los enlaces de datos manejan las ediciones posteriores.

</details>
