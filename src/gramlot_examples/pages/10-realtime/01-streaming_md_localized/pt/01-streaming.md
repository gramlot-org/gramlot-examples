# Ondas senoidais em transmissão

> **O que você aprende** — Pause ou altere a taxa de um sinal contínuo de 600 amostras.

Este é o exemplo original de onda senoidal contínua de 600 amostras. Escolha 2, 10, 30 ou 60 atualizações por segundo. Pause para inspecionar ou ampliar; retome para acompanhar novos dados. Reset reconstrói a seleção de amostra inicial.

O cliente comum `dataController` timer chama o companion `Logic.tick`. Ele remove a linha mais antiga e anexa uma nova amostra no mesmo Bag. Duas curvas com desfasamento compartilham as mesmas posições X. Alterar a taxa solicitada preserva as últimas 600 amostras. O contador de taxa observada mede atualizações do timer, não quadros renderizados.

O módulo de página `01-streaming.js` também contém a geração de sinal `Logic`; a renderização do gráfico é o componente compartilhado existente. Compare mecanismos compatíveis em Configurações de gráfico. Nenhum amostrador de servidor, WebSocket ou buffer de transmissão especial é introduzido.
