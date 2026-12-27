# Treemap

Mostra um orçamento da empresa, departamento > equipe > item de custo, como retângulos aninhados.

## Experimente

Escolha um pai no seletor. A grade mostra os filhos desse pai. Edite um **Valor** de um item de custo: seu retângulo e o retângulo de todos os pais acima dele mudam.

Esvazie um valor: esse item de custo é omitido. Uma equipe cujos itens estão todos vazios também é omitida.

Escolha **Engenharia** e digite um valor em uma linha de equipe. A área do gráfico mostra um erro que nomeia a equipe: o valor de um pai é a soma de seus filhos, portanto um pai não pode carregar a medida. Esvazie a célula e o gráfico retorna.

Clique em um retângulo para detalhar. A trilha de navegação na parte inferior sobe novamente.

## Leia as declarações

- `rowMode='attributes'` é obrigatório. Cada nó carrega `name` e `amount` como atributos. `rowMode='values'` mostra um erro.
- Um nó cujo valor é uma Bag é um pai e seus nós aninhados são seus filhos, em qualquer profundidade. Qualquer outro nó é uma folha.
- `measure='amount'` nomeia a medida única. Apenas as folhas a carregam. Uma folha negativa mostra um erro.
- Os nós de nível superior recebem uma cor cada e seus descendentes a herdam.
- O gráfico lê a Bag aninhada inteira. Uma mudança em qualquer profundidade o redesenha.
- Apenas o mecanismo ECharts desenha um treemap.

## O que isso ensina

Uma hierarquia é uma Bag aninhada. O gráfico soma os ramos. A grade edita um ramo por vez, portanto cada ramo tem sua própria grade e o seletor mostra um deles.
