# Publicar a partir de uma família de páginas

A mesma lição do cliente é executada em um iframe direto, dentro de um iframe intermediário e em janelas conectadas abertas independentemente. A galeria é a página primária: ela é proprietária do único WebSocket físico. As janelas abertas mantêm seu opener através de rel="opener"; elas pertencem à mesma família Gramlot.

1. Carregue o cliente 1 no iframe direto.
2. Carregue o cliente 2 no iframe aninhado. O iframe direto ainda mostra o cliente 1.
3. Abra uma janela de cliente conectada e carregue o cliente 2 lá.
4. Use Abra uma cópia conectada dentro do iframe aninhado, depois na nova janela,
   para criar outra geração. Carregue o cliente 1 e depois tente 99.
5. Feche uma janela intermediária: suas próprias janelas filhas fecham; os frames irmãos
   permanecem utilizáveis. Fechar a galeria primária fecha todos os descendentes conectados.

Cada página de cliente tem um pageId distinto e seu próprio Bag PageStore. Seu botão usa gramlot.publish({topic: 'load_customer', server: true}, {pkey}}) inalterado. O protocolo de família compartilhada roteia a publicação através dos pais para a primária e depois para o servidor. Omitir pageId direciona o armazenamento do remetente, não o armazenamento da primária. A aceitação e as alterações do binder retornam para o filho correto.

O PageStore do cliente e seu controlador inscrito estão na lição anterior, 02_customer_lookup.py. O contêiner intermediário é 04_nested_branch.py; não adiciona transporte ou código de mensagens de aplicativo. Toda interface de usuário é Source Gramlot ordinário. Nenhum worker, WebSocket construído manualmente ou protocolo postMessage paralelo é usado.

Para inspecionar o transporte, abra o painel de rede do navegador para a primária: há um WebSocket para gramlot/store. As páginas filhas não abrem seus próprios sockets.
