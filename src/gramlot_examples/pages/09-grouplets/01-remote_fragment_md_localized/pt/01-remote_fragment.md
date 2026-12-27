# Detalhes do cliente

Altere o tipo de cliente, edite os detalhes de contato e retorne ao tipo anterior: seu rascunho permanece disponível.

## Por que usar um grouplet aqui?

Um parâmetro remoto seleciona os campos do cliente. Os dados de contato comuns permanecem compartilhados com uma visualização ao vivo; alternar o fragmento não descarta o rascunho.

Este é um cenário de negócios editável, com campos completos e uma visualização ao vivo. Os mesmos mecanismos de Source/Data tipados tratam todas as entradas e atualizações. Cada método Python necessário `@source` é visível em Code; a página JavaScript é equivalente.

## Experimente

Altere o tipo de cliente, edite os detalhes de contato e retorne ao tipo anterior: seu rascunho permanece disponível. Edite vários campos e compare a visualização. Os campos de texto são atualizados enquanto você digita. Abra o Inspector para ver os caminhos de Data distintos. Recarregar a página do navegador redefine o exemplo; não há salvamento de banco de dados nesta lição.

## Referência herdada

GenroPy `test_grouplets/01_grouplet_basics.py` demonstra editores completos de endereço e contato, caminhos de valor explícitos e grouplets simultâneos. O caso aninhado também usa a lição composition/relative-scope de `08_grouplet_edge_cases.py` e
`resources/grouplets/examples/recursive_grouplet.py`. Estes exemplos usam métodos `@source` explícitos de Gramlot. Isso não significa que o carregador de recursos antigo ou as abas recursivas de carregamento sob demanda tenham sido migrados.

## Limite

Grouplets compõem seções editáveis. Eles não fornecem por si só save/cancel do formulário, persistência de banco de dados, assistente ou grade. Os painéis aqui são layout e CSS ordinários, não implementações de GroupletCard ou GroupletForm.
