# Editor Markdown

**Experimente isto:** Edite um título e compare Código, Visualização e Texto rico. As visualizações compartilham o mesmo Markdown; use Código para blocos complexos.

`codeMirror`, `markdownPreview` e `markdownEditor` vincule a uma cadeia Markdown. ProseMirror edita blocos suportados e fornece Negrito, Itálico, Código, Desfazer e Refazer. Tabelas, HTML incorporado, tachado e blocos de lista de tarefas retêm sua fonte como blocos opacos; use Código para editá-los. Documentos com frontmatter ou definições de referência são preservados como um bloco. A sintaxe suportada é normalizada após edição rica. Desfazer para o estado inicial restaura a fonte original exatamente.

A visualização renderiza Markdown usando markdown-it com HTML desabilitado dentro de um iframe em sandbox. Ele não executa scripts de página. No IDE, Salvar/Reverter e salvar via teclado operam no mesmo documento, e o histórico segue a visualização ativa.

Ativar **Permitir HTML incorporado** para renderizar HTML incorporado na visualização Markdown. Está desabilitado por padrão. A saída habilitada é sanitizada para remover scripts e manipuladores de eventos, e ainda usa um iframe em sandbox. O texto rico preserva o HTML original como blocos de origem; edite sua marcação em Código. Alternar esta opção não muda o documento nem redefine o histórico de desfazer.

**Dados de amostra:** `04-markdown_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões da interface inicializam o estado da UI; as ligações de dados lidam com edições posteriores.
