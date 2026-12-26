# Personalize rótulos de árvore e estilos de linha

**Experimente isto:** Selecione Notes e renomeie. A legenda muda enquanto sua chave de nó e caminho selecionado permanecem estáveis.

Estilo de legendas e linhas a partir de metadados do Bag, com estados separados abertos, fechados e selecionados.

## Experimente

`labelAttribute="caption"` usa um atributo de nó; um atributo ausente volta para o rótulo de nó. Legendas vazias permanecem vazias. As classes de legenda padrão usam `labelClassOpened` ou `labelClassClosed` quando não vazias, caso contrário `labelClass`. `selectedLabelClass` é adicionado na seleção. `node_class` estilo do contêiner de nó. As classes são expostas como partes CSS, por exemplo `.styled-tree::part(caption-open)`. Abra Documents, selecione Meeting notes e renomeie. O caminho selecionado permanece `documents.notes`.

**Dados de exemplo:** `02-labels_and_classes_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da IU; os bindings lidam com edições posteriores.
