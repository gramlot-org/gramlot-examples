# Alternar páginas em uma única pilha

**Tente isto:** Use o controle deslizante acima da pilha para visitar uma demonstração, editá-la e retornar mais tarde. Há uma pilha central; uma página visitada mantém seu estado.

Um **stackContainer** contém vários painéis mas mostra apenas um de cada vez. Diferentemente de um tabContainer, não adiciona abas. Aqui um controle deslizante fica acima de uma pilha central: cada demonstração tem um iframe e um conjunto de Data, sem miniatura separada.

## Experimente

Mova o controle deslizante e pause em uma demonstração. Após 350 milissegundos, a visualização central e seu título mudam para essa demonstração. Enquanto você está movendo, a demonstração anterior permanece visível.

Deslize rapidamente por várias entradas. Apenas a escolha em que você para é carregada; demonstrações ignoradas não iniciam em segundo plano.

Escolha uma demonstração com um campo de texto. Digite algo, visite outra demonstração e retorne. Sua edição ainda está lá: a pilha ocultou a página sem recarregá-la. O controle deslizante permanece acima da demonstração em largura total em telas estreitas também.

## Uma pilha, uma instância por demonstração

A região superior do borderContainer contém o título e o controle deslizante. Seu centro contém o único stackContainer. Cada painel declara seu iframe com a URL fornecida pelo host. Gramlot aguarda até que o painel apareça pela primeira vez antes de atribuir a URL ao navegador. O carrossel se exclui para evitar aninhamento recursivo.

Cada iframe declara `src_wrapper="data"` para carregar os Data iniciais do exemplo sem as abas da galeria. O padrão `lazy=True` mantém painéis não visitados ociosos.

Painéis visitados permanecem montados para que seus Data e edições sobrevivam a mudanças de seleção. Apenas um painel é visível; visitar outra demonstração não cria uma segunda cópia de uma existente.

## Como a pausa funciona

O controle deslizante escreve `.panel`, com padrão zero. Um dataController observa esse índice com `_delay=350`, procura a chave e o título, depois atualiza `.active` e `.activeCaption`A pilha vincula `selectedPage` a `.active`.

Isto é **debouncing**: aguarde até que o usuário pause, depois aja sobre sua escolha final. Mantém a página atual visível enquanto o controle deslizante se move e evita carregar demonstrações que o usuário apenas passa.

## Seleção inicial

Dois setters de dados selecionam a primeira demonstração e seu título. O controle deslizante começa em zero. Cada lição possui seus próprios Data e o iframe gerencia seu primeiro carregamento.
