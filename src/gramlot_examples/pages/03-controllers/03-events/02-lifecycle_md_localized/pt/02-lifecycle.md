# Comportamento de página de início e descarte

**Experimente isto:** Compare o rastreamento de inicialização, congele o branch e remova-o. Observe quais atualizações aguardam o descongelamento e qual limpeza é executada na remoção.

Inicie e interrompa um branch e remova-o. Você aprende quando suas ações de ciclo de vida são executadas e qual trabalho termina com esse branch.

**Usos:** Source, Data, controllers e lifecycle (0.2.0); layout do módulo a partir de 0.2.5.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Prever quando um branch inicia e qual trabalho termina quando ele é removido.

**Antes dessa lição:** [c03 · Lógica nomeada](../01-logic/03-named_logic.md), [c06 · Controlador de botão](../02-actions/01-button_controller.md), [b08 · Congelar](../../02-binding/01-paths_and_updates/04-freeze.md).

## Leia a página

O mesmo branch contém três controladores nomeados. Cada um rotula um hook diferente:

```python
observed.dataController(func="record", stage="init", _init=True)
observed.dataController(func="record", stage="built", _onBuilt=True)
observed.dataController(func="record", stage="start", _onStart=True)
```

O companheiro de amostra fornece o rastreamento inicial e contagem de ticks antes desses hooks. `_init` instala o comportamento inicial, `_onBuilt` segue a primeira compilação bem-sucedida, e `_onStart` segue a prontidão. Um controlador de temporizador separado usa `_timing=1` (segundos). Atrasos de hook, se numéricos, são milissegundos. O rastreamento e a contagem de ticks são Data ordinários, exibidos fora do branch removível.

Inspect encontra o branch pelo seu `nodeId` com `gramlot.src.builder.nodeById('observed')`, que lança uma vez que o branch é removido, e então usa `gramlot.dom.getDomNode(sourceNode)` e `getBaseSourceNode(domNode)` para busca de identidade somente leitura. Não altera o DOM. `nodeId` localiza Source; o HTML separado `id` localiza o elemento renderizado.

## Experimente e preveja o resultado

1. Abra a página: O rastreamento de hook se torna `init → built → start`. Data ticks começa em 1 porque o temporizador também tem `_onStart=True`.
2. Pressione Inspect: espere `Source → DOM → same Source`.
3. Congele; aguarde dois segundos. Tanto Data ticks quanto o número já construído dentro do branch continuam aumentando. Freeze adia a projeção estrutural de Source, não as atualizações de texto vinculado existente.
4. Descongelar: os três hooks não são anexados novamente. Compare b08, onde remoções estruturais pendentes aparecem no descongelamento.
5. Remova o branch e aguarde dois segundos: seu DOM desaparece, o rastreamento de hook permanece inalterado e os ticks param. O cancelamento do temporizador é observado no contador parado; a página não inventa um hook de descarte. Inspect agora relata `Source branch absent`. Recarregue para restaurar o branch original.

## Altere e verifique a si mesmo

Altere `_timing=1` para 2 na declaração do temporizador Python (ou `_timing: 2` em JS), então recarregue.

**Resposta:** o início inicial ainda adiciona um tick; os ticks subsequentes estão cerca de dois segundos de intervalo. Não altere `_onStart` para 2 esperando segundos: seu atraso numérico usa milissegundos.

Avançado: congele, depois remova o ramo antes de descongelar. Os ticks de Data param mesmo que o DOM congelado permaneça visível. O Inspector relata que Source está ausente. Os botões não encontram mais o ramo Source removido, então recarregue para redefinir este teste. Use a contagem de Data como evidência de limpeza, não se pixels antigos ainda estão visíveis.

## O mesmo exemplo entre estágios

b08 introduziu um ramo visual congelado. Esta lição o revisita com observações explícitas do ciclo de vida. `_timing` é proprietária do agendamento repetido do controlador e cancelamento, como em e13: nenhuma alça de temporizador de página ou `clearInterval` é necessária. A busca de Source/DOM é diagnóstica; ela não introduz outro sistema de estado.

## Limites e próximo passo

Freeze adia a projeção estrutural e o trabalho de inserção/reconstrução; nós existentes ainda seguem Data. Remover um ramo é diferente de ocultá-lo. Esta página usa Logic nomeada; nenhum novo gancho de ciclo de vida ou implementação de temporizador é inventado. O descarte completo da página também encerra seus provedores. Inicialização tardia e inserção enquanto congelado são casos de contrato avançado, não passos extras necessários para o rastreamento básico.

Continuar com [c16 · Projeção de atributo](03-attribute_projection.md). Consulte também [guia de data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080) fornece o contrato completo.

**Dados de exemplo:** `02-lifecycle_data.tytx` fornece o Bag inicial em Python e JavaScript. Padrões de interface inicializam o estado da IU; as ligações lidam com edições posteriores.

</details>
