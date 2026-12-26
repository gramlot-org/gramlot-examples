# Cartões com ícones

**Experimente** — Remova o cartão do meio com ×. Verifique que o primeiro e o último cartões mantêm seus títulos e ícones.

Três cartões, cada um com um ícone SVG. Você aprende como combinar texto e desenhos. Os botões × adicionam uma etapa posterior: remover um cartão de Source também o remove da tela. Volte aos botões depois **Eventos**.

**Usos** — Source, HTML, SVG e um manipulador de clique do navegador.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Remova um ramo de Source e deixe Gramlot remover o DOM correspondente.

**Antes desta lição:** [e09 · Composição SVG](../03-svg/02-svg_composition.md), [c07 · Eventos](../../03-controllers/03-events/01-events.md). 

## Leia a página

Cada botão × é um filho direto de seu cartão. No manipulador de clique, `this.parentNode` é o nó Source do cartão. Chamar `card.parentBag.popNode(card.label)` remove esse cartão e seu SVG, onde quer que o grupo esteja montado.

Os rótulos `structure`, `drawing` e `reading` identificam irmãos no mesmo Bag de Source. Um `nodeId` identifica um nó Source em toda a página. Um `id` identifica um elemento DOM.

Python constrói Source no servidor; sua contraparte JavaScript o constrói em Node/Bun ou em um Worker independente. Ligações, ações e qualquer Logic são executadas no navegador; strings Python contendo JavaScript não são executadas por Python.

## Experimente e preveja o resultado

1. Clique × em Drawing. Exatamente esse cartão desaparece e os outros dois permanecem.
2. Remova os outros e depois recarregue: todos os três retornam porque o host constrói o Source inicial novamente.

## Mude e verifique você mesmo

Adicione uma quarta tupla a `CARDS` e um ramo correspondente em `icon`. Dê à tupla um novo rótulo de Source e depois recarregue e remova-o.

**Resposta:** quatro cartões aparecem e a remoção ainda direcionada para um rótulo. Reusar o rótulo de outro cartão não lhe daria uma identidade estável e independente.

## O mesmo exemplo em estágios

No estágio de ligação posterior, b08 e c08 envolvem operações relacionadas de Source em Logic nomeada e as combinam com Data. Para valores que apenas alteram geometria/texto, b07 substitui escritas de Source repetidas com ponteiros; remover estrutura ainda usa operações de Source.

## Limites e próximo passo

As alterações são locais, não persistidas ou sincronizadas com um servidor. Os cartões são apenas de Source; a declaração do botão é uma camada de comportamento inline posterior. A Logic de acompanhamento instalada está vazia aqui.

Continue com [e11 · Relatório estático](02-static_report.md). Consulte também a [referência de autoria](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) que explica o contrato completo.

</details>
