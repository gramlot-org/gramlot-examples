# Mover, girar e ampliar um cartão

Uma superfície de gesto e quatro campos numéricos compartilham a mesma pose em Data. Uma vinculação de estilo separada move o cartão dentro do palco.

## Experimente

1. Arraste o palco com um mouse, caneta ou um dedo. **X** e **Y** seguem o arrasto, e o cartão se move com eles.
2. Em uma tela sensível ao toque, afaste ou aproxime dois dedos para ampliar. Gire-os para girar, ou mova-os juntos para traduzir. Levante um dedo e continue arrastando com o outro. O contador de conclusão é atualizado após o último dedo ser levantado, desde que a pose final seja diferente da pose inicial.
3. Altere **Ângulo** ou **Zoom** com os campos numéricos. Use o separador decimal de sua localidade para valores fracionários, como `1.5` em inglês ou `1,5` em italiano. O cartão se move através das mesmas vinculações, enquanto o contador de conclusão e o relatório do último gesto mantêm seus valores anteriores.
4. Editar **Nota do cartão**, mova o cartão e pressione **Repor pose**. A pose retorna aos seus valores originais e a nota mantém seu texto. Repor também traz o cartão de volta à vista se você o mover além do palco recortado.

## Como funciona

`transformPane` rastreia o gesto e escreve `x`, `y`, `rotate` e `zoom` através de ponteiros reativos simples. Aqui esses ponteiros apontam para o `pose` Bag inicializado pelo arquivo de dados TYTX complementar. X e Y são deslocamentos de pixel, rotação é em graus e zoom é um fator de escala. O painel restringe o zoom a 0,5–3 em passos de 0,01.

Um `dataFormula` lê os mesmos quatro caminhos e produz uma declaração de transformação CSS. O cartão filho lê essa declaração através de sua `style` vinculação, portanto o palco permanece fixo enquanto o cartão se move. Os campos numéricos e o comando de reposição escrevem nos mesmos caminhos de pose. Os campos exigem valores porque a superfície de gesto precisa de números finitos.

O método `onEnd` Logic nomeado recebe os quatro valores finais e os registra em Data. Um gesto estacionário ou um cancelamento não o executa. O módulo Logic é compartilhado pelas versões Python e JavaScript.
