# Classificação multicoluna e arrastar linhas

Classifique valores brutos de Bag com múltiplos critérios e defina uma ordem de linhas manual.

## Experimente

Clique em Category, depois Shift-clique em Quantity. Compare categorias iguais. Arraste uma linha para mudar para ordem manual; os indicadores de classificação desaparecem.

## Leia o código

Os números são classificados como números brutos de Bag, incluindo 2 e 12. A classificação calcula um índice com chave pelos nós originais na visualização de coleção desta grade; nunca reordena ou anota o Bag de negócios. Arraste uma linha antes ou depois de outra: `selfDragRows=True` pede à mesma visualização que atualize seu índice e limpe sua classificação ativa. Outra grade sobre o mesmo Bag mantém seu próprio índice e critérios.

O adjacente `_data.tytx` fornece as linhas de amostra. As células são somente leitura. Use as Configurações da galeria para comparar temas e modo claro/escuro. Recarregar restaura os dados de amostra; estes exemplos não são salvos em um servidor.

Para direções mistas: clique em Category (ascendente), Shift-clique em Quantity (ascendente), depois Shift-clique em Quantity novamente (descendente). As setas do cabeçalho mostram direção e os números mostram prioridade. Estes pedidos afetam apenas esta visualização de grade.
