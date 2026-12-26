# Funil

Mostre os estágios de um pipeline de vendas como um funil.

## Experimente

Edite um número na coluna **Deals** : clique duas vezes na célula, digite, pressione Enter. O funil é redesenhado com a nova largura. Esvazie uma célula: esse estágio desaparece do funil; nunca é desenhado como zero. Digite `0` para desenhar um zero.

Os estágios mantêm a ordem das linhas. O gráfico não as ordena.

## Leia as declarações

- `frameGrid(storepath='.rows', rowMode='values')` e `chartFunnel(storepath='.rows', rowMode='values')` leia o mesmo Data Bag. Uma edição de célula escreve esse Bag e ambos são redesenhados.
- `chartFunnel` usa `captionField` como o nome do estágio e uma medida: `measure='deals'` a nomeia.
- `seriesOptions='^.options'` contém a legenda da medida (`Deals`) mostrada na dica de ferramenta.
- Um valor negativo é um erro mostrado na área do gráfico.
- Apenas o mecanismo ECharts desenha um funil.

## O que isso ensina

Um tipo de gráfico muda como as mesmas linhas são desenhadas. Os dados, a grade e os bindings permanecem iguais.
