# Laboratório interativo de sinais

Duas ondas podem se cancelar mutuamente? Configure ambas as fontes como Seno a 3 Hz e amplitude 0,80. Configure A para 0° e B para 180°, com ambos os controles de ruído em zero. Escolha **Soma**. Os gráficos individuais ainda oscilam, mas o pico misturado arredonda para 0,000. Mova B de volta para 0° e o pico atinge 1,600.

## Tente

- Selecione até quatro geradores. Alterar a contagem preserva as configurações dos geradores inativos. **Subtrair de A** calcula A − B − C − D para quatro entradas. **Multiplicar** e **Média** também funcionam amostra por amostra.
- Compare uma onda senoidal de 16 Hz com 64 e 512 amostras por segundo. Cada janela abrange um segundo. A taxa de amostragem altera o número de pontos, independentemente da velocidade da animação. As bordas afiadas são amostradas diretamente e podem ter aliasing.
- Mova o ponteiro em um traço. Todos os gráficos seguem a mesma coordenada de tempo. As escalas de entrada são fixadas em ±1,5. A saída se redimensiona para se ajustar ao resultado.
- **Animar** avança a janela em um centésimo de segundo a cada 100 ms. Pause para comparar traços. O ruído é determinístico e se repete com a janela.
- Escolha um slot e **Salvar**. Altere uma forma de onda ou recarregue a página e escolha **Restaurar**. Os três slots vivem neste navegador para a origem atual. Restaurar pausa a animação e reconstrói as amostras a partir dos parâmetros salvos e da posição.

## Como funciona

O mesmo gerador é montado em `lab.a` através de `lab.d`. Cada um usa caminhos relativos para seus parâmetros, resumo, amostras e estilo. Uma fórmula observa o Bag de parâmetro local. O amostrador, o relógio e o grupo de cursor são intencionalmente compartilhados através de `lab.mix.rate`, `lab.offset`, `lab.step` e `lab.cursor`.

O misturador observa as quatro matrizes de amostras, a contagem ativa e a operação. Seu resultado orienta tanto o gráfico quanto o pico absoluto. Tente **Controle remoto de sinal** para alterar as mesmas entradas de uma segunda página.
