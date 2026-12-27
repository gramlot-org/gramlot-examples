# Caminhos de vinculação

**Teste isto:** Compare o mesmo valor através de um caminho absoluto, um caminho relativo e uma âncora. Edite um campo e observe apenas as visualizações vinculadas a esse caminho mudarem.

Campos e texto compartilham os mesmos valores. Edite um campo e veja qual texto o segue. Você aprende a diferença entre `^` (continuar seguindo) e `=` (ler sem se inscrever), e como um caminho Data localiza um valor.

**Usa:** Source, Data, ponteiros e vinculação nativa. Sem chamadas de endpoint.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Resolver caminhos Data e prever quais textos seguem uma edição.

**Antes desta lição:** [e01 · Hello World](../../00-html_svg/01-html_basics/01-hello_world.md), [e06 · Forms](../../00-html_svg/02-native_controls/01-forms.md).

## Leia a página

`^` lê e se inscreve; `=` lê sem se inscrever. `datapath="settings"` faz `.caption` relativo a `settings`. O `_data.tytx` companheiro de mesmo nome inicializa os dados de amostra antes da primeira exibição.

```python
settings.textbox(lbl="Caption", value="^.caption", id="caption-field")
settings.p("=.caption", id="first-caption")
```

O título usa `^settings.caption`. `#settings.caption` usa o contexto do nó Source com `nodeId="settings"`; `#FORM.name` usa o contexto de formulário mais próximo. `.name?role` lê um atributo Data **atributo**, não um atributo DOM.

Python constrói Source no servidor; seu equivalente JavaScript o constrói em Node/Bun ou em um Worker independente. Vinculações, ações e qualquer Logic são executadas no navegador; strings Python contendo JavaScript não são executadas por Python.

## Tente e preveja o resultado

1. Inicialmente espere "Pointers", Ada Lovelace e Mathematician.
2. Digite "My caption" e **saia do campo**: o título e a referência simbólica mudam, mas o `=` parágrafo ainda diz "Pointers".
3. Altere Role para Writer e saia do campo: a exibição da função muda; o nome da pessoa não muda.

## Altere-o e verifique você mesmo

Altere apenas o parágrafo de `"=.caption"` para `"^.caption"` e recarregue; edite a legenda novamente.

**Resposta:** agora segue também. A mudança de um caractere adiciona uma inscrição, não outro manipulador de eventos. Um `=` argumento de um controlador é diferente: é lido a cada execução do controlador, sem acioná-lo.

## O mesmo exemplo em diferentes estágios

Anteriormente e01 renderizava um título literal. Aqui a declaração é `pane.h1("^settings.caption")` mais dados inicializados. Em uma edição, nenhuma Source busca/`setValue` é necessária: o ponteiro fornece essa conexão. O estado inicial e o comportamento do tempo de execução agora estão separados.

## Avançado: o mesmo nome de diferentes origens (0.2.0)

A seção adicionada tem um `_anchor` no contexto Data `contexts`, então um filho com `.child`. Leia os três parágrafos: a `.name` lê Inner; `#ANCHOR.name` lê Outer. `^.#parent.name` começa a partir do contexto Data local resolvido `contexts.child`, cancela seu último segmento e lê Outer. `#parent` é um segmento de caminho Data, não uma busca de nó Source. Um `^#parent.name` simples à esquerda não é a declaração usada aqui.

Altere `contexts.name` para Outside em `01-pointers_data.tytx` e recarregue. **Resposta:** os parágrafos de âncora e caminho-pai mudam; a leitura local permanece Inner. Agora altere `contexts.child.name`: apenas o parágrafo local muda. O `nodeId`, HTML `id`e contexto Data são identidades distintas.

## Limites e próximo passo

Entradas aqui usam `change`, não digitações ao vivo. Não prefixe caminhos Data com o `main` Source. A seção avançada distingue `#ANCHOR` do segmento de caminho Data `.#parent`; não trate `#parent` como um identificador de nó Source.

Continue com [b02 · Variable datapath](02-variable_datapath.md). O [guia de ligação de dados](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) explica o contrato completo.

**Dados de exemplo:** `01-pointers_data.tytx` fornece a Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; as ligações tratam edições posteriores.

</details>
