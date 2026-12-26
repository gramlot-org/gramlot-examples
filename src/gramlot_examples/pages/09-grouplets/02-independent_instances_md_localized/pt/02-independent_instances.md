# Editores de endereço independentes

Edite o endereço de entrega de um pedido enquanto seu endereço de cobrança permanece inalterado.

## Por que usar um grouplet aqui?

Uma @source address_fields method constrói dois editores completos em caminhos order.billing e order.shipping separados. As visualizações de roteamento seguem os dados sem chamadas RPC adicionais.

Este é um cenário de negócio editável, com campos completos e uma visualização ao vivo. Os mesmos mecanismos Source/Data tipados lidam com todas as entradas e atualizações. Cada método Python necessário `@source` é visível no Código; a página JavaScript é equivalente.

## Experimente

Edite o endereço de entrega de um pedido enquanto seu endereço de cobrança permanece inalterado. Edite vários campos e compare a visualização. Os campos de texto são atualizados conforme você digita. Abra o Inspector para ver os caminhos de dados distintos. Recarregar a página do navegador redefine o exemplo; não há salvamento em banco de dados nesta lição.

## Referência legada

GenroPy `test_grouplets/01_grouplet_basics.py` demonstra editores completos de endereço e contato, caminhos de valor explícitos e grouplets simultâneos. O caso aninhado também usa a lição composição/escopo relativo de `08_grouplet_edge_cases.py` e
`resources/grouplets/examples/recursive_grouplet.py`. Estes exemplos usam métodos `@source` explícitos de Gramlot. Isso não significa que o carregador de recursos antigo ou as abas recursivas de carregamento sob demanda tenham sido migrados.

## Limite

Grouplets compõem seções editáveis. Eles não fornecem por si próprios salvamento/cancelamento de formulário, persistência de banco de dados, assistente ou grade. Os painéis aqui são layout e CSS ordinários, não implementações de GroupletCard ou GroupletForm.
