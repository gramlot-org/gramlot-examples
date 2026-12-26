# Agrupamentos aninhados

Edite o contato do site, endereço e notas de acesso, depois recarregue a seção composta sem perder o rascunho.

## Por que usar um agrupamento aqui?

A @source externa site_profile compõe contact_fields e address_fields em caminhos relativos. Uma recarga reconstrói esses fragmentos preservando seus Data editáveis.

Este é um cenário de negócio editável, com campos completos e uma visualização em tempo real. Os mesmos mecanismos de Source/Data tipados tratam todas as entradas e atualizações. Cada método Python necessário `@source` é visível em Code; a página JavaScript é equivalente.

## Experimente

Edite o contato do site, endereço e notas de acesso, então recarregue a seção composta sem perder o rascunho. Edite vários campos e compare a visualização. Os campos de texto atualizam conforme você digita. Abra o Inspector para ver os caminhos Data distintos. Recarregar a página do navegador redefine a amostra; não há salvamento de banco de dados nesta lição.

## Referência legada

GenroPy `test_grouplets/01_grouplet_basics.py` demonstra editores completos de endereço e contato, caminhos de valores explícitos e agrupamentos simultâneos. O caso aninhado também utiliza a lição de composição/escopo relativo de `08_grouplet_edge_cases.py` e
`resources/grouplets/examples/recursive_grouplet.py`. Estes exemplos usam métodos `@source` explícitos de Gramlot. Isso não significa que o carregador de recursos antigo ou as abas recursivas de carregamento sob demanda tenham sido migrados.

## Limite

Agrupamentos compõem seções editáveis. Eles não fornecem por si próprios salvamento/cancelamento de formulário, persistência de banco de dados, assistente ou grade. Os painéis aqui são layout e CSS ordinários, não implementações de GroupletCard ou GroupletForm.
