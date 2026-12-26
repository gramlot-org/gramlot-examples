# Executar um controlador a partir de um botão

**Experimente:** Pressione o primeiro botão normalmente, depois com Shift ou Alt. Seu controlador aninhado recebe a contagem de cliques e os modificadores; os outros botões acionam caminhos Data.

Um controlador dentro de um botão é executado quando você o clica. Você aprende como o botão fornece parâmetros de clique, incluindo teclas modificadoras, à ação.

**Usos:** Ligação de dados e controladores de botão locais.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Use um mecanismo de botão declarado e inspecione seus parâmetros de clique.

**Antes desta lição:** [c02 · Controller](../01-logic/02-controller.md), [c05 · Node methods](../01-logic/05-node_methods.md).

## Leia a página

O primeiro botão tem um controlador aninhado; os outros usam `fire` ou `fire_<name>`. A precedência de mecanismo não é uma escolha: combinar mecanismos em um botão é um erro. Um mecanismo o torna um botão que não é de envio.

```python
button = nested.button("Press me, also with Shift or Alt", id="press")
button.dataController("this.SET('.clicks', button_counter)")
```

Este trecho reduzido foca no contador; a página fornecida também escreve teclas modificadoras. `button_counter`, booleanos modificadores e `_evt` são fornecidos por Gramlot.

Python constrói Source no servidor; sua contraparte JavaScript o constrói em Node/Bun ou em um Worker independente. Ligações, ações e qualquer Lógica são executadas no navegador; strings Python contendo JavaScript não são executadas por Python.

## Experimente e preveja o resultado

1. Clique no primeiro botão com Shift: contador 1 e chaves Shift.
2. Clique em Salvar com Alt: o resultado diz "disparado com Alt".
3. Clique em Salvar e feche sem modificadores: o log recebe "save, close" em ordem de declaração.

## Altere e verifique

Adicione outro clique ao primeiro botão sem modificadores.

**Resposta:** o contador é 2 e as chaves ficam ausentes. Você não escreveu uma rotina de incremento do contador ou extraiu modificadores do evento do navegador você mesmo.

## O mesmo exemplo entre estágios

No posterior **0.2.14** [c11 · Call on click](../../04-rpc/01-server_calls/03-call_on_click.md), o mesmo padrão de botão aninhado usa `dataRpc` para uma chamada ao servidor. O framework fornece dispatch, tratamento de resposta/erro e posicionamento de resultado, portanto um controlador de clique não precisa coordenar a solicitação por si só. Ambos os estágios permanecem explícitos; ações locais não implicam subitamente persistência de servidor.

## Limites e próximo passo

O contador pertence ao botão e sobrevive a uma reconstrução desse nó; um botão recém-criado não é a mesma identidade. Não adicione um `action` ao botão do controlador aninhado existente.

Continue com [c07 · Events](../03-events/01-events.md). Veja também [guia de ligação de dados](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-075) explica o contrato completo.

**Dados de amostra:** `01-button_controller_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da interface; as ligações de dados tratam das edições posteriores.

</details>
