# Guias de cartão

Um novo operador assume o pedido da North Workshop por doze luzes. O cartão do cliente identifica quem pode aprovar alterações; cartões de endereço de entrega e aninhados especificam quando e onde as mercadorias devem chegar. Um resumo de handover ao vivo segue o rascunho.

## Experimente o fluxo de trabalho completo

1. Abrir **Guia para North Workshop Ltd** usando o botão de informações. Leia a
   orientação sobre o contato de compras, e-mail e telefone, depois feche com Escape.
2. Altere o contato para **Sam Taylor** e a cidade de entrega para **Bath**.
3. Abrir **Guia para Plano de entrega**. Seus parágrafos de destino atual e contato
   usam esses valores, seguidos pela lista de verificação de reserva de transportadora.
4. Marcar Entrega **Revisado**, dobre-o e abra seu guia do
   cabeçalho retido. Ler as instruções não expande o cartão nem altera o rascunho.
5. Expanda a entrega e abra **Guia para Endereço do Workshop**. Explica todos os seis
   campos de destino e fornece um exemplo significativo de portão/baía de carregamento.
6. Desativar **Mostrar guia de entrega**: o guia vazio não tem botão de informações.
   Restaure-o e recarregue os cartões. Edições, marcas de revisão e estados de dobra permanecem.

Os guias de cliente e endereço são valores Markdown em `06-card_guides_data.tytx`. Cada cartão usa `doc="^.guide"` relativo ao seu próprio caminho de dados, mantendo o conteúdo do documento de exemplo fora das declarações Python e JavaScript. O guia de entrega é um valor de Dados produzido por uma dataFormula ordinária a partir do cliente, destino e contato; doc="^.guide" a segue. Não há linguagem de modelo de cartão separada ou doc_kw mesclagem implícita. Se esses valores de Dados mudarem enquanto o popup está aberto, seu conteúdo será atualizado sem alterar os Dados comerciais.

## Origem e escopo

Python @source guided_cards constrói os cartões de cliente e entrega;
guided_delivery fornece campos de entrega e o cartão aninhado; guided_address
fornece o formulário de endereço completo. Todos os três são mostrados em Código com gêmeos JavaScript. Abrir/fechar um guia não faz RPC. O botão de informações é um botão nativo; Enter/Espaço o ativam, Escape ou Fechar retorna o foco e cliques externos o descartam.

Este incremento exibe Markdown somente leitura na página. HTML bruto é mostrado como texto e esquemas de URL inseguros são rejeitados pelo renderizador Markdown compartilhado. O arquivo compartilhado de endereços de documentação, seções de manual, notas editáveis, idiomas e permissões permanece um recurso separado de incremento resources/Kajenn explicitamente selecionado pelo proprietário. Nenhum arquivo, edição ou persistência de registro de cliente é simulada aqui.
