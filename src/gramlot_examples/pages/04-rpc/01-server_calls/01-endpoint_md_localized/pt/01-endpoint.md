# Definir e chamar um endpoint de servidor

**Experimente:** A página envia preço e alíquota de IVA uma vez na inicialização. O servidor retorna o valor bruto, que aparece abaixo através de uma vinculação de dados.

Um endpoint recebe parâmetros e retorna um valor que aparece na página. Você aprende como `dataRpc` coloca o resultado em Dados sem que você escreva tratamento de requisição e resposta.

**Usa:** vinculação de dados e `dataRpc`. O host executa o endpoint: Python, Node/Bun ou o Worker independente.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Acompanhe uma chamada de endpoint declarativa de parâmetros para Dados.

**Antes desta lição:** [c01 · Fórmula](../../03-controllers/01-logic/01-formula.md), [c08 · História ponta a ponta](../../03-controllers/04-complete_examples/01-end_to_end.md).

## Leia a página

Um endpoint calcula um **valor**, não Fonte. Python marca `with_vat` com `@endpoint`; JavaScript chama `Page.registerEndpoint('with_vat')`. `dataRpc` fornece a chamada e o posicionamento do resultado.

```python
pane.dataRpc("with_vat", result_path=".gross", price="=.price", rate="=.rate", _init=True)
```

`=` lê valores para a chamada inicial sem transformá-los em gatilhos. `_init` executa após a instalação de Dados iniciais e padrões. Python recebe argumentos nomeados e declara `**kwargs` para argumentos adicionais criados; JS recebe um objeto. Cada chamada de servidor cria uma nova Página, então seus campos não são armazenamento de sessão.

Ambos os gêmeos arredondam o total meio acima para o centavo com `floor(x + 0.5) / 100`. O `round` do Python arredonda meio para par e `Math.round` arredonda meio para cima, então para preço 0,5 e taxa 1 Python `round` fornece 0,5 e `Math.round` fornece 0,51.

Python constrói Fonte no servidor; seu equivalente JavaScript a constrói em Node/Bun ou em um Worker independente. Métodos de endpoint/fragmento executam lá também; vinculações e qualquer Lógica executam no navegador. Um Worker não é um servidor privado.

## Experimente e preveja o resultado

1. Espere Preço 12,5, taxa de IVA 22 e, após a resposta, Total 15,25.
2. Em um ambiente HTTP, filtre requisições de Rede para envelopes RPC com `name: "with_vat"`; bootstrap/main é uma chamada separada. Em modo independente, isso usa mensagens de Worker, não HTTP.

## Altere e verifique você mesmo

Altere `invoice.price` para 20 em `01-endpoint_data.tytx` e recarregue.

**Resposta:** total 24,4, de `floor(20 * 122 + 0.5) / 100`. `result_path` direciona o valor para Dados; o `^.gross` existente segue então sem um manipulador separado de resposta para DOM.

## O mesmo exemplo em diferentes etapas

Revise o valor bruto computado de c01. Lá o navegador é proprietário da fórmula; aqui o endpoint de Página é proprietário dela e `dataRpc` declara transporte/tratamento de resultado. Isso adiciona um limite de servidor, portanto não é uma afirmação de menos linhas totais que uma fórmula local. A simplificação é remover código de envelope de requisição e roteamento de resultado da aplicação.

## Limites e próximo passo

Esta lição envia uma chamada inicial; não possui controle de preço em tempo real nem persistência. IVA é uma percentagem, diferentemente da taxa fracionária do c01. Não deduza integração de login ou banco de dados a partir de um endpoint.

Continue com [c10 · Chamar ao mudar](02-call_on_change.md). Consulte também [guia de chamadas do servidor](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) explica o contrato completo.

**Dados de exemplo:** `01-endpoint_data.tytx` fornece o Bag inicial em Python e JavaScript. Padrões de interface inicializam o estado da UI; bindings tratam edições posteriores.

</details>
