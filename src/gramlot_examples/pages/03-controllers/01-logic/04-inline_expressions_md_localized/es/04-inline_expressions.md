# Usar expresiones inline cortas

**Prueba esto:** Edita el nombre y la puntuación. Las expresiones cortas actualizan el saludo y el mensaje de aprobado/reprobado directamente desde los otros atributos de su nodo.

Las expresiones pequeñas calculan lo que un elemento muestra directamente desde sus entradas. Aprendes a formatear un resultado local sin añadir otro campo de Data calculado.

**Usos:** Data binding y expresiones inline.

<details>
<summary>Más detalle</summary>

**Objetivo:** Calcular un valor de visualización local sin almacenar otro campo de Data derivado.

**Antes de esta lección:** [c01 · Formula](01-formula.md), [c03 · Named logic](03-named_logic.md).

## Lee la página

`==` inicia una expresión del navegador. Sus nombres provienen de otros atributos en ese mismo nodo Source: `first="^.first"`, `last="^.last"`, o `score="^.score"`.

```python
result.h2("==first + ' ' + last", first="^.first", last="^.last", id="full-name")
```

El veredicto usa score para texto, clase y título; la barra SVG usa score × 3 para el ancho. El `action` establece `.started` después `disabled` se vuelve falso.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los bindings, acciones y cualquier Logic se ejecutan en el navegador; las cadenas de Python que contienen JavaScript no son ejecutadas por Python.

## Pruébalo y predice el resultado

1. Espera Ada Lovelace, puntuación 40, «Not yet», ancho de barra 120 e inicio deshabilitado.
2. Mueve la puntuación a 60: el veredicto se vuelve Passed y el ancho se convierte en 180.
3. Acepta las reglas, luego Start: aparece el texto Started.

## Cámbialo y compruébalo

Predice el resultado exactamente en puntuación 50, luego pruébalo.

**Respuesta:** Passed y ancho 150, porque la condición usa `>= 50`. Cambiar a `> 50` cambia ese límite, no el mecanismo de binding.

## El mismo ejemplo a través de etapas

Para un valor usado solo por una visualización, compara un `.full_name` dataFormula más un `^.full_name` encabezado con el `==` encabezado anterior: elimina el destino y proveedor extra. Ambas son opciones 0.2.0. Mantén una fórmula nombrada/compartida cuando el resultado sea necesario en otro lugar; menos líneas no es el único criterio.

## Límites y próximo paso

Las expresiones/scripts inline requieren el perfil CSP permitido y no son código cargado desde Data. No enseñes macros SET obsoletos. Una expresión no puede usar otro `==` atributo como una dependencia computada; usa una fórmula de Data cuando varios nodos necesiten un resultado.

Para plantillas de atributos, compara [c16 · Attribute projection](../03-events/03-attribute_projection.md): el slot `{name}` después del `:` de un puntero lee un atributo sibling declarado, y el `${name}` texto ordinario permanece literal. Ninguno permite cadenas de `==` atributos.

Continúa con [c05 · Node methods](05-node_methods.md). Véase también [guía de vinculación de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) explica el contrato completo.

**Datos de ejemplo:** `04-inline_expressions_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la UI; los enlaces manejan las ediciones posteriores.

</details>
