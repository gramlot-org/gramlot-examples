# Coordenadas paralelas

Compare carros em cinco eixos numéricos.

## Experimente

Edite um valor na grade. A linha daquele carro se curva no eixo dessa coluna. Arraste ao longo de um eixo no gráfico para pincelar as linhas que passam por esse intervalo.

Esvazie uma célula: a linha não tem ponto naquele eixo, nunca um zero.

## Leia as declarações

- Cada linha é uma polilinha. `captionField='car'` é seu nome na dica de ferramenta.
- Cada medida em `measures` é um eixo vertical, nomeado por sua legenda em `seriesOptions`.
- `seriesOptions` pode levar `min` e `max` para uma medida; caso contrário, o eixo segue os dados.
- O gráfico e a grade leem a mesma `.rows` Bag.
- Apenas o mecanismo ECharts desenha coordenadas paralelas.

## O que isto ensina

Eixos com unidades diferentes ficam lado a lado porque cada um tem sua própria escala. O gráfico mostra como as linhas se comparam, não o tamanho de um total.
