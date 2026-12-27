# Padrões e setters

**Experimente:** Compare os valores inicializados abaixo. Os padrões preenchem valores ausentes; dataSetter escreve explicitamente e é então removido de Source. Esta lição demonstra essa distinção deliberadamente.

Os campos começam com valores fornecidos por setters e padrões. Você aprende quando esses valores são aplicados e por que um zero existente difere de um valor ausente.

**Usos:** Source, Data, pointers e native binding. Nenhuma chamada de endpoint.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Prever a ordem de inicialização e distinguir um valor ausente de zero.

**Antes desta lição:** [b01 · Pointers](01-pointers.md).

## Leia a página

Setters executam antes da primeira renderização, pais antes de descendentes na ordem de Source. O setter posterior `.customer` vence, então a primeira exibição é Grace Hopper. O dicionário de envio aninhado fornece London.

```python
form.numberTextBox(lbl="Quantity (default 1)", value="^.quantity", default=1, id="quantity")
form.textbox(lbl="Note (default_value wins over default)", value="^.note", default_value="No note", default="Never used", id="note")
```

`default_value` vence sobre `default`; padrões preenchem caminhos nulo/ausentes, não `0`, `False` ou `""`. `attr_currency="EUR"` define metadados no nó Data de preço; `^.price?currency` lê.

Python constrói Source no servidor; seu equivalente JavaScript a constrói em Node/Bun ou em um Worker independente. Bindings, ações e qualquer Logic executam no navegador; strings Python contendo JavaScript não são executadas por Python.

## Experimente e preveja o resultado

1. Antes de editar, preveja Customer = Grace Hopper, Quantity = 1, Note = No note, Price = 12.5, Currency = EUR e City = London.
2. Encontre o setter posterior abaixo do formulário: a posição visual não atrasa a inicialização.

## Altere e verifique a si mesmo

Remova apenas o setter posterior `.customer` e adicione `pane.dataSetter(".quantity", 0)`.

**Resposta:** após recarregar Customer é Ada Lovelace e Quantity é 0. O setter de cliente anterior agora vence; o padrão de quantidade não pode sobrescrever um zero real.

## Limites e próximo passo

Estes são padrões de tempo de construção, não padrões de registro/novo registro ou preenchimento automático sempre que um usuário limpa um controle. Os caminhos de destino são caminhos Data simples, não `^` pointers ou `?attr` destinos.

Continue com [b04 · Native editing](../02-editing/01-native_editing.md). O [guia de data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-045) explica o contrato completo.

</details>
