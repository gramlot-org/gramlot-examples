# Playground Live Source

**Experimente** — Adicione um item de lista, altere o título e remova a animação. Observe como a árvore Source e a página renderizada mudam juntas.

Um playground para adicionar, remover e alterar partes de uma página em execução, incluindo uma pequena animação SVG. Você aprende como as alterações de Source afetam a tela e como um controlador com `_timing` aciona uma animação que para com sua seção. Experimente depois de **Eventos** e **Ciclo de vida**.

**Usa** — Source ao vivo, ações de menu e um controlador cronometrado com Logic compartilhada do navegador. Sem vinculação de dados.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Separar alterações de Source ao vivo da reatividade de Data e deixar um controlador possuir um cronômetro.

**Antes desta lição:** [e10 · Cartões com ícones](../00-html_svg/04-page_composition/01-cards_with_icons.md), [c07 · Eventos](../03-controllers/03-events/01-events.md). 

## Leia a página

Em Python e JavaScript, cada ação de menu recebe seu nó Source de destino diretamente. Por exemplo, `items` identifica a lista nesta instância da lição. `this.builder.wrapSource(items).li(...)` adiciona um filho. O Bag da lista, `items.value`,suporta `popNode` e `clear`. As outras ações atualizam o título com `setValue`, alteram o círculo com `setAttr` e removem a seção de movimento de seu Bag pai.

O `animate` controlador e a cena SVG compartilham uma seção pai. O controlador encontra `scene.ball` no Bag Source dessa seção e atualiza seu `cx` a cada 50 ms. Remover a seção descarta o controlador e seu cronômetro. Python e JavaScript compartilham a mesma Logic do navegador.

Python constrói Source no servidor; seu equivalente JavaScript a constrói em Node/Bun ou em um Worker independente. Vinculações, ações e qualquer Logic são executadas no navegador; strings Python contendo JavaScript não são executadas por Python.

## Experimente e preveja o resultado

1. Comece com dois itens de lista. Adicione um: espere três. Remova o último: espere dois. Limpar lista: espere nenhum.
2. Alterar título: torna-se "Source está vivo!". Mude a cor da bola enquanto ela se move.
3. Remover animação: a seção de movimento inteira desaparece e seu controlador para com ela. Recarregar restaura a lista e animação originais.

## Altere e verifique a si mesmo

Alterar `_timing` do `animate` controlador de 0,05 para 0,1 segundos.

**Resposta:** as atualizações ocorrem cerca de metade das vezes; a posição ainda depende do tempo decorrido, então o movimento fica menos suave, não metade da velocidade. Remover a seção ainda para o cronômetro, sem código de limpeza.

## O mesmo exemplo em diferentes estágios

Em **0.2.0**, [b07 · SVG vinculado](../02-binding/03-presentation/02-bound_svg.md) faz a geometria seguir Data (`r="^.radius"`), enquanto c02 fornece temporização declarativa para um controlador. Esta lição já usa `_timing` para a tarefa repetida: o provedor possui o cronômetro e sua limpeza, portanto a página não tem código de cronômetro, configuração ou limpeza. A animação ainda escreve atributos Source; não é uma binding.

## Limites e próximo passo

Esta ponte avançada usa um `_timing` controlador e ações inline, portanto não é um snapshot executável puro 0.1.x, e as ações inline precisam do perfil CSP permissivo. Nenhuma persistência de Data ou sincronização de servidor está presente.

Continue com [b01 · Ponteiros](../02-binding/01-paths_and_updates/01-pointers.md). Consulte também [guia de data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) explica o contrato completo.

</details>
