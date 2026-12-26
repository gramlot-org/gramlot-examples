# Confirmar e ações de destino

**Experimente isto:** Execute uma ação diretamente, depois com confirmação. Cancele uma pergunta para deixar o resultado inalterado; os exemplos de referência passam um nó Source existente.

Digite um nome em **Destinatário**, ativar **Perguntar antes de executar** e escolha **Controlador condicional**. O título e a pergunta usam esse nome. Confirme para mostrar a saudação ou cancele para manter o resultado anterior.

A mesma saudação é executada imediatamente, após uma pergunta ou após coletar um nome. Alterne **Perguntar antes de executar** desativado e ativado para ver quando a pergunta aparece. Em seguida, passe um parágrafo a um controlador como referência Source e leia seu elemento DOM.

**Usa:** Source, Data, botões, ações em linha, controladores nomeados, ask nativo e referências locais. Sem endpoints ou referências entre frames. Isto revisita a lição de botão anterior com as adições 0.2.18.

**Experimente:** escolha **Pedir um nome**, digite Grace e confirme. O resultado se torna Hello Grace; Cancelar mantém o resultado antigo. Desative a caixa de seleção: ambos os botões condicionais são executados imediatamente. Ative-a: eles aguardam confirmação. **Campos condicionais** aplica a mesma escolha a um diálogo com um campo.

<details>
<summary>Mais detalhes</summary>

`action` é uma pequena expressão JavaScript no botão. `ask` pertence a essa ação; `_ask` pertence ao seu controlador aninhado. Os formulários de string usam `_ask_if`. O formulário de dicionário usa `_if` para pular o diálogo quando false. Essas ações/condições em linha exigem o CSP permissivo da galeria; os métodos de controlador nomeado permanecem a escolha usual para comportamento reutilizável.

Legado `askIf` não é a condição de skip: `askIf="false"` sozinho ainda pergunta. O botão dedicado demonstra essa diferença. Baseado em modificador `askOn`/`skipOn` não são suportados. Use `_ask_if`, ou dicionário `_if`, quando uma condição false deve ser executada sem perguntar.

Ambos os botões passam `target=target`, e cada controlador recebe o nó Source ativo. O primeiro controlador altera o parágrafo através de Source. O segundo controlador obtém o elemento renderizado com `gramlot.dom.getDomNode(target)` e lê seu nome de tag. Nenhum requer uma busca de ID de aplicação. Essas referências permanecem locais à página e não podem ser enviadas como cargas RPC ou entre frames.

**Exercício:** altere o nome inicial para Linus e desative a caixa de seleção. **Resultado:** os controles condicionais usam Linus sem abrir um diálogo; nenhuma coleta de campo ocorreu.

**Dados de exemplo:** `02-actions_ask_references_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da IU; os bindings tratam edições posteriores.

</details>
