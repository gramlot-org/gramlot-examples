# 5. Conteúdo de menu de propriedade do Resolver

Um menu possui seu resolver diretamente, sem uma `dataRemote` declaração ou um escopo de Data separado. Ambas as entradas Export do popup e da barra de ferramentas usam:

```python
menu.menuline(caption="Export").menu(
    resolver="export_menu", resolver_document_id="^document.id",
    resolver_fail="^document.fail", cacheTime=30)
```

O submenu carrega quando aberto. Argumentos de resolver alterados invalidam seu conteúdo; menus visíveis recarregam, enquanto menus fechados aguardam até serem abertos. O comportamento de cache do RpcResolver existente se aplica. Um menu permanente com um resolver carrega na montagem.

O endpoint retorna um ordenado `Bag`; rótulos de nó são identidades de ocorrência estável. Esta lição retorna todos os três tipos de registro:

```python
result.setItem("current", None, kind="command", command="documenti:export",
    parameters=dict(id=document_id, format="PDF"), disabled="^document.locked")
result.setItem("separator", None, kind="separator")
result.setItem("formats", formats_bag, kind="submenu", caption="Other formats")
result.setItem("recent", None, kind="submenu", caption="Recent documents",
    resolver="recent_menu", resolver_document_id=document_id)
```

Outros formatos é um Bag aninhado já fornecido. Documentos recentes tem seu próprio resolver lazy, chamado quando esse submenu abre. Um submenu escolhe uma fonte de conteúdo. Um registro de comando não tem Bag filho; um separador aceita apenas seu tipo.

Verificado, desabilitado e oculto podem conter `^` bindings nos registros retornados. Eles permanecem ativos após o carregamento e não requerem outra solicitação. Legendas são texto literal; dados do resolver não podem injetar manipuladores de eventos executáveis.

Experimente o documento 0 para **Nenhuma entrada**. Ativar erro de Resolver e abrir Export para
**Falha ao carregar / Tentar novamente**. Retry é explícito, não automático. Desabilite o erro e reabra para recuperar. O endpoint e o schema de Bag são visíveis em Python; os efeitos locais do receptor são mostrados em logic.js.

## Leia a composição

`main` reusa `commands` para ambas as apresentações. `export_menu` retorna o primeiro Bag; `recent_menu` é chamado apenas quando seu submenu abre. Mantenha as três responsabilidades separadas: Python cria Source, o endpoint retorna dados de menu, e browser Logic manipula um comando escolhido.
