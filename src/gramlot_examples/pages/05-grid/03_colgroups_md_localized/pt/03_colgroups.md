# Grupos de colunas e alturas de linhas

Agrupe colunas, exiba notas multilinha e redimensione linhas individuais.

## Experimente

Arraste uma borda de coluna ou uma borda de número de linha. Mova colunas entre posições visuais: elas mantêm sua associação de grupo.

## Leia o código

`struct().colgroup(...)` declara grupos de colunas nomeados. As cores usam variáveis de tema. A coluna de notas usa `white_space='pre-wrap'`. `rowHeaders=True` gera números de linha; `rowResize=True` permite alterações de altura individual. Arraste uma borda de coluna para alterar sua largura na estrutura Data, ou arraste uma coluna para movê-la; sua associação de grupo original é mantida. Arraste a borda inferior de um número de linha para alterar a altura; clique duas vezes para redefinir.

O adjacente `_data.tytx` fornece as linhas de exemplo. As células são somente leitura. Use as Configurações da galeria para comparar temas e modo claro/escuro. O recarregamento restaura o Data de exemplo; estes exemplos não são salvos em um servidor.
