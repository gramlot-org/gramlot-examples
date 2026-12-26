# Comandos de ventana

`dialog` y `floatingPane` proceden de la colección de diseño. `html_dialog` siempre significa HTML nativo y permanece disponible para usos de framework de bajo nivel.

```python
window = root.dialog(title="Editor", open="^editor.open",
                     movable=True, resizable=True, collapsible=True,
                     maximizable=True, maximized="^editor.maximized",
                     beforeClose="beforeClose", width="440px", height="360px")
frame = window.frame
frame.top.menu(presentation="bar").menuline("documenti:save")
frame.center.contentPane(frameTarget=True, selfsubscribe_save="save")
frame.bottom.menu(presentation="bar").menuline(caption="Close", action="closeWindow")
```

El marco es un hijo de Source, con los mismos cinco ayudantes de región que un framePane independiente. Los controles del título de la ventana son cromo separado. Abierto/colapsado y geometría pueden vincularse a Data; un arrastre/redimensionamiento completado escribe geometría una vez. Simple `^` los enlaces escritos se devuelven; los enlaces literales y de solo lectura conservan las reglas de componente estándar.

Dialog bloquea la interacción con el documento, incluso colapsado. Floating no es modal. El movimiento/redimensionamiento/colapso de diálogo está desactivado de forma predeterminada; flotante está activado de forma predeterminada. Ambos comienzan cerrados y permiten cerrar. Colapsar retiene el marco y restaura sus dimensiones expandidas. Cerrar retiene el contenido montado y borradores; eliminar Source desecha la ventana.

`beforeClose` es un método Logic nombrado llamado con la Source de la ventana y `{reason}`. Devuelve bool o Promise<bool>; false veta. X, Escape y Source
`requestClose(reason)` usan este guardián. Establecer el open vinculado a false explícitamente lo evita. La eliminación de Source es teardown. Los resultados no válidos/errores mantienen la ventana abierta con un diagnóstico. Los solicitudes de cierre pendientes duplicadas se fusionan y la finalización obsoleta después del cierre/eliminación se ignora. Escape y X respetan closable.

Pruebe el movimiento/redimensionamiento del teclado usando el título/mango y las flechas, restauración de enfoque, enrutamiento Save a cada marco, veto de cierre, múltiples ventanas y edición en segundo plano. Un modal nativo es local para su documento; no bloquea un iframe contenedor. Maximizar es opcional en ambos componentes (`maximizable=True`); `maximized` predeterminados false y admite vinculación bidireccional. □ llena la ventana gráfica del documento, ❐ restaura geometría normal (limitada si la ventana gráfica se ha reducido). Maximizar suspende mover y cambiar tamaño sin cambiar sus configuraciones de autor. Colapsar es independiente: una ventana colapsada maximizada se expande al tamaño de la ventana gráfica. El diálogo permanece en la misma sesión modal a través de estas transiciones; flotante permanece no modal. Cerrar/reabrir retiene el estado y el contenido. Los enlaces de geometría continúan describiendo el rectángulo normal, no la ventana gráfica maximizada. Deshabilitar maximizable restaura el tamaño normal. La geometría persistente en recargas y la madurez estable permanecen fuera de este ensayo.

## Lea la composición

Ambas ventanas llamada `contents` para construir su marco. Abre cada uno e intenta los controles de fondo: la modalidad es la diferencia deliberada. Luego mueve, cambia el tamaño, contrae y maximiza; cerrar y reabrir debe retener los Data de la página.

## Etiquetas de campo

`lbl` declara la etiqueta visible y la asocia con la entrada a través del labelbox compartido. No se necesita una etiqueta HTML separada ni un nombre ARIA repetido.
