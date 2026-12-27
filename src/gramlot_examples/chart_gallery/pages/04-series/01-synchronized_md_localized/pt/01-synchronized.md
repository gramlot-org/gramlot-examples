# Gráficos sincronizados

Leia duas medições no mesmo segundo com um cursor X compartilhado.

## Experimente

Mova-se no gráfico superior até o segundo 6. O gráfico inferior o acompanha na mesma posição X. Leia 16 m/s e 89 W em suas escalas separadas. Escolha **Separar** e mova novamente. Escolha **Vinculado** para restaurar o rastreamento.

## Como funciona

Ambas as visualizações leem as mesmas linhas. A primeira vincula suas opções de mecanismo a `^.options`e a segunda a `^.peer`. O seletor altera apenas `.peer.syncKey`. Chaves correspondentes vinculam os cursores X. Cada gráfico mantém sua própria escala Y.
