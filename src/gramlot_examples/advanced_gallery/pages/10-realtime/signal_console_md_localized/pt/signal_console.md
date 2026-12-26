# Controle remoto de sinal

Alterar **Uma frequência** aqui e observe a frequência e o gráfico no laboratório abaixo. Selecione **Multiplicar** e compare o pico relatado com o sinal misto. O console começa em 5 Hz, fase zero para B e subtração, portanto a primeira conexão é visível.

## Como funciona

O console e o laboratório incorporado são duas páginas do Gramlot. Cada um possui seus próprios dados. O iframe copia quatro caminhos explícitos do console quando se conecta e sempre que mudam.

- `lab.a.params.frequency` define a primeira frequência.
- `lab.b.params.phase` define a segunda fase.
- `lab.mix.operation` seleciona o cálculo.
- `lab.running` inicia ou pausa a animação.

Essas entradas viajam em uma direção. Uma edição local dentro do laboratório permanece local até que o console envie outra alteração para esse caminho. O canal de retorno é um separado `dataSubscriber` que copia `lab.result.peak` do iframe em `lab.readback` nesta página. O console recebe o pico sem receber nenhuma matriz de amostra.
