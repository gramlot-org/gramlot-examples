# Pestañas

**Prueba esto:** escribe un nombre de cliente de una letra, cambia a Notas y vuelve. El borrador inválido permanece en el mismo campo; el valor de Data aceptado no cambia.

## Cambiar y cerrar

Cada hijo declara un `pageName` y un `title`:

```python
tabs = pane.tabContainer(selectedPage="^.page", height="240px")
customer = tabs.contentPane(pageName="customer", title="Customer")
customer.textbox(value="^.name", lbl="Name")
```

Cambiar de pestañas oculta un panel sin descartar sus controles o ediciones sin terminar. Cerrar un `closable=True` panel elimina su Source y controles. Esas operaciones son diferentes: ninguna elimina automáticamente el registro de Data.

Escribe algo en **Notas**, cambia de panel y vuelve. Después, cierra Notas. La
**Notas guardadas** línea conserva el texto. Recarga para recrear el panel cerrado.

## Opciones

La sección **Opciones** colapsada controla el área de trabajo principal:

- **Página seleccionada** cambia el `selectedPage`vinculado; los clics en pestañas también lo actualizan.
  `selected` reporta el índice basado en cero.
- **Presentación** elige pestañas moldeadas o un subrayado. **Posición de pestaña** elige
  arriba, abajo, izquierda o derecha. **Alineación** posiciona las etiquetas a lo largo de ese lado.
- **Mensajes no leídos**, **Color del distintivo** y **icono Notas** actualizan la pestaña incluso cuando
  su panel está oculto.
- **Evitar cerrar Notas** hace que `onClose` se niegue al cierre. Desactívalo para cerrar.

**Borde anidado** muestra que una pestaña puede contener otro diseño: redimensiona su región Herramientas, colapsa su cajón o edita el mismo nombre de cliente aceptado.

## Eventos y referencia visual

**Inspeccionar eventos de contenedor** reporta ocultación, visualización, selección, cierre y cerradura. Los controladores registran estos mensajes en Data; el cambio ordinario de pestañas no necesita ningún controlador de aplicación.

**Compara estilos, posiciones y alineación de pestañas** contiene la referencia avanzada: 8 tarjetas para dos estilos en cuatro lados, luego 6 para alineación horizontal/vertical. Todas siguen siendo editores funcionales. Su selección es independiente, mientras que sus campos comparten rutas de Data relativas. Las tiras izquierda/derecha mantienen su texto horizontal. Si una tira es demasiado corta, sus etiquetas se desplazan.

## Lee el código

`main` compone opciones, área de trabajo, informe de eventos y referencia. Los tres paneles del área de trabajo tienen métodos separados. `variant_card` se reutiliza en dos bucles: no hay 14 definiciones de panel copiadas. Puedes comenzar con `workspace` y sus tres métodos de panel; los otros métodos demuestran comportamiento opcional.

`02-tabs_data.tytx` proporciona valores de muestra. Los `default` atributos de interfaz inicializan las opciones; los enlaces manejan cambios posteriores. Las 14 tarjetas de referencia y el área de trabajo principal retienen sus características originales.
