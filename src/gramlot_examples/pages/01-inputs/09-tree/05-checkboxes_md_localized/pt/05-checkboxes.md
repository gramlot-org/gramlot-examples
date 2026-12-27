# Caixas de seleção em árvore

## Experimente

1. Marcar **Documentos** antes de abri-lo. Os filhos carregados herdam a marcação;
   **Catálogo (lazy)** registra-o sem solicitar seus filhos ainda.
2. Expandir **Documentos**, depois **Catálogo (lazy)**. O endpoint é chamado agora:
   **guia** e **referência** chegam já marcados.
3. Desmarcar **guia**. O pai mostra uma marcação parcial. Observe **Caminhos marcados**
   mudam sem escrever um manipulador de eventos.
4. Clique **Limpar marcações** para escrever uma string vazia na vinculação. **Obrigatório (bloqueado ativado)** permanece marcado;
   **Indisponível (bloqueado desativado)** permanece desmarcado. Nenhuma caixa de seleção pode ser editada.

## A declaração

`storepath` aponta para o Data Bag contendo os nós. `checkedPaths` é uma vinculação bidirecional: a árvore escreve caminhos separados por vírgula relativos a esse Bag, e um aplicativo pode alterar o mesmo valor de Data para atualizar as marcações.

A `checkedPaths` lista é a única fonte das marcações: cada desenho as computa a partir do texto no endereço, portanto editar o texto altera as marcações e esvaziá-lo limpa cada marcação editável. `checkChildren=True` marca os descendentes de um caminho marcado. O padrão já é verdadeiro; é explícito aqui para tornar a lição legível. Com falso, cada nó é independente. Marcar um pai não obtém avidamente seus filhos não resolvidos. Expandir Catálogo avalia seu `dataRemote`
resolver; os filhos chegados seguem a lista. O Bag em cache é reutilizado ao reabrir. Marcar uma ramificação não resolvida diretamente também pode iniciar seu resolver.

O Bag de exemplo em `05-checkboxes_data.tytx` fornece legendas. Apenas o atributo de nó `checked='disabled:on'` ou `'disabled:off'` fixa uma marcação que cliques e a lista não alteram; esses nós bloqueados não estão incluídos em `checkedPaths`. Com `checkChildren` a lista contém os nós marcados sem filhos carregados, portanto uma ramificação não resolvida representa-se a si mesma até que seus descendentes carregados a substituam. Uma ramificação com filhos carregados marcados e desmarcados tem uma marcação mista.

O endpoint do Python fornece apenas o Bag lazy. O componente gerencia propagação, marcações parciais e vinculação; o exemplo não precisa de comportamento JavaScript personalizado.

Uma `checkedPaths` inicial ou atualizada vazia limpa marcações editáveis, preservando
`disabled:on` e `disabled:off`. Nomear um caminho desabilitado na vinculação também deixa seu estado bloqueado inalterado.
