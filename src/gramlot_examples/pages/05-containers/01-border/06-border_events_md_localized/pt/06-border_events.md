# Eventos de borda e controladores

**Experimente:** Abra ou feche uma gaveta e redimensione uma região. Compare os contadores de eventos e as cargas úteis para ver as notificações recebidas pelos controladores.

Suponha que você queira uma pequena mensagem de status sempre que alguém fechar um painel. Você não deveria precisar observar o HTML do navegador ou escrever um segundo manipulador de clique para a gaveta. O contêiner pode anunciar a mudança e sua página pode ouvir.

Esses anúncios são **eventos**. Um **dataController** é um pequeno trecho de lógica de página que é executado quando um evento ao qual se inscreve chega. Aqui, os controladores transformam eventos de gaveta e divisor em contadores e mensagens legíveis.

## Experimente

Feche Filtros e procure por **Eventos de visibilidade**. A contagem aumenta e a mensagem diz que a região esquerda está fechada. Abra novamente: você recebe outra mudança.

Arraste o separador esquerdo ou inferior lentamente, ou foque em um e use as teclas de seta. O painel acompanha sua mão imediatamente, mas **Redimensionamentos concluídos** muda quando você termina de arrastar. Isso é útil se sua aplicação deseja reagir ao tamanho final em vez de cada pequeno movimento.

Use **Ocultar Filtros dos Dados**. A região desaparece e o relatório de visibilidade também é atualizado. Um evento descreve uma mudança na interface, não apenas um clique particular do mouse. Desmarque para restaurar a visibilidade; a preferência própria de aberto ou fechado da gaveta é uma configuração separada.

## Lendo os detalhes extras

O texto estruturado abaixo de cada mensagem é a **carga útil**: do evento — os detalhes enviados com o anúncio. Para visibilidade, procure pela região e se ela está aberta. Para redimensionar, compare o tamanho anterior com o novo tamanho. Você não precisa memorizar o objeto inteiro.

## Conectando seu próprio controlador

O painel Filtros tem um nodeId de eventFilters. O subscribe_eventFilters_closable_change do controlador escuta seu anúncio de visibilidade. A outra inscrição eventWorkspace, o contêiner e splitter_resize, seu evento de redimensionamento concluído.

Leia o nome em três partes: inscrever-se, a identidade do componente e o evento. O controlador recebe os detalhes e escreve seu resultado em Data. Os contadores na tela são então atualizados por meio de ligações normais.

Nenhum evento é contado apenas porque a página inicia. Tente uma ação e observe o resultado: esta é uma conversa entre componentes existentes, não uma substituição pelo seu comportamento normal.

**Dados de exemplo:** `06-border_events_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; as vinculações tratam as edições posteriores.
