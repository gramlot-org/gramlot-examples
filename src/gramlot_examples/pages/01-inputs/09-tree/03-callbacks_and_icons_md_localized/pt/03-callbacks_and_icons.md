# Ícones de árvore e legendas calculadas

**Experimente:** Expanda Documentos em ambas as árvores e alterne a legenda avançada. Ambos leem o mesmo Bag; os callbacks nomeados escolhem diferentes rótulos e ícones.

Compare texto calculado, rótulos HTML estruturados e ícones escolhidos por métodos Logic nomeados.

## Teste

Callbacks são métodos Logic nomeados síncronos chamados como `method(sourceNode, {item, path, opened, selected})`. `getLabel` substitui o cálculo de rótulo; caso contrário `labelAttribute` precede `labelCb`. Callbacks de rótulo retornam exatamente `{text: string}` ou `{html: string}`. HTML é sanitizado com DOMPurify; scripts, manipuladores de eventos e controles de formulário incorporados são removidos. Atributos de rótulo simples e valores escalares são sempre texto. `getLabelClass` substitui o cálculo de classe padrão; classes selecionadas ainda são adicionadas. `getIconClass` retorna classes CSS; uma string vazia oculta o ícone. Avaliação de string de callback ou sentinela HTML não é suportada. Alterne Documentos avançados para ver uma atualização de atributo Bag em ambas as árvores. Estes exemplos não implementam badges, ações de linha ou arrastar/soltar.

**Dados de exemplo:** `03-callbacks_and_icons_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da IU; as ligações de dados lidam com edições posteriores.
