# Criar uma página de evento completa

**Experimente:** Use a navegação da página, inspecione a programação e abra uma pergunta. Esta página estática completa combina as técnicas pequenas de HTML e SVG das aulas anteriores.

Uma página de evento completa que combina as partes de HTML e SVG desta seção. Você aprende como organizar uma página maior em pequenos métodos de construção. Depois, **Página completa com binding** faz a mesma página seguir dados compartilhados.

**Usa:** Source e HTML/SVG nativos. Sem binding de Data.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Montar uma página estática completa a partir de seções Source já compreendidas.

**Antes desta aula:** [e04 · Página semântica](../01-html_basics/04-semantic_page.md), [e07 · Divulgação nativa](../02-native_controls/02-native_disclosure.md), [e09 · Composição SVG](../03-svg/02-svg_composition.md), [e11 · Relatório estático](02-static_report.md). 

## Leia a página

`main` chama auxiliares para cabeçalho, hero, destaques, programação, palestrantes, mapa e FAQ. A programação e os cartões de palestrante leem tuplas locais. Links de âncora nativos conectam a navegação aos IDs de seção; o mapa é uma ilustração SVG.

Python constrói Source no servidor; seu equivalente JavaScript o constrói em Node/Bun ou em um Worker independente. Bindings, ações e qualquer Lógica são executados no navegador; strings Python contendo JavaScript não são executadas por Python.

## Experimente e preveja o resultado

1. Siga Programação e conte três sessões; Palestrantes mostra Mira e Theo.
2. Abra o FAQ sobre o mapa: diz que o mapa não é interativo. Não há ação de reserva.

## Mude e verifique você mesmo

Adicione uma quarta tupla de sessão, depois mude a legenda da tabela de "Três sessões curtas" para "Quatro sessões curtas".

**Resposta:** quatro linhas aparecem após recarregar; a legenda requer sua própria edição porque é literal. Adicionar um palestrante a uma sessão não adiciona automaticamente um cartão de palestrante: `SPEAKERS` é um conjunto de dados separado.

## O mesmo exemplo em diferentes etapas

Mantenha esta página como a etapa anterior. Em **0.2.0**, [b11 · Página completa com binding](../../02-binding/04-complete_page.md) revisita a página de evento: um título Data orienta vários textos, um sinalizador de palestrante controla tanto a linha quanto o cartão, e um sinalizador de FAQ controla cada resposta. Esses ponteiros compartilhados eliminam código de atualização separado para cada destino; os novos controles tornam a página posterior mais rica em vez de universalmente mais curta.

## Limites e próximo passo

"Completo" significa um exemplo composto dos recursos nesta etapa, não um aplicativo de reserva ou cobertura de todas as APIs Gramlot.

Continue com [e13 · Playground Live Source](../../07-tools/01-live_source.md). Consulte também [referência de criação](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explica o contrato completo.

</details>
