<a id="ge-grid-10"></a>
# Edição · rascunhos e validação

Um FrameGrid exibe 1.000 linhas residentes cujos valores são Bags. Ele compartilha uma sessão de formulário com a entrada de nome do lote. Os controles de tema da galeria são aplicados normalmente.

1. Clique duas vezes em Quantidade e digite `-` sem completar o número. Role para longe
   e volte, depois reabra a célula: o rascunho sobrevive ao descarte do editor.
2. Pressione Enter `-3` e confirme com Enter. O valor digitado inválido permanece em Working Data
   e a sessão bloqueia a aceitação. A rolagem não limpa o erro. Use `3`
   para corrigi-lo.
3. Pressione Enter `taken` em Reference e confirme. O ponto de extremidade de validação somente leitura aguarda
   1,5 segundos antes de rejeitar a referência. Role durante a espera: pendente
   se torna erro mesmo sem um editor. Reabrir não repete a solicitação.
   Pressione Enter `available` e aguarde a conclusão da verificação.
4. Aceitar localmente estabelece um novo instantâneo local. Restaurar retorna todos os campos
   e linhas para esse instantâneo. Nenhuma gravação no banco de dados é realizada.

O status da sessão é exibido acima da grade. Rascunhos incompletos, verificações pendentes e erros bloqueiam a aceitação local. Descrição e nome do lote são obrigatórios. As notas têm alturas naturais variáveis até um limite de conteúdo de 96px e usam o editor multilinhas comum. Data, entradas Source, regras de validação e estado de edição usam o núcleo compartilhado; não há máquina de scroll, entrada ou estado de validação específica do aplicativo.


Os botões Errors e Changes leem essa mesma sessão. Changes lista valores originais → atuais pendentes, incluindo o nome do lote; não é um histórico cronológico. Selecione uma entrada para revelar sua célula ou focar sua entrada de formulário. Linhas filtradas não são silenciosamente reveladas alterando o filtro. Os relatórios são atualizados quando verificações assíncronas terminam, mesmo enquanto seus editores estão desmontados.

Em um editor de linha única, Acima/Abaixo move para a mesma coluna na linha visível anterior/seguinte, mantendo rascunhos e erros na sessão. Esquerda/Direita move o cursor dentro do texto; sem seleção, Esquerda no início abre a célula editável anterior e Direita no fim abre a próxima, incluindo campos preenchidos. Setas Shift/Ctrl/Alt/Meta mantêm o comportamento do editor. Tab/Shift+Tab muda células editáveis. Notas e controles de escolha/data/hora mantêm seu próprio comportamento de seta. Tente deixar uma quantidade inválida com Abaixo, rolando para longe e retornando pela lista de Erros.


A primeira linha tem uma nota de entrega de doze linhas. Sua coluna declara
`white_space='pre-wrap', max_height='96px', edit=dict(tag='textBoxArea')`. Role dentro de Notas antes de abri-la, depois clique duas vezes e role dentro da textarea: ambas usam o mesmo máximo de 96px, preservando o texto completo. Faça a linha mais alta com o cabo de redimensionamento do cabeçalho da linha: a nota/editor delimitado permanece em 96px de altura. Outras linhas ficam em sua altura natural. Este é o comportamento da coluna principal, não CSS específico da página ou fiação de evento input/scroll.


Verificação completa: **Testar célula não aberta** coloca uma quantidade negativa na linha 801 sem abri-la. Clique **Aceitar localmente**: a validação cobre todas as 1.000 linhas, relata essa célula e recusa a aceitação. Selecione o erro para abrir e corrigir a célula, depois confirme novamente. O filtro de grade normal não reduz a cobertura de validação.

O manipulador Logic nomeado aguarda `formState.validate()` antes `accept()`. As verificações usam a sessão compartilhada e as políticas de entrada declaradas; nenhum editor é construído para células não abertas. O endpoint de demonstração atrasa o valor reservado `taken` em 1,5 segundo; outros valores retornam imediatamente para que uma varredura completa permaneça prática. Todas as linhas aplicáveis são verificadas remotamente; isto não é um cache de resultado ou uma gravação de BD.
