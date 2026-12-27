# Gráfico de pizza radial

Exiba um orçamento corporativo, departamento > equipe > item de custo, como anéis concêntricos.

## Experimente

Escolha um pai no seletor. A grade mostra os filhos desse pai. Edite um **Valor** de um item de custo: seu arco e os arcos de todos os pais acima dele mudam.

Esvazie um valor: esse item de custo é omitido. Uma equipe cujos itens estão todos vazios também é omitida.

Escolha **Engenharia** e digite um valor em uma linha de equipe. A área do gráfico mostra um erro que nomeia a equipe: o valor de um pai é a soma de seus filhos, portanto um pai não pode carregar a medida. Esvazie a célula e o gráfico volta.

Clique em um arco para ampliá-lo. Clique no centro para voltar.

## Leia as declarações

- `rowMode='attributes'` é obrigatório. Cada nó carrega `name` e `amount` como atributos. `rowMode='values'` mostra um erro.
- Um nó cujo valor é um Bag é um pai e seus nós aninhados são seus filhos, em qualquer profundidade. Qualquer outro nó é uma folha.
- `measure='amount'` nomeia a única medida. Apenas as folhas a carregam. Uma folha negativa mostra um erro.
- Os nós de nível superior recebem uma cor cada um e seus descendentes a herdam. O nível superior é o primeiro anel, o centro contém a raiz.
- O gráfico lê todo o Bag aninhado. Uma alteração em qualquer profundidade o redesenha.
- Apenas o mecanismo ECharts desenha um gráfico de pizza radial.

## O que isso ensina

O mesmo Bag aninhado desenha um mapa em árvore ou um gráfico de pizza radial: apenas o elemento muda, `chartTreemap` ou `chartSunburst`A hierarquia pertence aos dados, não ao gráfico.
