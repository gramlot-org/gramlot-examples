# Monitor del sistema

El monitor del sistema es el **Tiempo real** de la galería Advanced:
`advanced_gallery/pages/10-realtime`. Es una lección de desarrollo. Requiere descargas de desarrollo conectadas de Gramlot, gramlot-examples y gramlot-py-server con la colección de gráficos. Desde la descarga del servidor Python:

```sh
python -m pip install -e '.[system-monitor]'
python -m gramlot_py_server.gallery.base.system_monitor --gallery --port 8905
```

En la galería, abre **Monitor del sistema**. Las pestañas muestran el panel de control funcional, una explicación guiada y su código fuente Python.
**Ondas sinusoidales en streaming** y **Análisis de micrófono** están en la galería Base (`pages/10-realtime`). Solo necesitan el navegador. Este host opcional se vincula solo a localhost. Lee [la lección](system_analysis.md); luego `Page.main()` para la composición. El mismo módulo de página incluye `PageStore`, que posee el límite de control/métricas, y `PsutilHandler`, que devuelve un Bag para que el controlador lo aplique a Data. Una lista circular fija visita un controlador por tick, leyendo solo cuando se ejecuta y un panel relacionado está abierto.

Para el panel de control independiente:

```sh
python -m gramlot_py_server.gallery.base.system_monitor --port 8904
```

- `/`: paneles movibles con barras por núcleo, rosquillas de RAM/Swap, cuadrícula de procesos,
  historial, actividad/capacidad de disco e interfaces. **Agregar panel → Memoria del proceso**
  muestra barras RSS horizontales (10, 20, 50 o todos los procesos). La cuadrícula de procesos permanece
  completa; las cuadrículas ofrecen búsqueda compartida y filtros de columnas. La página utiliza una barra de herramientas de menú estándar con iconos SVG de reproducción/pausa. El ejemplo posee un pequeño intervalo de asyncio; un pulso de Data activa un controlador PageStore ordinario. No se agrega API de temporizador al núcleo ni al servidor. Cada página posee su propio historial y líneas de base de CPU. Las tasas iniciales desconocidas permanecen faltantes. Las sumas de red incluyen loopback. La enumeración de conexiones se ha eliminado intencionalmente.

RAM utiliza el total menos disponible. El RSS del proceso puede contar páginas compartidas más de una vez. Los volúmenes se muestran por separado, no sumados. El tiempo de recopilación excluye el transporte y la pintura. Este es un panel de control de enseñanza, no un agente de monitoreo de producción.
