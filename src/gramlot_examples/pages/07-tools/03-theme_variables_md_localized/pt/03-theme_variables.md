# Variáveis CSS do tema

Use a busca da barra de ferramentas para filtrar por caminho ou valor de variável. Expanda um grupo correspondente para ver o nome completo da propriedade CSS e o valor calculado na raiz da página. Alterar o tema da Galeria ou o esquema de cores atualiza os valores preservando grupos expandidos.

**Declarações com escopo** lista propriedades sem valor calculado na raiz da página. Seus ramos identificam a folha de estilo, as regras CSS envolventes e o seletor. O valor nesse ramo é a declaração CSS.

O catálogo de variáveis fornece os caminhos dos grupos. O manifesto de metadados complementar fornece legendas, ícones e cores de legenda. Por exemplo, o ramo com identificador `Material` aparece como **Material Design**. Expandir **Sistema → Cores do sistema → Primária** para ver uma legenda colorida pelo tema atual.

Clique duas vezes em uma **Valor** célula ou coloque o foco nela e pressione **F2**. O tipo de manifesto seleciona um seletor de cores para cores hex de seis dígitos, um controle deslizante para opacidade numérica, uma lista para escolhas declaradas, sugestões de unidade para medidas simples e um campo de texto para expressões CSS. Pressione Enter para confirmar uma edição de texto. A visualização atualiza a raiz da página ou a declaração com escopo individual. Recarregue para restaurar os valores originais do tema.

A página usa o padrão `cssVariableEditor` de **Gramlot → systools**. Omita `variables` para todo o tema, passe `variables=["--gramlot-border-width"]` para alterar apenas a largura da borda ou vincule `variables="^.names"` a uma lista. Uma lista vazia não exibe linhas.
