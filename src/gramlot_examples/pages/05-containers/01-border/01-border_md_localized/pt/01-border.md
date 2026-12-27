# Regiões de borda e divisores

**Experimente isto:** Redimensione Filtros e Detalhes enquanto edita o cliente. O centro ocupa o espaço restante e o resumo segue os Dados aceitos.

Imagine uma tela de cliente: filtros à esquerda, um formulário no meio e um resumo à direita. Você quer que as pessoas deem mais espaço ao formulário sem ter que fechar seu trabalho. É isso que um **borderContainer** ajuda você a construir.

Uma *region* é simplesmente uma de suas áreas: superior, inferior, esquerda, direita ou centro. O centro ocupa o espaço que resta. Você não precisa calcular sua largura.

## Experimente

Comece arrastando a linha fina ao lado dos filtros. Esta linha é um **splitter**. Conforme os filtros ficam mais largos, o formulário fica mais estreito. Solte-o onde você se sinta confortável: você mudou o layout, não o formulário.

Agora digite um nome de cliente com pelo menos dois caracteres e saia do campo. Veja o resumo. Ele mostra seu novo nome porque ambos os locais usam o mesmo valor armazenado. Em Gramlot, esses valores compartilhados são chamados **Data**.

Para um contraste útil, digite apenas uma letra. O campo relata que o nome é muito curto, enquanto o resumo mantém o último nome aceito. Redimensione o painel novamente: até a edição inacabada e inválida permanece no campo. Mover um separador não reconstrói o editor.

## Como você construiria isto

Primeiro crie um borderContainer. Adicione um contentPane para cada região que você precisa. Para um painel da esquerda, defina region como left, escolha uma largura inicial e ative splitter. Adicione outro painel com region definido como center para o formulário principal. Esse é o layout: nenhuma fórmula de redimensionamento para o centro é necessária.

Tamanhos mínimos e máximos mantêm um painel útil quando alguém arrasta demais. Um usuário de teclado pode focar um splitter e usar suas teclas de seta.

## Leve uma ideia com você

Um container organiza espaço; os campos continuam a possuir seu estado de edição. Use **Code** quando você quer encontrar as declarações de region, depois volte ao exemplo e tente uma largura diferente. Em seguida, **Nested borders** mostra como uma área pode conter um layout próprio.

**Sample data:** `01-border_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões da interface inicializam o estado da UI; bindings tratam edições posteriores.
