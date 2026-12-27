# Fornecedor principal

Escolha um fornecedor usando a primeira coluna. **ID selecionado** mostra o valor armazenado em `product.primary_supplier_id`inicialmente `SUP02`. Clicar nesse botão de rádio novamente o mantém selecionado. Procure por outro fornecedor: o ID escolhido permanece inalterado mesmo quando sua linha desaparece. Limpe a pesquisa para ver seu botão de rádio selecionado novamente.

## A declaração

- `check="single"` usa um botão de rádio em vez de uma caixa de seleção de múltipla escolha.
- `checked="^product.primary_supplier_id"` vincula um ID escalar na linha do produto.
- `checkedField="supplier_id"` lê a identidade de cada linha de fornecedor.
- `primary` nomeia a coluna de apresentação; não adiciona campos booleanos aos fornecedores.

Uma atualização externa do Data altera o botão de rádio selecionado. Um valor vazio significa nenhuma escolha. IDs de texto e numéricos mantêm seu tipo: `12` e `"12"` são diferentes. Os dados de exemplo são compartilhados por Python e JavaScript; nenhum ponto de extremidade é necessário.

A interação também funciona em lojas parciais/com janela: seleções não carregadas são retidas, e linhas recém-carregadas comparam seu ID com o mesmo valor vinculado. Apenas um ID é necessário, portanto esta operação não exige o carregamento de todos os fornecedores. O exemplo usa um pequeno armazenamento completo para pesquisa local. Altera apenas o Data; a persistência do produto usa o mecanismo de formulário/salvamento comum da aplicação.
