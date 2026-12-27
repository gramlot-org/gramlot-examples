# Monitor del sistema

> **Qué aprenderás**
>
> Un pequeño intervalo de servidor emite un pulso en Data. Un dataController normal visita
> un manejador en una lista circular fija. El manejador devuelve un Bag; el controlador
> escribe el resultado en Data y los enlaces WebSocket actualizan las vistas.

## Pruébalo

En Node o Bun, este ejemplo requiere el paquete opcional `systeminformation`. Instálalo en el servidor con `npm install systeminformation@latest` o `bun add systeminformation@latest` y reinicia la galería. El paquete se carga al realizar la primera medición. Si falta, la página indica cómo instalarlo.

Los núcleos de CPU, memoria, procesos y actividad de red se abren. Mueve, redimensiona o maximiza sus ventanas. **Agregar panel** abre las otras vistas. **Stop** desactiva las lecturas; **Play** las activa de nuevo. Cierra una ventana para detener sus lecturas a menos que otra ventana abierta necesite el mismo manejador.

Cada ventana utiliza `constrainTo` con la referencia Source del espacio de trabajo debajo de los controles. Los porcentajes se refieren al espacio de trabajo, por lo que los cuatro paneles iniciales comparten el espacio disponible y maximizar uno deja accesibles los controles de muestreo.

**Tick cada** es el intervalo entre posiciones en la lista, no un escaneo completo. La lista se construye una vez y nunca se acorta cuando los paneles se cierran. Cada tick avanza una posición, incluyendo posiciones omitidas; después de la última, vuelve a la primera. Un panel inactivo no causa que el siguiente manejador se ejecute en el mismo tick.

## Lee las tres clases

`Page`, `PageStore` y `PsutilHandler` aparecen consecutivamente en este módulo. No hay un recopilador separado oculto del panel de código.

- `Page` compone paneles flotantes compartidos, gráficos, cuadrículas y la barra de herramientas. Su
  `readings` mapeo indica qué familias de medidas necesita cada panel.
- `PageStore.main()` construye la lista única de manejadores y declara el controlador
  observando `clock.tick`. `clock.index` registra la siguiente posición en Data.
- `PsutilHandler` proporciona los `psutil_*` métodos. Cada método recopila una familia
  y devuelve un nuevo Bag. No escribe en la Data de la página.

## Sigue un tick

```text
example's asyncio interval → clock.tick → dataController
  → next position in the circular list
  → running and a related panel open?
  → handler returns Bag → controller updates metrics
  → WebSocket deltas → chartView / frameGrid
```

El intervalo es tarea de `on_startup`, el gancho de `PageStore` para trabajo que dura mientras la página exista. El servidor inicia la tarea en su bucle de eventos después de
`main(root)`. El servidor cancela la tarea cuando la página se cierra.
`asyncio.sleep()` da tiempo al bucle de eventos entre ticks. El controlador ordinario se ejecuta de forma síncrona cuando `clock.tick` cambia. No hay `_timing` soporte o servicio de temporizador en la integración central o del servidor, y sin sondeo del navegador o confirmación de muestra.

La tarea escribe Data con `await self.run_sync(...)`. El servidor ejecuta esa función en la misma ruta y bajo el mismo bloqueo que los cambios de controladores y enlazadores. Por lo tanto, el temporizador y un enlazador nunca modifican la Data de la página al mismo tiempo.

La tarea necesita un bucle de eventos que supere la solicitud. Uvicorn y Kajenn tienen ese bucle. Flask y Django se niegan a abrir esta lección, con el error «PageStore.on_startup necesita un bucle de eventos que supere la solicitud».

`control` contiene en ejecución, intervalo, ventana de historial, límite de proceso y estado del panel.
`metrics` contiene las filas resultantes y el estado. `clock` contiene el pulso y el cursor. Un lector fallido escribe `error` y establece en ejecución en falso. La reproducción reanuda el anillo. Un lector de velocidad omitida descarta su línea de base para que reabrirlo no reutilice un intervalo obsoleto.

## Bags y bindings

El navegador utiliza `datapath='monitor'` y bindings relativos. Los Bags de gráfico/cuadrícula vacíos existen antes de la primera instantánea de servidor asincrónica porque las cuadrículas necesitan su almacén cuando se adjuntan. Los cambios de Data posteriores llegan a través de `dataBinder`.

El controlador aplica solo la familia devuelta. Los puntos de historial se añaden y se podan, en lugar de reemplazar todas las métricas. La lectura de capacidad de disco lee un montaje por tick de uso, reteniendo los otros montajes; un tick de lista de particiones elimina los montajes desaparecidos. Los lectores compartidos ocurren una vez en el anillo incluso si dos paneles los utilizan.

## Comprender las mediciones

Una familia puede implicar varias llamadas del sistema operativo: `process_iter` escanea todos los procesos y es más caro que una lectura de memoria. El bucle cede entre ticks, pero no puede interrumpir una lectura sincrónica de psutil. Las velocidades de CPU e I/O utilizan el tiempo monotónico transcurrido de cada familia; las primeras lecturas y los contadores de reinicio son desconocidos, no ceros falsos. Las líneas de base de CPU del proceso utilizan PID más tiempo de creación. CPU del proceso al 100% significa un núcleo.

Los historiales retienen 1, 5 o 15 minutos, limitado a 1.801 puntos por serie. RAM e intercambio se leen por separado, por lo que su gráfico combina los últimos valores disponibles. RAM es
`total - available`; el RSS del proceso puede contar páginas compartidas repetidamente. Los totales de red incluyen bucle de retroalimentación. Las capacidades de montaje no se suman. Las conexiones globales no se leen.

## Ejecutar localmente

Instalar `gramlot-examples[system-monitor]` y utilizar el lanzador del monitor Python local con WebSocket habilitado. La página se ejecuta en los servidores Uvicorn y Kajenn. Mide la máquina del servidor, no el navegador. El tiempo de recopilación excluye el transporte y la representación. Cierre la página para cancelar su intervalo.
