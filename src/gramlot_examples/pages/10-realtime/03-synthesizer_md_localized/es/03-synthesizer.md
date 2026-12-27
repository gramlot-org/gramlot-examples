# Sintetizador

> **Lo que aprenderás**
>
> Crea un instrumento a partir de Data. El teclado registra las notas pulsadas y los mandos escriben los
> parámetros del sonido. Un módulo Logic convierte estos valores en audio con Web Audio. Los paneles, un árbol y
> dos gráficos completan el espacio de trabajo.

## Pruébalo

Haz clic en una tecla. La posición vertical establece la intensidad: la parte superior de la tecla es suave y el borde inferior es fuerte. Mantén presionado el botón y muévete hacia arriba y hacia abajo para cambiar la intensidad de la nota sonora. Arrastra a través de las teclas para tocar un glissando.

Haz clic en el sintetizador una vez para darle el foco del teclado. Luego juega con las teclas de la computadora:
`A S D F G H J K L ;` son las teclas blancas desde C4, y `W E T Y U O P` son las teclas negras. Varias teclas suenan juntas. Mantén presionado Mayús para mantener las notas sonando: soltar Mayús las suelta. Z y X transponen todo el teclado una octava hacia abajo o hacia arriba.

En el ejemplo de Python o JavaScript, mantén presionado **A** mientras arrastras el **Joystick**.
Muévete a izquierda o derecha para tremolo (volumen pulsante), hacia arriba o hacia abajo para vibrato extra (tono pulsante), o diagonalmente para ambos. **Velocidad Hz** controla ambos efectos. Suelta el joystick mientras sostienes la nota para escuchar el sonido original nuevamente.

Elige un sonido en el **cajón Sounds** a la izquierda. Abre **Sound** a la derecha para combinar tres osciladores, luego guarda el resultado: aparece bajo My sounds. Abre **Scope** en la parte inferior para ver la forma de onda, armónicos e figura de Lissajous de la salida.

## Los datos impulsan el sonido

El contenedor principal tiene `datapath="keyboard"`. Todas las rutas a continuación son relativas a él.

- `.held` contiene un nodo para cada nota pulsada, por ejemplo `n60` para la tecla de pantalla C4. Su valor
  es la intensidad, de 1 a 127. El ratón, las teclas de la computadora y Mayús escriben esta rama.
- `.synth` contiene el sonido: envolvente, filtro, vibrato, volumen, balance y las tres capas bajo
  `.synth.layers`. Los controles y los campos del oscilador se vinculan a estos valores.
- `.stick` mantiene la posición del joystick en vivo fuera del sonido guardado. El nativo
  `slider2d(point="^.stick", variant="joystick")` escribe ambas coordenadas en una Bag.
  La curva cuadrática proporciona control fino cerca del centro. Media carrera produce
  25% de tremolo en X o 25 centavos extra en Y. Ambas direcciones usan la misma profundidad.
  En la liberación, `returnSpeed=200` y `returnEasing="ease-out"` traen ambos ejes a cero.
- `.transpose` es el control Octave, de −2 a +2.

Las teclas se iluminan a través de su `class` atributo: `^.held.n60:={} ? 'key white on' : 'key white'`. Ningún controlador cambia las clases del DOM.

## Una Logic para tres páginas

Las páginas de Python y JavaScript incluyen el joystick. La página de Rust utiliza solo los botones giratorios. Los tres utilizan la lógica del navegador en `03-synthesizer_aux.js`.

Los manejadores de teclado y ratón son una línea y llaman a un método Logic, por ejemplo
`connect_onpointerdown="gramlot.logic.keyboardPress(this, event)"`. `this` es el nodo Source, por lo que el método escribe Data con rutas relativas. `keyboardPress`, `keyboardGlide` y `keyboardRelease` manejan el ratón; `computerKey` maneja las teclas de la computadora, Shift y la octava.

Los controladores nombran los otros métodos con `func`:

- `syncVoices` se ejecuta cuando `.held` cambia. Inicia una voz para cada nota nueva y libera las
  voces cuya nota salió de la rama. Un cambio de intensidad en una nota sonando mueve su ganancia en
  aproximadamente 15 ms.
- `updateSynth` se ejecuta cuando un botón de sonido o el joystick se mueve. Cambia los nodos de audio compartidos
  también mientras las notas suenan.
- `listPresets`, `selectSound` y `savePreset` administran la biblioteca de sonidos.

`=` lee un valor sin convertirlo en un disparador. `syncVoices` por lo tanto se ejecuta solo para cambios de nota, y lee el sonido actual cuando comienza una voz.

## El gráfico de audio

Cada voz mezcla sus capas activas en una envolvente. Todas las voces pasan por un filtro paso bajo, el volumen, un balance estéreo, un compresor y un analizador. Un oscilador de baja frecuencia impulsa tanto la desafinación de cada voz como la ganancia de volumen. Con tremolo completo, la ganancia oscila del silencio al volumen seleccionado. Con vibrato completo, el joystick suma 100 centavos a la configuración del botón. El compresor mantiene un acorde sin distorsión.

Los navegadores inician audio solo dentro de un gesto del usuario. Los métodos manejadores llaman a `unlockAudio()` primero: crea el contexto de audio y lo reanuda cuando está suspendido.

## Biblioteca de sonidos

El **Sonidos** cajón es un `tree` en `.library`. `buildLibrary` escribe una rama para cada categoría de fábrica y una rama My sounds para los sonidos guardados en este navegador. La ruta seleccionada llega en
`.librarySelection`. `selectSound` escribe cada valor de ese sonido bajo `.synth`, y los widgets siguen sus enlaces. Los sonidos guardados permanecen en el almacenamiento del navegador de este sitio.

## Alcances

El cajón Scope sigue la última nota tocada. `watchScope` lee el analizador como máximo cada 50 ms mientras suena una nota y escribe dos matrices.

- **Forma de onda** muestra los últimos tres períodos de la nota. La ventana comienza donde la señal
  cruza el cero en sentido ascendente, de modo que la forma permanece estable. Un oscilador sinusoidal muestra una sinusoide y Saw muestra una
  onda de diente de sierra. Dos osciladores desafinados muestran el batido.
- **Armónicos** muestra armónicos 1 a 16 de la nota, relativos al más fuerte. Un seno tiene uno
  barra. Una onda diente de sierra tiene todos los armónicos, con nivel 1/n. Una onda cuadrada tiene solo los armónicos impares.
  Baja Cutoff para ver cómo el filtro elimina las barras superiores.
- **Lissajous** dibuja la salida en X contra la misma salida un cuarto de período después en Y. Un seno
  dibuja un círculo; todas las otras formas de onda dibujan su propia figura. Dos osciladores desafinados hacen que la
  figura gire lentamente, y el vibrato la hace respirar. El SVG `polyline` se vincula `points` a
  `.scope.lissajous.points`: la Lógica escribe los puntos y ningún controlador dibuja en el DOM.

Los tres osciloscopios utilizan el pico más alto de la nota actual como su escala. Se reducen con la liberación y vuelven a 0 en silencio.

La forma de onda utiliza el gráfico de líneas uPlot del ejemplo del micrófono. uPlot dibuja solo líneas, así que los armónicos utilizan el gráfico de barras ECharts. El archivo Data compartido establece las opciones de serie y el paso de forma de onda inicial para los tres servidores.
