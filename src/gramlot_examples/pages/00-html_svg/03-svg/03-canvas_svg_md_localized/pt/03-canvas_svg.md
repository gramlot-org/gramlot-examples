# Mover nós e ramificações com canvasSvg

Os três grupos são irmãos em um SVG. Cada um tem um `moveId`. Os dois `moveParent` valores definem uma ramificação de A através de B para C. Tente mover A com Shift para mover o diagrama inteiro.

A linha e a curva usam `moveFrom` e `moveTo` para seguir seus pontos finais. Quando B se move, o final da linha e o início da curva o seguem. O primeiro ponto de controle da curva também se move com B.

- Arraste B e escolha **Desfazer** para reverter o movimento. Escolha **Refazer** para aplicá-lo novamente. Cada comando aparece apenas quando disponível.
- Ative **Mostrar grade** e mova B entre as linhas. A grade sozinha deixa o movimento livre.
- Ative **Encaixar na grade**, oculte a grade e arraste novamente. B ainda encaixa no passo de grade selecionado. Altere o passo de 10 para 20 unidades SVG e arraste novamente. Ao mover uma ramificação, C mantém sua distância de B.
- Use **Ampliar** até o desenho exceder a janela de exibição. Arraste o fundo para panoramizar, depois use **Reduzir zoom** ou aperte dois dedos para alterar a escala.
- Escolha **Restaurar layout** para retornar os nós às suas posições iniciais. Zoom, posição de rolagem e configurações de grade permanecem como estavam.

A tela fornece a barra de ferramentas. O SVG mantém os deslocamentos localmente. Vincule `moveOffsets` a um caminho Data quando outra parte da página precisar desses deslocamentos.
