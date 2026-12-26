# Sankey

Mostrar um orçamento mensal como fluxos entre nós.

## Experimente

Altere um **Valor**. O link se amplia ou se estreita. Renomeie um **Para** value: o nó é renomeado ou um novo nó aparece.

Faça um loop, por exemplo defina **Para** da `Savings` → `Pension` linha para `Salary`. A área do gráfico mostra um erro ao nomear o ciclo. Desfaça a alteração e o gráfico retorna.

Esvazie um valor: esse link é omitido, nunca desenhado como zero.

## Leia as declarações

- `captionField='source'` é a origem de um link e `secondCaptionField='target'` seu destino. A medida única `amount` é sua largura.
- Os nós são os nomes distintos encontrados em ambas as colunas. Eles não são declarados em nenhum outro lugar.
- Um ciclo não pode ser desenhado por um sankey. O gráfico o relata em vez de ficar em branco.
- Um valor negativo também é um erro.
- Apenas o mecanismo ECharts desenha um sankey.

## O que isso ensina

Um gráfico pode ser construído a partir de linhas que descrevem relações. A grade edita as relações e o gráfico deriva os nós.
