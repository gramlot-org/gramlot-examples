# Conjuntos de clientes

Pressione **Adicionar João**, **Adicionar Marcos** e **Adicionar Fred**. Cada botão adiciona uma coluna de caixa de seleção à mesma grade. Marque um cliente para João e Fred: os conjuntos são independentes. Pressionar Adicionar novamente mantém as associações existentes.

## Os dados

O arquivo complementar `_data.tytx` fornece três registros de clientes, uma coluna Clientes inicial e três strings vazias abaixo de `sample.sets`. O exemplo não usa banco de dados ou endpoint. Cada conjunto armazena IDs de clientes como texto separado por vírgulas; uma string vazia significa sem membros. Os valores abaixo da grade mostram essas strings através de associações ordinárias.

## Adicionando uma coluna

Tanto as páginas Python quanto JavaScript usam o método compartilhado `addSet` Logic no complemento JavaScript. Ele altera a estrutura **Bag**, que a grade já observa. Ele não reconstrói a grade nem modifica registros de clientes.

As colunas de caixa de seleção vêm primeiro, com legendas compactas J, M e F. Seu `title` retém o nome completo para dicas de ferramentas e rótulos acessíveis.

Os atributos da coluna são:

- `check='multiple'`: caixas de seleção de associação independentes.
- `checked='^.sets.john'`: a string Data lida e atualizada por essa coluna, relativa ao caminho de dados da grade.
- `checkedField='id'`: o campo de linha identificando um cliente; não é o nome exibido.

Uma estrutura de grade declarativa pode usar os mesmos atributos:

```python
struct.column('john', name='John', check='multiple',
              checked='^.sets.john', checkedField='id')
```

Adicionar ou remover um ID substitui a string Data, então associações e outras grades observando o mesmo conjunto também são atualizadas. A associação usa literal `(',' + value + ',').includes(',' + id + ',')`: `C1` não corresponde `C10`, e a pontuação não é uma expressão regular. Os IDs devem ser strings não vazias sem vírgulas.

## Escopo

Esta lição altera a associação de um cliente visível por vez; não precisa que todos os registros sejam carregados. Os IDs ausentes nas linhas carregadas atualmente permanecem no conjunto. Remover uma coluna da estrutura não apaga sua string Data. Essas colunas externas não são campos de linha e são excluídas da classificação e pesquisa de campo ordinária. Atribuição em massa, uniões e diferenças estão fora desta lição.

## Combinar conjuntos com pesquisa

Primeiro adicione as colunas e atribua Acme a João e Fred, Birch apenas a João e Cedar apenas a Fred.

- **João** mostra Acme e Birch, incluindo clientes compartilhados com outros vendedores.
- **João e Fred** mostra apenas Acme: interseção, não união.
- **Todos** remove apenas o filtro de conjunto; associações e qualquer pesquisa permanecem inalteradas.

Digite `Birch` no campo de pesquisa da grade. João ainda mostra Birch, enquanto João e Fred não mostra linhas. Escolha Tutti: Birch permanece visível porque a pesquisa ainda se aplica. Limpe a pesquisa para ver todos os clientes novamente.

O parâmetro associado ordinário `setFilter` contém campos de coluna de caixa de seleção: `john`, `john,fred`, ou uma cadeia vazia. O `filterSets` método garante que essas colunas existam antes de alterá-lo. A grade resolve seus `checked` caminhos e combina suas associações de ID com AND. Sua base `filter`, pesquisa e contribuição de conjunto permanecem separadas; limpar ou substituir um não apaga os outros.

Se você desmarcar João enquanto exibe João, essa linha desaparece imediatamente da visualização mas permanece no Bag de clientes. Alterações externas nas cadeias de conjunto também atualizam a visualização. Nenhuma linha é copiada, deletada ou reescrita pela filtragem.

A filtragem de conjunto atualmente exige um Bag residente completo. Uma grade com `windowInfo` rejeita uma `setFilter` não vazia em vez de fingir que linhas carregadas são o resultado completo. A filtragem de conjunto remoto exige um contrato de provedor futuro.
