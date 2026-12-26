# Organizar comportamento em uma classe Logic

**Tente isto:** Altere o preço e compare o resultado com desconto e o contador de alterações. A página declara os campos; dois métodos Logic nomeados fornecem o comportamento.

Abra **Code → Logic** para ver como a página registra os dois métodos no `logic` proxy. A fórmula de preço e o contador de alterações usam a mesma vinculação de preço.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Reutilizar comportamento do navegador nomeando um método Logic.

**Antes desta lição:** [c01 · Formula](01-formula.md), [c02 · Controller](02-controller.md).

## Leia a página

A página Python declara `func="finalPrice"`; `03-named_logic_aux.js` registra os métodos do navegador no `logic` proxy para todos os três idiomas. Um método de fórmula recebe parâmetros resolvidos e retorna um valor. Um método de controlador recebe `(node, kwargs)` e escreve Data com `node.SET`.

```python
pane.dataFormula(".final", func="finalPrice", price="^.price", threshold=100, _init=True)
```

`finalPrice` aplica 10% de desconto no/acima do limite. O contador mantém `this.changes` no proxy do navegador e publica a contagem e motivo através de `node.SET`.

Python constrói Source no servidor; sua contrapartida JavaScript a constrói no Node/Bun ou em um Worker independente. Vinculações, ações e qualquer Logic são executadas no navegador; strings Python contendo JavaScript não são executadas pelo Python. Leia a guia **logic.js** da galeria (a classe Logic de `03-named_logic.js`) ao lado da fonte Python.

## Tente e preveja o resultado

1. Preço inicial 80 produz final 80; o controlador de alteração ainda não contou uma edição.
2. Substitua Price por 120: o final se torna 108. A contagem de alterações avança para cada edição de entrada emitida; `_reason` explica o disparo.

## Altere e verifique a si mesmo

Adicione uma segunda fórmula usando `func="finalPrice"`, outro caminho de resultado `.other_final`e `threshold=200`; adicione um parágrafo vinculado a `.other_final`.

**Resposta:** no preço 120, a fórmula original fornece 108 e a segunda fornece 120. O mesmo método é reutilizado; apenas as declarações e o limite diferem.

## Exercício de recurso

Crie `03-named_logic.css` ao lado da página e adicione `#final { font-weight: bold; }`. Recarregue e inspecione a solicitação da folha de estilos. O preço final aparece em negrito porque o servidor carrega a folha de estilos complementar correspondente. Remova o estilo temporário após o exercício.

## Limites e próximo passo

Logic nomeado funciona sem compilação inline em tempo de execução. Um método raiz `func` não se torna um `connect_on` nomeado grupo: nomes de eventos com pontos precisam de um grupo de recursos indisponível na galeria FileServer comum. Importações apenas do servidor não podem ser colocadas em um módulo que o navegador importa para Logic.

Continue com [c04 · Expressões inline](04-inline_expressions.md). O [guia de vinculação de dados](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-060) explica o contrato completo.

**Dados de exemplo:** `03-named_logic_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões da interface inicializam o estado da interface; as ligações de dados tratam de edições posteriores.

</details>
