# Calcular um valor com dataFormula

**Experimente:** Altere preço ou quantidade e acompanhe os resultados calculados. Alterar apenas IVA não recalcula Bruto: seu = ponteiro é lido na próxima mudança de total.

Uma fórmula calcula um resultado a partir dos campos. Você aprende quais entradas disparam um cálculo e quais são somente leitura quando ela executa: `^` acompanha mudanças, enquanto `=` fornece o valor atual.

**Usa:** Vinculação de dados e fórmulas.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Separar dependências de cálculo de valores somente leitura na execução.

**Antes desta lição:** [b01 · Ponteiros](../../02-binding/01-paths_and_updates/01-pointers.md), [b03 · Setters e padrões](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b04 · Edição nativa](../../02-binding/02-editing/01-native_editing.md).

## Leia a página

O primeiro `dataFormula` computa preço × quantidade em `.total`; bruto depende de total mas apenas **lê** IVA. A fórmula para tamanho usa `_if`/`_else`. `_init=True` avalia após Data inicial e padrões serem instalados.

```python
pane.dataFormula(".total", "price * quantity", price="^.price", quantity="^.quantity", _init=True)
```

Uma fórmula retorna seu resultado; o provedor o escreve. A expressão JavaScript executa no navegador, até dentro de uma string Python. O caminho do resultado é simples, não `^.total`.

Python constrói Source no servidor; seu equivalente JavaScript o constrói em Node/Bun ou em um Worker independente. Vinculações, ações e qualquer Lógica executam no navegador; strings Python contendo JavaScript não são executadas por Python.

## Experimente e preveja o resultado

1. Inicialmente preço 12,5 × quantidade 4 dá total 50, bruto 60 e «pequeno pedido».
2. Altere IVA de 0,2 para 0,1: bruto permanece 60.
3. Altere quantidade para 8: total se torna 100 e bruto 110; tamanho permanece «pequeno pedido» porque a condição é **maior que** 100.

## Altere e verifique você mesmo

Altere `vat="=.vat"` para `vat="^.vat"`; recarregue e altere apenas IVA para 0,1.

**Resposta:** bruto agora se torna 55 imediatamente. IVA se tornou um gatilho. O corpo da fórmula não muda; uma declaração altera o rastreamento de dependência.

## O mesmo exemplo entre estágios

Anteriormente e05 calculava totais uma vez ao construir Source. Em 0.2.0, `dataFormula` declara o que recomputar e quais caminhos o disparam. Comparado com um controlador que chama explicitamente `this.SET('.total', price * quantity)`; o corpo da fórmula apenas retorna `price * quantity`; a declaração de destino é proprietária da escrita. Estas são duas formas dentro da mesma versão, não uma versão posterior fabricada.

## Limites e próximo passo

Uma fórmula é para um valor derivado; use um controlador para efeitos. IVA aqui é uma fração (0,2), enquanto c09 depois usa uma porcentagem (22); não copie o número sem alteração.

Continue com [c02 · Controlador](02-controller.md). Veja também o [guia de vinculação de dados](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) explica o contrato completo.

**Dados de exemplo:** `01-formula_data.tytx` fornece a Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; as ligações de dados tratam edições posteriores.

</details>
