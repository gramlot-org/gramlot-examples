# Controladores de datos

**Prueba esto:** Cambia el nombre, envía una solicitud e intenta la entrada retrasada. Cada sección muestra una razón diferente para que un controlador se ejecute; los contadores hacen visibles esos disparadores.

Un controlador reacciona a cambios de Data y escribe otros valores. Aprendes cuándo usar un controlador para una acción en lugar de una fórmula para un resultado. Su filtro de ruta distingue dónde ocurrió un cambio, no quién lo hizo.

**Usos:** Enlace de datos y controladores locales.

<details>
<summary>Más detalles</summary>

**Objetivo:** Elige un controlador para un efecto e identifica su disparador.

**Antes de esta lección:** [c01 · Formula](01-formula.md).

## Lee la página

A `dataController` ejecuta código para efectos. En código en línea, `this` es su nodo Source; `this.SET` escribe Data relativa. El primer controlador escribe `.invalid`, cuyo puntero controla la advertencia.

```python
check.dataController("this.SET('.invalid', !name.trim())", name="^.name", _init=True)
```

El botón de solicitud dispara una ruta de Data, no una solicitud HTTP. El controlador de búsqueda espera 400 ms después de la última edición. El reloj se ejecuta a `_onStart` y se repite cada `_timing` segundos; 0 desactiva la repetición.

Python construye Source en el servidor; su contraparte JavaScript lo construye en Node/Bun o en un Worker independiente. Los enlaces, acciones y cualquier Logic se ejecutan en el navegador; las cadenas de Python que contienen JavaScript no son ejecutadas por Python.

## Pruébalo y predice el resultado

1. Borrar Name: aparece la advertencia; escribe Ada: desaparece.
2. Presiona Enviar una solicitud dos veces: el contador local se convierte en 2, sin una llamada al servidor.
3. Escribe una búsqueda rápidamente y pausa: «Buscando…» aparece después del debounce. Establece Interval en 0: los ticks periódicos posteriores se detienen.

## Cámbialo y compruébate a ti mismo

Cambia `_delay=400` a `_delay=800`, recarga e introduce otra consulta.

**Respuesta:** el último texto aparece después de aproximadamente 800 ms de silencio, una sola vez; no se contacta ningún servicio de búsqueda real. El tiempo es una programación aproximada del navegador, no un reloj de precisión.

## El mismo ejemplo en diferentes etapas

e13 usa el mismo `_timing` en un controlador para mover un círculo SVG a través de atributos Source. Para un efecto de controlador repetido, el proveedor posee la limpieza del temporizador, por lo que los autores de la página no tienen ningún identificador de temporizador ni `clearInterval`. Aquí el controlador escribe Data; el controlador de e13 escribe atributos Source.

## Avanzado: filtrar la ruta cambiada (0.2.0)

La sección opcional usa Logic nombrada desde `02-controller.js`. Dos controladores observan `.filter.name`, y dos observan el Bag `.filter.address`; cada par difiere solo en `_userChanges`. Comienza desde una recarga: todos los contadores son cero.

1. Edita el nombre Tracked y luego abandona el campo: name_exact/name_all se convierten en 1/1.
2. Presiona SET el nombre: ambos se convierten en 2/2. Las escrituras programáticas en la ruta exacta también califican.
3. Reemplazar Bag contenedor: name_all se convierte en 3 y address_all se convierte en 1, mientras que los contadores exactos permanecen en 2 y 0.
4. Cambiar hijo de dirección: address_all se convierte en 2; address_exact permanece en 0 porque `.filter.address.city` se encuentra debajo de lo observado `.filter.address`.

Ejercicio: cambiar `_userChanges=True` a False en un observador exacto, recarga y repite. **Respuesta:** ese observador ahora acepta eventos de contenedor/hijo como lo hace su observador no filtrado emparejado. La bandera no es un detector humano-versus-código. La copia de Data Bag utilizada para el reemplazo es aún Data ordinaria, no un almacén de estado paralelo.

## Límites y siguiente paso

`requests` en esta página cuenta eventos locales disparados. El `_userChanges` contadores avanzados están separados de `requests`: filtran cambios de ruta exacta, incluidas las escrituras programáticas, no la identidad humana versus código.

Continúa con [c03 · Lógica nombrada](03-named_logic.md). Consulta también [guía de enlace de datos](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) explica el contrato completo.

**Datos de ejemplo:** `02-controller_data.tytx` proporciona el Bag inicial en Python y JavaScript. Los valores predeterminados de interfaz inicializan el estado de la interfaz de usuario; los enlaces manejan ediciones posteriores.

</details>
