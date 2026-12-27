# Gráfico de caixa

Compare a distribuição de pontuações de cinco equipes.

## Experimente

Edite uma estatística na grade. A caixa dessa equipe muda.

Faça uma linha diminuir, por exemplo um Q1 acima da mediana: o gráfico mostra um erro que nomeia a equipe.

Esvazie uma célula: a equipe desaparece do gráfico.

## Leia as declarações

- Cada linha é uma caixa. `captionField='group'` é a categoria no eixo horizontal.
- `chartBoxplot` toma um atributo por estatística: `min`, `q1`, `median`, `q3` e `max`. Aqui eles nomeiam as colunas `minimum`, `q1`, `median`, `q3` e `maximum`. Todos os cinco são obrigatórios.
- O gráfico não calcula estatísticas. Dados brutos não são aceitos: o host fornece os cinco valores por caixa.
- A grade e o gráfico leem o mesmo `.rows` Bag, portanto uma edição atinge ambos.
- Apenas o mecanismo ECharts desenha um gráfico de caixa.

## O que isto ensina

Um gráfico de caixa é desenhado a partir de valores de resumo. Calculá-los a partir de amostras brutas pertence ao fluxo ascendente do gráfico.
