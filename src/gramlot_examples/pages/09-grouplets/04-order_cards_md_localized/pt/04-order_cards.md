# Cartões de pedido

Prepare um pedido para doze lâmpadas de oficina: confirme o contato do cliente, verifique o endereço da fatura e organize a entrega à oficina. Cada cartão fornece um limite reconhecível para um grupo relacionado de campos. Seu cabeçalho permanece disponível quando os campos são recolhidos. O resumo abaixo sempre segue os mesmos Dados.

## Experimente o fluxo de trabalho completo

1. Altere o nome do cliente; o título do cartão e o resumo são atualizados juntos.
2. Corrija a cidade da oficina e as instruções de descarregamento. O endereço de cobrança permanece
   inalterado porque cada cartão tem seu próprio caminho de dados.
3. Marque **Revisado** em cada cabeçalho de cliente, fatura e entrega após verificar
   essa seção. A legenda é declarada com `checkboxLabel="Reviewed"`.
   O contador relata as três seções revisadas. A caixa de seleção externa Entrega revisada
   edita o mesmo estado do cabeçalho de entrega.
4. Recolha o endereço da oficina e depois seu pai de entrega. Reabra o pai: o
   permanece recolhido. Enter ou Espaço ativa a seta. Clicar no
   título expande o cartão. A caixa externa Recolher entrega também funciona.
5. Recarregue os cartões de pedido. Source é carregado novamente, mas os rascunhos, marcas de revisão e
   estados de recolhimento são restaurados a partir de Data. Recolher não faz nenhuma solicitação.

## Source e propriedade

`order_cards` retorna o cartão do cliente com campos autorais e dois cartões de endereço/entrega preenchidos remotamente. `order_delivery_fields` compõe o cartão de oficina aninhado. `order_address_fields` é reutilizado para cobrança e envio. Todas as definições Python
`@source` estão em Code, com uma página JavaScript equivalente.

O cabeçalho do cliente está no topo; o cabeçalho da fatura está à esquerda e o cabeçalho de entrega à direita. Cabeçalhos laterais recolhidos se organizam em uma linha. `title` usa uma vinculação comum; nenhum modelo de título específico do cartão é necessário. `collapsed` e `checkbox`
usam ponteiros graváveis ^ relativos ao caminho de dados de cada cartão. Parâmetros somente leitura/literais não adquirem um estado local separado. Os Dados de amostra são inicializados pelo `_data.tytx` acompanhante de mesmo nome padrão.

## Referência e escopo legados

Baseado em `projects/gnrcore/packages/test/webpages/gnrwdg/test_grouplet_card.py`, especialmente test_0_plain, test_3_sides, test_4_bound_state e test_5_nested, mais
`gnrjs/tests/grouplet_card.test.js` e `gnrpy/tests/web/grouplet_card_test.py`. Ao contrário dos caminhos de estado relativos ao chamador herdados, todos os parâmetros de cartão seguem a resolução de caminho de dados Gramlot comum. Use boolean collapsible/collapsed, não 'closed'.

Marcas de revisão são uma lista de verificação local, não validação ou confirmação em banco de dados. Este incremento ainda não inclui menu/Clear, documentação inline, useForm, autossave ou carregamento de perfil de recurso. Esses são incrementos planejados separados.
