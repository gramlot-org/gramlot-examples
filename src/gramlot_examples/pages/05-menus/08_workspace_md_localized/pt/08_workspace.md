# 6. Espaço de trabalho do documento completo

O mesmo método Python declara um popup e uma barra de ferramentas permanente. Uma coleção JS preparada registra padrões de comando; o conteúdo do frame central trata suas mensagens de cinco campos usando métodos Logic nomeados e escritas em Data.

Experimente Salvar em ambas as apresentações, Detalhes, bindings desativados/ocultos, o resolvedor Export, espaçadores fixos/elásticos, uma entrada incorporada e uma barra permanente aninhada. As duas ações Save extras demonstram confirmação e captura de parâmetro antes de um atraso. O erro do Resolvedor falha deliberadamente o endpoint; desative-o para recuperar.

Esta é uma prova de conceito de integração Python provisória, não uma API de menu estável ou lançamento. Usa o mecanismo extra-catálogo existente; lições comuns entre hosts permanecem inalteradas.

## Leia a composição

`document_menu` é a lista de comando reutilizável. A mesma lista aparece nas apresentações do espaço de trabalho. `export_menu` fornece o conteúdo lazy. Siga o destinatário central para ver onde os comandos atualizam Data; o layout do menu não contém estado de negócio.

## Rótulos de campo

`lbl` declara o rótulo visível e o associa à entrada através da labelbox compartilhada. Nenhum rótulo HTML separado ou nome ARIA repetido é necessário.
