# Snapshots mensais

> **O que você aprende**
> Use o configurador de gráfico compartilhado para mostrar snapshots mensais preparados.

O exemplo cria doze meses de linhas de amostra em um Bag. Cada linha contém uma data, região, receita, margem e classificação. Esses são valores de demonstração preparados, não o relatório de banco de dados ativo.

`timeField` identifica a data e `timeStep="month"` seleciona um quadro mensal. Mova o controle deslizante ou pressione Play para alterar o quadro visível. O gráfico seleciona linhas; ele não calcula agregados mensais.

Abra as configurações do gráfico para escolher medidas ou alterar o período. Desativar a filtragem de tempo restaura todas as linhas. Para uPlot, selecione um gráfico de linhas e a classificação numérica como a categoria.

Data e configuração do gráfico são Bags: alterar qualquer um deles atualiza o gráfico. Desanexe Example, Explanation ou Code para compará-los lado a lado sem reiniciar o exemplo.
