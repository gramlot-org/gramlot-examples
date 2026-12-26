# Sintetizador

> **O que você aprende**
>
> Construa um instrumento a partir de Data: o teclado escreve as notas mantidas, os botões escrevem os
> parâmetros de som, e um módulo Logic transforma esses valores em Web Audio. Gavetas, uma árvore e
> dois gráficos completam o espaço de trabalho.

## Experimente

Clique em uma tecla. A posição vertical define a intensidade: o topo da tecla é suave e a borda inferior é alta. Mantenha o botão pressionado e mova-se para cima e para baixo para alterar a intensidade da nota tocada. Arraste entre as teclas para tocar um glissando.

Clique no sintetizador uma vez para dar a ele o foco do teclado. Depois toque com as teclas do computador:
`A S D F G H J K L ;` são as teclas brancas a partir de C4, e `W E T Y U O P` são as teclas pretas. Várias teclas soam juntas. Mantenha Shift pressionado para manter as notas tocando: soltar Shift as libera. Z e X transpõem todo o teclado uma oitava para baixo ou para cima.

No exemplo Python ou JavaScript, mantenha **A** enquanto arrasta o **Joystick**.
Mova para esquerda ou direita para tremolo (volume pulsante), para cima ou para baixo para vibrato extra (afinação pulsante), ou na diagonal para ambos. **Taxa Hz** controla ambos os efeitos. Solte o joystick enquanto mantém a nota para ouvir o som original retornar.

Escolha um som na gaveta **Sounds** à esquerda. Abra **Sound** à direita para combinar três osciladores, depois salve o resultado: ele aparece em My sounds (Meus sons). Abra **Scope** na parte inferior para ver a forma de onda, harmônicos e figura de Lissajous da saída.

## Dados impulsionam o som

O contêiner principal tem `datapath="keyboard"`. Todos os caminhos abaixo são relativos a ele.

- `.held` contém um nó para cada nota mantida, por exemplo `n60` para a tecla da tela C4. Seu valor
  é a intensidade, de 1 a 127. O mouse, as teclas do computador e Shift escrevem este ramo.
- `.synth` contém o som: envelope, filtro, vibrato, volume, equilíbrio e as três camadas sob
  `.synth.layers`. Os botões e os campos do oscilador vinculam-se a esses valores.
- `.stick` mantém a posição do joystick ativa fora do som salvo. O nativo
  `slider2d(point="^.stick", variant="joystick")` escreve ambas as coordenadas em uma Bag.
  A curva quadrática fornece controle fino perto do centro. Meia deslocação produz
  tremolo de 25% em X ou 25 centavos extras em Y. Ambas as direções usam a mesma profundidade.
  Ao soltar, `returnSpeed=200` e `returnEasing="ease-out"` levam ambos os eixos a zero.
- `.transpose` é o botão Octave (Oitava), de −2 a +2.

As teclas se iluminam através de seu `class` atributo: `^.held.n60:={} ? 'key white on' : 'key white'`. Nenhum manipulador altera as classes DOM.

## Uma Logic para três páginas

As páginas Python e JavaScript incluem o joystick. A página Rust usa apenas os botões rotativos. Todos os três usam a lógica do navegador em `03-synthesizer_aux.js`.

Os handlers de teclado e mouse têm uma linha e chamam um método de Logic, por exemplo
`connect_onpointerdown="gramlot.logic.keyboardPress(this, event)"`. `this` é o nó Source, então o método escreve Data com caminhos relativos. `keyboardPress`, `keyboardGlide` e `keyboardRelease` lidam com o mouse; `computerKey` lida com as teclas do computador, Shift e a oitava.

Os controllers nomeiam os outros métodos com `func`:

- `syncVoices` é executado quando `.held` muda. Inicia uma voz para cada nota nova e libera as
  vozes cuja nota saiu do branch. Uma mudança de intensidade em uma nota ativa move seu ganho em
  cerca de 15 ms.
- `updateSynth` é executado quando um botão de som ou o joystick se move. Altera os nós de áudio compartilhados,
  também enquanto as notas soam.
- `listPresets`, `selectSound` e `savePreset` gerenciam a biblioteca de sons.

`=` lê um valor sem torná-lo um trigger. `syncVoices` portanto é executado apenas para mudanças de nota, e lê o som atual quando uma voz inicia.

## O gráfico de áudio

Cada voz mistura suas camadas ativas em um envelope. Todas as vozes passam por um filtro passa-baixo, o volume, um balanço estéreo, um compressor e um analisador. Um oscilador de baixa frequência controla tanto o detune de cada voz quanto o ganho de volume. Com tremolo total, o ganho oscila do silêncio para o volume selecionado. Com vibrato total, o joystick adiciona 100 cents à configuração do botão. O compressor mantém um acorde sem clipping.

Os navegadores iniciam áudio apenas dentro de um gesto do usuário. Os métodos handler chamam `unlockAudio()` primeiro: criam o contexto de áudio e o retomam quando suspenso.

## Biblioteca de sons

O **Sounds** é uma gaveta do tipo `tree` em `.library`. `buildLibrary` escreve um branch para cada categoria de factory e um branch Meus sons para os sons salvos neste navegador. O caminho selecionado chega em
`.librarySelection`. `selectSound` escreve cada valor desse som em `.synth`, e os widgets seguem suas associações de dados. Sons salvos permanecem no armazenamento local do navegador deste site.

## Escopos

O drawer Scope segue a última nota tocada. `watchScope` lê o analisador no máximo a cada 50 ms enquanto uma nota soa e escreve dois arrays.

- **Forma de onda** mostra os últimos três períodos da nota. A janela começa onde o sinal
  cruza zero para cima, então a forma fica imóvel. Um oscilador seno mostra um seno; Saw mostra uma
  onda dente de serra; dois osciladores desafinados mostram o batimento.
- **Harmônicos** mostra harmônicos 1 a 16 da nota, relativos ao mais forte. Um seno tem um
  barra. Uma onda dente de serra tem todos os harmônicos, com nível 1/n. Uma onda quadrada tem apenas os harmônicos ímpares.
  Diminua Cutoff para ver o filtro remover as barras superiores.
- **Lissajous** desenha a saída em X contra a mesma saída um quarto de período depois em Y. Um seno
  desenha um círculo; toda outra forma de onda desenha sua própria figura. Dois osciladores desafinados fazem a
  figura girar lentamente, e vibrato a faz respirar. O SVG `polyline` vincula `points` a
  `.scope.lissajous.points`: a Logic escreve os pontos e nenhum manipulador desenha no DOM.

Os três escopos usam o pico mais alto da nota atual como sua escala. Eles encolhem com a liberação e retornam a 0 em silêncio.

A forma de onda usa o gráfico de linha uPlot do exemplo de microfone. uPlot desenha apenas linhas, então os harmônicos usam o gráfico de barras ECharts. O arquivo Data compartilhado define as opções de série e a etapa de forma de onda inicial para todos os três servidores.
