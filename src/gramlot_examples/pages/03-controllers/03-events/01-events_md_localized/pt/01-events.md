# Lidar com eventos do navegador e do componente

**Experimente:** Clique em um chip, digite no campo e mova-se sobre a área do ponteiro. As leituras visíveis mostram qual evento chegou a cada nó Source declarador.

Os elementos declaram como respondem aos eventos do navegador. Você aprende onde um evento é tratado e como o nó Source declarador atualiza Data.

**Usos:** Data e manipuladores de eventos inline. Grupos de eventos nomeados precisam do recurso Kajenn separado.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Siga um evento declarado até o nó declarador e sua escrita Data.

**Antes desta lição:** [c02 · Controller](../01-logic/02-controller.md), [c06 · Button controller](../02-actions/01-button_controller.md).

## Leia a página

`connect_onclick` declara um ouvinte possuído pelo nó Source. Inline `this` é o nó declarador, enquanto `event.target` pode ser um descendente. A seção registra o ID do chip clicado; digitar registra o comprimento e a última tecla; passar o mouse escreve uma classe.

O próprio `event.target.value.length` é usado apenas para explicar o payload daquele evento, não para extrair controles não relacionados ou criar um estado de formulário paralelo. O estado do campo de aplicação normal usa uma `value` binding como em b04.

Python constrói Source no servidor; sua contrapartida JavaScript a constrói no Node/Bun ou em um Worker independente. Bindings, actions e qualquer Logic são executados no navegador; strings Python contendo JavaScript não são executadas pelo Python.

## Experimente e preveja o resultado

1. Clique em verde: a exibição da seção mostra `chip-green`, porque o filho era o alvo do evento.
2. Digite "cat": o comprimento se torna 3 e a última tecla reflete seu último pressionamento de tecla.
3. Mova-se sobre/para fora da caixa: sua classe muda e depois retorna a card.

## Altere-o e verifique a si mesmo

Adicione `connect_onfocus="this.SET('.key', 'focused')"` à entrada, recarregue e foque nela antes de digitar.

**Resposta:** A última tecla primeiro mostra focused; digitar então a substitui pela tecla do evento de teclado. O mesmo contexto Source resolve `.key`.

## O mesmo exemplo entre estágios

Para a maioria das edições de campo, o `value` pointer de b04 substitui um manipulador input-to-Data de autoria. Esta lição de evento permanece útil quando o próprio payload do evento importa. Ambos são mecanismos 0.2.0, não marcos de lançamento separados.

## Limites e próximo passo

Remover um nó remove seus ouvintes. Manipuladores nomeados requerem uma `group.method` de `js_requires`; um método Logic de raiz usado por `func` não é um substituto. A galeria comum não tem recurso host; a lição de grupo nomeado pertence ao genro-kajenn. Código inline precisa do perfil CSP permissivo.

Continue com [c08 · End-to-end story](../04-complete_examples/01-end_to_end.md). Ver também [guia de vinculação de dados](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-075) explica o contrato completo.

**Dados de exemplo:** `01-events_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; as vinculações lidam com edições posteriores.

</details>
