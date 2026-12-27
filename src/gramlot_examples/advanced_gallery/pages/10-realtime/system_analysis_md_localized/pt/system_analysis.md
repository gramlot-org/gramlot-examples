# Monitor do sistema

> **O que você aprende**
>
> Um pequeno intervalo de servidor emite um pulso em Data. Um dataController normal visita
> um manipulador em uma lista circular fixa. O manipulador retorna um Bag; o controlador
> escreve o resultado em associações de Data e WebSocket que atualizam as visualizações.

## Experimente

No Node ou Bun, este exemplo requer o pacote opcional `systeminformation`. Instale-o no servidor com `npm install systeminformation@latest` ou `bun add systeminformation@latest` e reinicie a galeria. O pacote só é carregado na primeira medição. Se estiver ausente, a página mostra como instalá-lo.

Núcleos de CPU, memória, processos e atividade de rede começam abertos. Mova, redimensione ou maximize suas janelas. **Adicionar painel** abre as outras visualizações. **Parar** desativa as leituras; **Reproduzir** as ativa novamente. Feche uma janela para parar suas leituras, a menos que outra janela aberta precise do mesmo manipulador.

Cada janela usa `constrainTo` com a referência Source do espaço de trabalho abaixo dos controles. Os percentuais referem-se ao espaço de trabalho, portanto os quatro painéis iniciais compartilham o espaço disponível e maximizar um deixa os controles de amostragem acessíveis.

**Marcar cada** é o intervalo entre posições na lista, não uma varredura inteira. A lista é construída uma vez e nunca encurtada quando painéis fecham. Cada marca avança uma posição, incluindo posições ignoradas; após a última, retorna à primeira. Um painel inativo não faz o próximo manipulador ser executado no mesmo instante.

## Leia as três classes

`Page`, `PageStore` e `PsutilHandler` aparecem consecutivamente neste módulo. Não há coletor separado oculto do painel de Código.

- `Page` compõe painéis flutuantes compartilhados, gráficos, grades e a barra de ferramentas. Seu
  `readings` mapeamento declara quais famílias de medição cada painel necessita.
- `PageStore.main()` constrói a lista de manipuladores único e declara o controlador
  observando `clock.tick`. `clock.index` registra a próxima posição em Data.
- `PsutilHandler` fornece os `psutil_*` métodos. Cada método coleta uma família
  e retorna um novo Bag. Não escreve em Data da página.

## Siga um instante

```text
example's asyncio interval → clock.tick → dataController
  → next position in the circular list
  → running and a related panel open?
  → handler returns Bag → controller updates metrics
  → WebSocket deltas → chartView / frameGrid
```

O intervalo é a tarefa de `on_startup`, o gancho de `PageStore` para trabalho que dura enquanto a página existir. O servidor inicia a tarefa em seu loop de eventos após
`main(root)`. O servidor cancela a tarefa quando a página fecha.
`asyncio.sleep()` dá ao loop de eventos tempo entre instantes. O controlador ordinário é executado sincronamente quando `clock.tick` muda. Não há `_timing` suporte ou serviço de temporizador no núcleo ou integração de servidor, e nenhuma sondagem de navegador ou confirmação de amostra.

A tarefa escreve Data com `await self.run_sync(...)`. O servidor executa essa função no mesmo caminho e sob o mesmo bloqueio que alterações de controladores e associações. Assim, o temporizador e uma associação nunca modificam Data da página ao mesmo tempo.

A tarefa necessita de um loop de eventos que persista além da requisição. Uvicorn e Kajenn possuem esse loop. Flask e Django recusam abrir esta lição, com o erro "PageStore.on_startup necessita de um loop de eventos que persista além da requisição".

`control` mantém o estado em execução, intervalo, janela de histórico, limite de processo e estado do painel.
`metrics` mantém as linhas resultantes e o status. `clock` mantém o pulso e o cursor. Um leitor com falha escreve `error` e define em execução como falso. Play retoma o anel. Um leitor de taxa ignorada descarta sua linha de base para que reabrí-lo não reutilize um intervalo obsoleto.

## Bags e bindings

O navegador usa `datapath='monitor'` e bindings relativos. Bags vazios de gráfico/grade existem antes do primeiro snapshot assíncrono do servidor porque grades precisam de seu store quando se anexam. Alterações subsequentes de Data chegam através de `dataBinder`.

O controlador aplica apenas a família retornada. Pontos de histórico são anexados e podados, em vez de substituir todas as métricas. A leitura de capacidade do disco processa uma montagem por tick de uso, retendo as outras montagens; um tick de lista de partição remove montagens desaparecidas. Leitores compartilhados ocorrem uma vez no anel mesmo se dois painéis os usarem.

## Entenda as medições

Uma família pode envolver várias chamadas do SO: `process_iter` verifica todos os processos e é mais caro do que uma leitura de memória. O loop cede entre ticks, mas não pode interromper uma leitura psutil síncrona. As taxas de CPU e E/S usam o tempo decorrido monotônico de cada família; primeiras leituras e contadores zerados são desconhecidos, não zeros falsos. As linhas de base de CPU de processo usam PID mais tempo de criação. CPU de processo 100% significa um núcleo.

Históricos retêm 1, 5 ou 15 minutos, limitados a 1.801 pontos por série. RAM e swap são lidos separadamente, então seu gráfico combina os valores mais recentes disponíveis. RAM é
`total - available`; o RSS de processo pode contar páginas compartilhadas repetidamente. Totais de rede incluem loopback. Capacidades de montagem não são somadas. Conexões globais não são lidas.

## Execute localmente

Instale `gramlot-examples[system-monitor]` e use o inicializador de monitor Python local com WebSocket habilitado. A página é executada nos servidores Uvicorn e Kajenn. Ela mede a máquina do servidor, não o navegador. O tempo de coleta exclui transporte e renderização. Feche a página para cancelar seu intervalo.
