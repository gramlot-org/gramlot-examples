# Mapa de calor

Mostrar atividade por dia da semana e hora.

## Experimente

Editar um número em **Eventos**. A célula desse dia e hora muda de cor, e a escala de cores segue o novo mínimo e máximo dos dados.

Esvaziar uma célula: esse quadrado permanece em branco, nunca colorido como zero.

## Ler as declarações

- `captionField='day'` é a categoria X e `secondCaptionField='hour'` é a categoria Y. Ambas vêm das linhas.
- A única medida `events` é a cor da célula. A escala vai do menor ao maior valor presente.
- A cor da escala vem de `color` da medida em `seriesOptions`.
- Duas linhas com o mesmo dia e hora são um erro exibido na área do gráfico. Prepare uma linha por par.
- Apenas o mecanismo ECharts desenha um mapa de calor.

## O que isto ensina

A grade lista uma linha por célula; o gráfico as organiza em duas dimensões. Nenhum pivô é calculado.
