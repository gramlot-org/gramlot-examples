# Alternar registros

**Experimente isto:** Escolha Ada, edite seu nome, depois selecione Alan e volte. Um cartão segue o caminho de dados selecionado; cada registro mantém seus próprios valores.

Um cartão pode mostrar diferentes registros. Altere seu contexto de Data e observe todos os seus campos mudarem juntos: você aprende como uma variável `datapath` evita reconstruir o cartão.

**Usa:** Source, Data, ponteiros e vinculação nativa. Sem chamadas de endpoint.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Redirecionar um cartão inteiro alterando seu contexto de Data.

**Antes desta lição:** [b01 · Ponteiros](01-pointers.md), [b04 · Edição nativa](../02-editing/01-native_editing.md).

## Leia a página

O `filteringSelect` armazena um **caminho como string**, tal como `people.alan`, em `current`. O `datapath="^current"` do cartão segue essa escolha; todas as `.name`, `.field` e `.born` referências se resolvem dentro do registro selecionado.

```python
card = pane.article(datapath="^current", class_="card stack")
card.h2("^.name", id="name")
card.textbox(lbl="Edit the name of this record", value="^.name", id="name-field")
```

Os registros são carregados como um Bag aninhado de `02-variable_datapath_data.tytx`. O `filteringSelect` usa `default="people.ada"` para seu contexto inicial.

Python constrói Source no servidor; sua contraparte JavaScript a constrói em Node/Bun ou em um Worker independente. Vinculações, ações e qualquer Logic executam no navegador; strings Python contendo JavaScript não são executadas por Python.

## Experimente e preveja o resultado

1. Comece com Ada Lovelace, Mathematics, 1815.
2. Escolha Alan, edite seu nome para "A. M. Turing" e saia do campo.
3. Escolha Grace, depois Alan novamente: seu nome editado permanece; o registro de Grace não foi alterado.

## Altere e verifique a si mesmo

Adicione uma pessoa sob `people` no arquivo Data com `name`, `field` e `born`. Adicione o caminho correspondente e a legenda a `values`, recarregue a página e selecione a nova pessoa.

**Resposta:** o seletor escreve o novo caminho em `current` e o mesmo cartão mostra o novo registro. Nenhum manipulador separado é necessário para as três exibições ou campo de edição.

## O mesmo exemplo em estágios

Comparado com o contexto fixo de b01, uma variável `datapath` redireciona as mesmas declarações juntas. Na lição posterior c13 0.2.16 esta mesma técnica seleciona um produto enquanto regras remotas dependem apenas de sua categoria.

## Limites e próximo passo

O valor selecionado deve ser um caminho de Data, não um objeto de registro. Recarregar reconstrói os registros iniciais; edições locais não são persistidas. Contextos vazios/nulos são um caso de referência avançado, não um novo editor de registros.

Continue com [b03 · Setters e padrões](03-setters_and_defaults.md). O [guia de vinculação de dados](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) explica o contrato completo.

**Dados de exemplo:** `02-variable_datapath_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões da interface inicializam o estado da UI; as vinculações tratam as edições posteriores.

</details>
