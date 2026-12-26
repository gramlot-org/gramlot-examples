# Chamar métodos em um nó Source

**Experimente:** Experimente SET, PUT e FIRE e compare o valor com o contador de notificações. GET lê o valor armazenado, incluindo um PUT silencioso.

Os botões leem e alteram Data de diferentes formas. Você aprenderá a diferença entre escritas que notificam, escritas silenciosas, leituras e eventos disparados.

**Usa:** Métodos Source, Data e nó local.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Distinguir escritas que notificam, escritas silenciosas, leituras e eventos disparados.

**Antes desta lição:** [b01 · Ponteiros](../../02-binding/01-paths_and_updates/01-pointers.md), [c02 · Controlador](02-controller.md), [c04 · Expressões embutidas](04-inline_expressions.md).

## Leia a página

As ações chamam métodos de seu nó Source: `SET` escreve e notifica, `GET` lê, `PUT` escreve silenciosamente, `FIRE` notifica mesmo para o mesmo valor disparado e redefine silenciosamente depois. `FIRE_AFTER` agenda um disparo em milissegundos e pertence ao tempo de vida do nó.

O contador de notificações é um observador de `.value`; `.read` é apenas um instantâneo exibido feito por GET value.

Python constrói Source no servidor; sua contrapartida JavaScript a constrói no Node/Bun ou em um Worker independente. Bindings, ações e qualquer Lógica são executados no navegador; strings Python contendo JavaScript não são executadas por Python.

## Experimente e preveja o resultado

1. Comece com valor 0 e contagem de notificações 0. Clique em PUT: o valor exibido permanece 0.
2. Clique em GET value: seu instantâneo mostra 10. Clique em SET: ele lê 10, escreve 11 e o valor exibido se torna 11; notificações se tornam 1.
3. Dispare "agora" duas vezes: pings avançam duas vezes. FIRE_AFTER relata "depois" após cerca de um segundo.

## Altere e verifique você mesmo

Recarregue e clique em PUT duas vezes, depois GET value, depois SET.

**Resposta:** instantâneo 20, depois valor exibido 21 e uma notificação. Escritas silenciosas alteram Data mesmo que exibições inscritas não tenham sido notificadas.

## Limites e próximo passo

PUT não é um segundo armazenamento de estado e não significa que a escrita falhou. Não o use quando outras visualizações devem atualizar imediatamente. Um disparo atrasado é cancelado quando seu nó proprietário é removido.

Continue com [c06 · Controlador de botão](../02-actions/01-button_controller.md). Consulte também [guia de data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) explica o contrato completo.

**Dados de exemplo:** `05-node_methods_data.tytx` fornece o Bag inicial em Python e JavaScript. Padrões de interface inicializam o estado da IU; bindings lidam com edições posteriores.

</details>
