# Atributos do projeto e visualização de HTML

**Tente isto:** Edite o valor vinculado e compare seu texto, atributos e visualização de HTML. A visualização é isolada em uma área protegida e não executa scripts.

Um nome aparece em uma saudação e uma dica de ferramenta com formatação diferente. Você aprende como modelos e máscaras reutilizam um valor vinculado sem copiar texto. A seção posterior **0.2.3** visualiza HTML em um quadro isolado separado.

**Usa:** Vinculação de dados, modelos de ponteiros explícitos e máscaras de texto; dados isolados `srcdoc` apenas na parte posterior (0.2.3).

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Reutilize um valor de Dados em texto e atributos, depois diferencie o texto de um documento HTML isolado.

**Antes desta lição:** [b01 · Ponteiros](../../02-binding/01-paths_and_updates/01-pointers.md), [b06 · Estilo e visibilidade](../../02-binding/03-presentation/01-style_and_visibility.md), [c04 · Expressões inline](../01-logic/04-inline_expressions.md).

## Leia a página

Um modelo lê outro atributo de seu próprio nó de Origem **após resolução de ponteiro**:

```python
pane.div("Hover to read the title", customer="^.name",
         title="^.name:Customer: {customer}")
pane.p("^.name", mask="Hello, {}")
```

`:` abre o modelo de ponteiro. `{customer}` lê o atributo de Origem atual; `customer` permanece um atributo DOM projetado normal. Texto `${customer}` é texto literal. `mask` formata o texto projetado; não ativa HTML. A sintaxe mantida usa `{}`; versões mais antigas usavam `%s`.

A seção posterior usa `pane.iframe(srcdoc="^.html", ...)`. HTML fornecido por Dados obtém `sandbox=""`: é um documento isolado, com scripts/formulários/popups bloqueados por padrão. Texto comum `pane.p("^.html")` mostraria marcação literal.

## Tente e preveja o resultado

1. Inicialmente a saudação é "Olá, Ada"; passe o mouse sobre o cartão e espere o título "Cliente: Ada".
2. Digite Grace: ambos seguem o mesmo valor de Dados. Inspecione o cartão: ele possui o formatado `title` e o resolvido `customer` atributo.
3. Limpe Nome: a saudação fica vazia; o título retém seu prefixo autorizado.
4. Substitua Visualizar HTML por `<h2>Preview two</h2><p>Only this frame changes.</p>`. O cabeçalho aparece dentro do quadro; a página externa permanece intacta. Inspecione o `sandbox` do iframe: está presente com um valor vazio.

## Altere-o e verifique você mesmo

Altere a máscara para `Welcome, {}` e o título para `^.name:Guest: {customer}`. Deixe o ponteiro de Dados intacto.

**Resposta:** uma edição de Nome ainda atualiza ambos os destinos com formatação diferente; nenhum provedor extra ou valor de Dados formatado compartilhado é necessário.

Exercício de edição inválida separado: renomeie apenas o slot de modelo para `{missing}`, depois recarregue. Espere um erro de atributo de Origem ausente. Restaure-o. Use `:=` para uma expressão com slots digitados; texto comum `${...}` não é interpolado ou consumido.

## O mesmo exemplo em estágios

e02 ensinou texto literal; b01 adicionou um ponteiro. O estágio 0.2.0 agora adiciona apresentação em torno desse mesmo valor sem um controlador copiando strings em múltiplas saídas. A seção 0.2.3 é explicitamente posterior: uma visualização de iframe não é uma substituição para texto literal seguro, e a sandbox não implica uma API de widget ou injeção de HTML bruto.

## Limites e próximo passo

Templates se aplicam a atributos visuais, não a texto de nó ou declarações de elemento de dados. Uma f-string Python estática é executada no host uma vez. Uma máscara nunca interpreta HTML. Mantenha a sandbox vazia padrão para este exercício; não adicione permissões de script. Um srcdoc autorizado literal tem um contrato diferente. Contrapartes JavaScript usam texto de template citado aqui, não interpolação de backtick JS.

Continue com [c17 · Data exchange](../../04-rpc/03-data_exchange.md). O [guia de vinculação de dados](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-130) fornece o contrato completo.

**Dados de exemplo:** `03-attribute_projection_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; vinculações lidam com edições posteriores.

</details>
