# Quando um gráfico não pode ser desenhado

Remova uma coluna que um gráfico necessita e veja o que a substitui.

## Experimente

Defina **Coluna de fecho** para Nenhum. O candlestick precisa de quatro medidas: no lugar do gráfico, um aviso diz que recebeu três. Pressione **Mais informações**: o diálogo diz o que está errado, o que era esperado, o que foi recebido e como corrigi-lo, depois lista as colunas que o candlestick lê.

Defina **Medidas de barras** para Nenhum. Um gráfico de barras sem medidas não desenha nada, então diz isso.

Defina **Coluna de fecho** para Volume. O gráfico é desenhado novamente: o elemento apenas verifica se cada função tem uma coluna, não o que a coluna significa.

## Leia as declarações

- `chartCandlestick(open=…, high=…, low=…, close='^.close')`: cada medida é seu próprio atributo. Aqui `close` segue um caminho de Data, então a seleção o altera.
- `chartBar(measures='^.measures')`: uma lista de medidas, separadas por vírgula.
- `filteringSelect(value='^.closeChoice', values='^.closeValues', separator='|')`: o campo guarda um código. Um código não pode estar vazio, por isso Nenhum tem o código `none`. Uma `dataFormula` escreve a cadeia vazia em `.close` para `none`. O separador `|` mantém `open,close` como um único código.
- O Builder rejeita um elemento sem um atributo obrigatório. Um valor que chega em tempo de execução, como um vazio `close`, é verificado quando o gráfico é desenhado.
- Um aviso de erro tem um ícone vermelho; um aviso que apenas informa, como nenhum dado a exibir, tem um cinza.

## O que isso ensina

Um gráfico que não é desenhado sempre diz o porquê. A explicação vem da sintaxe que cada tipo de gráfico declara.
