# Séries independentes

Compare dois instrumentos que relatam suas medições em momentos diferentes.

## Experimente

O pico de referência está no segundo 4. A sonda atinge seu máximo no segundo 6. Escolha **Relógio de referência** para alinhar ambos os picos por linha e, em seguida, retorne para **Relógio da sonda** para recuperar seu tempo real.

## Como funciona

A referência usa `captionField="second"`. O mapeamento em `.options.xFields.probe` seleciona a coluna X apenas para a sonda. Seus valores Y nunca mudam. Ambas as colunas contêm segundos estritamente crescentes. Tratar o número da linha como um carimbo de tempo compartilhado ocultaria o atraso.
