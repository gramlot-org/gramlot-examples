# Grouplets em fluxos de edição real

- [Integração de clientes: adaptar os detalhes do cliente](01-remote_fragment.md): Alterar tipo de cliente, editar detalhes de contato e retornar ao tipo anterior: seu rascunho permanece disponível.
- [Endereços de pedido: reutilizar um editor duas vezes](02-independent_instances.md): Editar o endereço de entrega de um pedido enquanto seu endereço de cobrança permanece inalterado.
- [Visita de serviço: compor um dossiê do local](03-nested_fragments.md): Editar o contato do local, endereço e notas de acesso, depois recarregar a seção composta sem perder o rascunho.

Com base nos testes legados de endereço/contato e grouplet aninhado. Cada página inclui métodos @source completos em Python, um gêmeo em JS e dados de exemplo. Use a compilação de desenvolvimento de grouplets correspondente. A edição de rascunho não implica salvamento em banco de dados.

## Análise de pedido com cards (g04)

Um dossiê completo de cliente/fatura/entrega demonstra cabeçalhos groupletCard, caixas de seleção de análise independentes, collapse aninhado, todos os lados do cabeçalho, @source de endereço compartilhado e uma atualização remota que preserva o rascunho. Ver 04-order_cards.md.


## Bancada de envio com ações de card (g05)

Uma bancada de envio completa adiciona ações de menu de cabeçalho personalizadas e Limpar confirmado. Tente limpeza pai/aninhada, Cancelar e o bloqueio de fatura; inspecione pedido, fatura, rastreamento e estados de dobra/análise preservados. @source em Python shipping_card e
shipping_address estão incluídos em Code, com explicação passo a passo.


## Transferência de cliente com guias inline (g06)

Formulários completos de cliente, entrega e endereço aninhado incluem guias Markdown significativos. As instruções de entrega nomeiam o contato/destino atual através de Data. Tente abertura por teclado, guias em cards dobrados, ocultação e recarga mantendo o rascunho. Os três métodos @source em Python necessários estão incluídos em Code.
