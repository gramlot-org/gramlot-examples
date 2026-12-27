# Typst e PDF

**Tente isto:** Edite o documento de exemplo e inspecione sua visualização, depois gere o PDF. A compilação é executada localmente; este exemplo usa fontes incluídas e nenhuma inclusão externa.

CodeMirror e `typstPreview` compartilham a mesma string Data. O `typst`
opcional inclui um Web Worker do navegador, compilador/renderizador WASM e fontes locais. Ele está fora do conjunto padrão, portanto esta página o declara em `gramlots`
(`gramlot.collections.typst` em Python, `@gramlot/gramlot/collections/typst` em JavaScript); páginas que não a declaram nunca carregam o compilador. Source e visualização ficam lado a lado em uma tela larga e empilhados em uma estreita. SVG e PDF vêm do rascunho atual; um erro de sintaxe desativa o download e mostra o diagnóstico do compilador. A mesma página pode ser exportada para uso sem servidor.

A primeira porta suporta documentos independentes, não inclui de sistema de arquivos ou pacotes remotos. A compilação do navegador usa Typst 0.14.2; a gramática do editor suporta sintaxe 0.15, portanto uma construção mais recente pode ser destacada mas rejeitada pelo compilador. O IDE adiciona abas Code e Preview a `.typ` documentos; salvar ainda escreve apenas a fonte através do portão de edição remota existente.

**Dados de exemplo:** `05-typst_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões da interface inicializam o estado da UI; as vinculações tratam edições posteriores.
