# Relatório estático

**Experimente isto:** Leia o relatório do resumo para o detalhe. Acompanhe como linhas e totais se tornam tabelas e gráficos; estes são resultados de amostra fixa, não um serviço em tempo real.

Um relatório com resumo, gráfico e tabela, todos construídos a partir dos mesmos dados. Você aprende como reutilizar esses valores para criar visualizações consistentes.

**Usa:** Source e HTML/SVG nativo. Sem Data binding.

<details>
<summary>Mais detalhe</summary>

**Objetivo:** Manter um resumo, gráfico e tabela consistentes com um conjunto de dados.

**Antes desta lição:** [e05 · Tabelas](../01-html_basics/05-tables.md), [e08 · Formas SVG](../03-svg/01-svg_shapes.md), [e09 · Composição SVG](../03-svg/02-svg_composition.md). 

## Leia a página

`REGIONS` move o resumo, barras SVG, legenda e tabela. Inicialmente North = 12, South = 9 e West = 15, total 36. Cada largura de barra é `value * 23`; a posição do rótulo também usa esse valor. O título SVG é texto literal separado.

Python constrói Source no servidor; seu equivalente JavaScript a constrói no Node/Bun ou em um Worker independente. Bindings, ações e qualquer Lógica são executados no navegador; strings Python contendo JavaScript não são executadas por Python.

## Experimente e preveja o resultado

1. Verifique o total 36 e a contagem de regiões 3.
2. Compare a barra mais longa com a tabela: West tem 15, portanto sua barra tem 345 unidades de viewBox de largura.

## Altere e verifique você mesmo

Altere North de 12 para 14. Atualize o título SVG literal de "North 12" para "North 14" e recarregue.

**Resposta:** total 38, ainda três regiões e largura de barra North 322. A tabela/gráfico visível recomputa a partir da tupla; o título acessível precisava de uma edição explícita porque é literal.

## Limites e próximo passo

Este é um relatório estático. Não o chame de serviço de dados em tempo real e não deixe a descrição acessível desatualizada ao alterar seu conjunto de dados.

Continue com [e12 · Página completa](03-complete_page.md). Consulte também [referência de autoria](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explica o contrato completo.

</details>
