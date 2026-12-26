# Radar

Compare produtos em cinco critérios.

## Experimente

Edite uma pontuação na grade. O polígono desse produto se move no eixo desse critério.

Cada eixo termina na maior pontuação em sua coluna. **Velocidade** é diferente: seu máximo é fixo em 10 nas opções da série, portanto diminuir todas as pontuações de velocidade não a redimensiona.

Esvazie uma célula: o produto perde seu polígono. Um polígono precisa de um valor em cada eixo, e um vértice vazio ficaria no centro como um zero.

## Leia as declarações

- Cada linha é um polígono. `captionField='product'` o nomeia na legenda e na dica de ferramenta.
- Cada medida é um eixo. `measures` lista os critérios; a legenda em `seriesOptions` é o nome do eixo.
- `seriesOptions` pode carregar `min` e `max` para uma medida. Sem eles, o eixo segue os dados.
- A grade e o gráfico leem o mesmo `.rows` Bag, portanto uma edição atinge ambos.
- Apenas o mecanismo ECharts desenha um radar.

## O que isso ensina

As colunas de medida decidem a forma do gráfico. Adicionar uma coluna numérica a `measures` adiciona um eixo.
