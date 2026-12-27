# Booleanos e escolhas únicas

**Experimente:** Alterne a caixa de seleção e escolha uma opção de botão de rádio. A leitura mostra o booleano e o código selecionado armazenado em Data.

Caixas de seleção e botões de rádio controlam valores booleanos. Você aprende como representar escolhas sim/não e como os botões de rádio mantêm uma única escolha selecionada.

**Usos:** Source, Data, ponteiros e vinculação nativa. Nenhuma chamada de endpoint.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Modelar caixas de seleção e um grupo de rádio como Data booleana.

**Antes desta lição:** [b04 · Edição nativa](01-native_editing.md).

## Leia a página

O vínculo de uma caixa de seleção `value` é booleano. Cada rádio tem um caminho booleano separado; `group="plan"` os torna mutuamente exclusivos. O runtime fornece o nome do grupo DOM.

```python
row.input(type="radio", group="plan", value=f"^.plan.{key}", id=key)
```

Apenas `.plan.plus` começa true. Basic e Team começam null; selecionar um escreve true e escreve o caminho anteriormente selecionado false.

Python constrói Source no servidor; seu equivalente JavaScript o constrói em Node/Bun ou em um Worker independente. Vinculações, ações e qualquer Logic são executadas no navegador; strings Python contendo JavaScript não são executadas por Python.

## Experimente e preveja o resultado

1. Newsletter está marcada, Fatura em papel está desativada e Plus está selecionado.
2. Escolha Team: Plus fica false, Team fica true, Basic permanece vazio.
3. Escolha Basic: Basic fica true, Team fica false, Plus permanece false.

## Altere e verifique-se

Adicionar `("pro", "Pro")` a `PLANS` e incluir `plan.pro` na lista de chaves exibida.

**Resposta:** o novo rádio se une ao mesmo grupo. Na seleção fica true e a seleção antiga fica false. Nenhum loop manual limpando todos os caminhos de rádio é necessário.

## Limites e próximo passo

O valor vinculado de um rádio não é uma enumeração de string. Caminhos não selecionados não precisam ter sido todos escritos false. Use o `group` contrato existente em vez de atribuir um nome nativo compartilhado manualmente.

Continue com [b06 · Estilo e visibilidade](../03-presentation/01-style_and_visibility.md). O [guia de vinculação de dados](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) explica o contrato completo.

**Dados de exemplo:** `02-checkbox_radio_data.tytx` fornece o Bag inicial em Python e JavaScript. Padrões de interface inicializam o estado da UI; vinculações lidam com edições posteriores.

</details>
