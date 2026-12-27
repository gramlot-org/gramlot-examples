# Regiones de marco y comandos

`framePane` reutiliza `borderContainer` diseño y expone `top`, `bottom`, `left`,
`right`, y `center`. El primer acceso crea un nodo `contentPane` Source real; los accesos posteriores lo devuelven. Una región sin usar no consume espacio. Las regiones aceptan contenido ordinario y no crean un menú automáticamente.

| Región | Contenidos de ejemplo |
| --- | --- |
| arriba | Dos barras horizontales independientes, apiladas verticalmente |
| izquierda | Dos barras verticales, en columnas adyacentes |
| derecha | Contenido explicativo ordinario |
| abajo | Otra barra horizontal |
| centro | El destinatario del documento y un marco anidado |

```python
frame = root.framePane(height="520px")
frame.top.menu(presentation="bar").menuline("documenti:save")
editor = frame.center.contentPane(
    frameTarget=True, node_label="editor", selfsubscribe_save="receive")
```

Se marca exactamente un nodo de contenido central `frameTarget=True`. Un comando busca su marco más cercano y publica en ese nodo. Un destinatario faltante o duplicado impide el envío con un diagnóstico; no hay retroceso a un marco externo.

Haz clic en Arriba, Izquierda o Abajo y compara el remitente y destino mostrados. Luego haz clic en Guardar interior: solo cambia el resultado interno. El destinatario externo permanece distinto, aunque contiene el marco anidado. Mayús+clic cambia el modificador capturado.

El mensaje local tiene exactamente cinco campos: `sender`, `target`, `command`,
`parameters`, y `modifiers`. El remitente y el destino son nodos Source activos; los parámetros y modificadores se capturan en la activación. El ejemplo no agrega búsqueda en DOM ni bus de mensajes global de página. Las barras de título de ventana, el arrastre, el cambio de tamaño y la modalidad pertenecen al incremento posterior de diálogo/flotante, no a este contrato de marco.

## Lee la composición

`main` declara el marco externo y su destinatario central. `region_tools` completa las regiones circundantes; `nested_frame` da a sus comandos internos un destinatario separado. Compara el destino reportado después de hacer clic en un comando externo y luego Guardar interior.
