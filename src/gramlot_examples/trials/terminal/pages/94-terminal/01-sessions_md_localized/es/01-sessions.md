# Echo y shell local

La terminal superior está conectada a la `echo` sesión. Tipo: cada pulsación de tecla va al servidor y regresa. **Intro** inicia una nueva línea. La barra encima muestra los valores que el componente escribe en Data: `connected`, `columns` y `rows`. Redimensiona la ventana y las columnas cambian.

En un servidor de desarrollo (`GRAMLOT_DEV` configurado) una segunda terminal abre la `shell`
sesión: un shell local en una pseudo-terminal. Prueba `ls`, `top` o `vim`. Las flechas,
**Tab** y **Ctrl-C**. El tamaño de la terminal llega al shell, así que `top` se redibuja al nuevo tamaño.

La Page declara `terminal(session='echo')`. PageStore declara la sesión con el `@terminal` decorador: un método asincrónico que recibe la sesión y utiliza `read`, `write` y `resized`. Los bytes viajan en un WebSocket propio,
`/gramlot/terminal`. no a través de Data. `write` espera mientras la pantalla tiene 1 MB aún no escrito, así que el shell no se lee más rápido de lo que el navegador puede dibujar.

El shell se ejecuta con los derechos del proceso del servidor. Nunca se ofrece en un servidor sin `GRAMLOT_DEV`. Solo responde a una conexión desde esta máquina (`session.client` es una dirección loopback), porque un programa en otra máquina puede enviar cualquier `Host` encabezado. También solo responde a una página abierta en `localhost` o
`127.0.0.1` (`session.host`): la verificación de origen del socket compara `Origin` con
`Host`. que una página de DNS rebinding en un navegador local puede hacer igual.
