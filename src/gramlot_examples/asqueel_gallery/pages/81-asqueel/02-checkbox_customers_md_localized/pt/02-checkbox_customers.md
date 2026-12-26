# Múltiplos clientes

Escolha um estado e depois abra **Clientes** e marque várias entradas. O popup permanece aberto e o parágrafo mostra suas chaves separadas por vírgula. Escape fecha o popup.

`dbSelect` escolhe um estado. `checkBoxText` solicita **todos** os clientes correspondentes a
`condition`passando o estado atual através de `condition_state`. Este é um exemplo de Asqueel: condições SQL são uma capacidade do Asqueel. O servidor aplica as regras de acesso ao banco de dados.

A lista completa é apropriada para conjuntos limitados de escolhas, não para navegar em uma tabela grande e irrestrita. Não há busca remota ou paginação neste controle.

Alterar o estado recarrega as escolhas. Os códigos selecionados existentes são preservados; aqueles ausentes nas novas opções aparecem como códigos no resumo. Limpe a seleção explicitamente se a aplicação exigir limpeza ao mudar de estado.

`value` contém chaves, enquanto seu `_dv_displayedValue` atributo contém as legendas atualmente disponíveis. Este é o mesmo contrato de valor que o grupo de caixas de seleção local. Para um endpoint de aplicação em vez do serviço de banco de dados configurado, use
`method`: retorne `{rows, identifier, caption}` para a lista completa permitida.
