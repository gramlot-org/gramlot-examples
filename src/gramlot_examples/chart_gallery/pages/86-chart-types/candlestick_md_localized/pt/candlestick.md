# Vela

Acompanhe uma ação ao longo de vinte dias de negociação.

## Experimente

Edite um preço na grade. A vela desse dia se move.

Esvazie uma célula: o dia desaparece do gráfico. Um preço vazio não é um preço, nunca é desenhado como zero.

## Leia as declarações

- Cada linha é uma vela. `captionField='day'` é a categoria no eixo horizontal, na ordem das linhas.
- `chartCandlestick` assume um atributo por medida: `open`, `high`, `low` e `close`. Todos os quatro são obrigatórios: o Builder rejeita o elemento sem um.
- `upColor` e `downColor` no `seriesOptions` do primeiro conjunto de medidas definem as cores da vela. Sem eles, o ECharts usa os seus próprios.
- A grade e o gráfico leem o mesmo `.rows` Bag, portanto uma edição atinge ambos.
- Apenas o mecanismo ECharts desenha uma vela.

## O que isto ensina

Cada atributo nomeia a coluna de uma medida. O tipo de gráfico não examina os nomes das colunas.
