# Análise de microfone

> **O que você aprende**
>
> Conecte uma fonte de dados de navegador ativo a gráficos compartilhados: o analisador de áudio escreve
> forma de onda e espectro como matrizes numéricas em Data, e os gráficos observam esses valores.

## Experimente

Pressione **Play** e conceda acesso ao microfone. Fale ou faça um som: a forma de onda mostra amplitude ao longo do tempo, enquanto o espectro mostra energia por frequência. Pressione **Stop** para liberar o microfone. HTTPS ou localhost é obrigatório.

## Siga o código

`main()` declara os controles e painéis de gráficos. `audioAnalyser` possui captura de microfone e publica suas saídas através de bindings. Os gráficos leem os mesmos caminhos de Data; o exemplo não desenha amostras com código DOM da aplicação.

O tamanho da FFT controla a janela de análise e a resolução de frequência. A taxa de atualização controla com que frequência as amostras chegam aos gráficos. A escala em dB é relativa ao sinal digital, não calibrada em pressão sonora. O processamento de microfone do navegador pode afetar as medições.

## Privacidade e ciclo de vida

A captura começa somente após Play. O áudio fica no navegador: este exemplo não o registra nem o envia. Stop libera a captura. A permissão do microfone e os dispositivos disponíveis dependem do navegador e do sistema operacional.

## Leia ao lado do exemplo ativo

Arraste o rótulo da guia Example, Explanation ou Code para fora da faixa para organizar painéis flutuantes lado a lado. Feche uma janela flutuante para retornar seu painel à guia.

## Um nó por snapshot

Cada saída é um nó Data contendo uma matriz. Com tamanho de FFT 1024, waveform contém 1024 números e spectrum contém 512; estes não são 1536 nós Bag. Cada frame substitui as matrizes, ativando os bindings existentes. Os gráficos mantêm suas instâncias de componente e renderer. Uma matriz vazia significa que ainda não há amostras.

`signal_chart()` reutiliza a mesma declaração para ambos os gráficos. `rowMode="samples"`
seleciona a entrada de matriz compartilhada. X é o índice de amostra multiplicado por `sampleStep`: 1000 / taxa de amostragem fornece milissegundos; taxa de amostragem / tamanho da FFT fornece hertz. As fórmulas são executadas antes da renderização (`_init=True`), fornecendo um incremento de 1 até que a captura forneça uma taxa de amostragem. O arquivo Data compartilhado define o estado inicial parado, o piso do espectro e as opções de série para todos os três servidores. Até que o analisador publique seu primeiro quadro, os gráficos mostram “Sem dados para exibir“. Os valores do espectro abaixo do piso configurado, incluindo silêncio, tornam-se −100 dB. As opções de série permanecem uma pequena Bag de configuração, separada das amostras. O exemplo usa `chartView` diretamente: o configurador ChartPane baseado em linhas não é aplicável a esses instantâneos de sinal.

## Eixos estáveis

A amplitude da forma de onda fica entre -1 e +1; o espectro fica entre minimumDb e 0 dB. Os instantâneos silenciosos e altos permanecem, portanto, visualmente comparáveis.
`sampleMin` e `sampleMax` definem esses intervalos no componente de gráfico compartilhado. A extensão horizontal muda apenas com o tamanho da FFT ou taxa de amostragem, nunca com a amplitude do sinal.


## O contexto torna o bloco reutilizável

O contêiner principal tem `datapath="audio"`. Seus controles e analisador usam bindings relativos, como `^.running` e `^.waveform.samples`. Cada gráfico recebe um contêiner com seu próprio caminho de dados relativo: `.waveform` ou `.spectrum`. Dentro de
`signal_chart`, os nomes nunca mudam: `.samples`, `^.step` e `^.options`. Mover o contêiner move seu contexto Data; o auxiliar não constrói caminhos nem conhece o nome da sua instância. Os arrays de amostra, portanto, vivem em
`audio.waveform.samples` e `audio.spectrum.samples`.

Os dois seletores numéricos usam o mesmo padrão: `.fftSize` e `.frameRate` são contextos de instância; `number_choice` lê `.choice` e calcula `.value`.
