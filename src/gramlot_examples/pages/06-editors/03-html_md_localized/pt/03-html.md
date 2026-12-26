# Editor HTML

**Tente isto:** Edite o código, depois mude para Visualização e Texto enriquecido. As três visualizações compartilham um rascunho; a Visualização exibe o HTML sem executar seus scripts.

`codeMirror`, `htmlPreview` e `htmlEditor` vincule à mesma string HTML em Data. A visualização usa um iframe isolado sem execução de scripts. Jodit edita o corpo; conteúdo do head, atributos do documento e blocos de corpo protegidos sobrevivem a edições visuais. Blocos protegidos devem ser alterados em Código. Edições ricas usam serialização DOM, portanto a formatação da fonte HTML pode mudar. Nenhuma visualização executa Python ou JavaScript.

**Dados de exemplo:** `03-html_data.tytx` fornece o Bag inicial em Python e JavaScript. Padrões de interface inicializam o estado da UI; vinculações lidam com edições posteriores.
