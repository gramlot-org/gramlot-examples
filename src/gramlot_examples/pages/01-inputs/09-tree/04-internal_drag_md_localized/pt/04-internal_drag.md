# Copiar nós de árvore com arrastar e soltar

**Tente isto:** Arraste um documento para Caixa de entrada ou Projetos, depois expanda essa pasta. Uma cópia aparece lá e o original permanece no lugar; arquivo bloqueado rejeita o arrasto.

Arraste Resumo do projeto ou Notas de reunião para Caixa de entrada ou Projetos, depois abra essa pasta. Arquivo bloqueado rejeita o mesmo conteúdo. Soltar em um documento copiado também rejeita: apenas as duas pastas graváveis aceitam documentos.

## Dados primeiro

Python declara os Bags e ambas as árvores. `onDrag` adiciona um `app/document` snapshot; a árvore também fornece `text/plain`, `nodeattr` e `treenode`. `dropTypes` seleciona o conteúdo da aplicação, `dropTags` requer a tag de documento e `dropTargetCb` verifica o nó de destino real. A verificação é executada novamente ao liberar.

`onDrop` copia para o Bag do nó de destino com `setItem`. A árvore reage a essa mudança de Dados. Não há manipulação de DOM ou movimento/cópia automática na estrutura. Repetir uma cópia usa a mesma chave de documento e atualiza sua entrada existente.

## Conclusão

`effectAllowed='copy'` e `dropEffect='copy'` concordam com a operação do navegador. `onDragEnd` atualiza o status do gesto; a Source-local `endDrag` notificação segue mesmo se esse retorno falhar. O efeito do navegador não certifica o sucesso da operação da aplicação. Um arrasto aceito também publica Source-local `onDrop` antes da ação ser concluída. Erros de retorno são reportados e comentários transitórios são limpos; mudanças de Dados já feitas não são revertidas.

Este incremento trata arrastar nativo do mouse dentro de uma página/renderizador. Janelas separadas do navegador do mesmo aplicativo, retornos digitados, visualizações de Fonte personalizadas e arquivos externos não são implementados aqui. Interações de arrastar por toque e teclado não estão incluídas. Os conteúdos devem usar valores TYTX suportados; valores JavaScript aninhados não suportados permanecem uma borda de dependência diferida.

**Dados de exemplo:** `04-internal_drag_data.tytx` fornece o Bag inicial em Python e JavaScript. Padrões de interface inicializam o estado da interface; associações tratam edições posteriores.
