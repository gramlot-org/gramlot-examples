# Uma página completa orientada por Dados

**Experimente:** Edite os controles vinculados da página e acompanhe os valores repetidos na página completa. Compare esta versão ao vivo com a página estática anterior.

A página de evento de **Uma página completa** agora segue Dados compartilhados. Altere um valor e veja-o atualizar em vários locais. Você aprende como tornar uma página existente interativa mantendo sua estrutura.

**Utiliza:** Source, Data, ponteiros e vinculação nativa. Nenhuma chamada de endpoint.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Revisit a página de evento com Dados compartilhados orientando vários destinos.

**Antes desta lição:** [e12 · Página completa](../00-html_svg/04-page_composition/03-complete_page.md), [b05 · Caixa de seleção e rádio](02-editing/02-checkbox_radio.md), [b06 · Estilo e visibilidade](03-presentation/01-style_and_visibility.md), [b10 · Formas SVG com vinculação](03-presentation/03-svg_shapes.md).

## Leia a página

O `event` registro de Dados orienta o título, visibilidade do palestrante, seleção de mapa e FAQ. `html_main`, armazenado em `main_content`, é o ponto de referência HTML.

```python
header.h1("^.title", id="title")
header.textbox(lbl="Event title", value="^.title", live=True, id="title-field")
# In the hero:
hero.p("^.title")
```

Um sinalizador de palestrante controla a linha de cronograma e o cartão do palestrante. A sessão conjunta não tem ponteiro de visibilidade e permanece visível. Os booleanos de rádio controlam os anéis do mapa; ambas as divulgações de FAQ vinculam `open` a um sinalizador.

Python constrói Source no servidor; sua contraparte JavaScript o constrói em Node/Bun ou em um Worker independente. Vinculações, ações e qualquer Logic executam no navegador; strings Python contendo JavaScript não são executadas por Python.

## Tente e preveja o resultado

1. Edite Título do evento: título e texto do herói mudam juntos.
2. Desmarque Sessões de Theo: sua linha solo e cartão ficam invisíveis mantendo espaço; a sessão conjunta permanece.
3. Escolha Salão: seu anel aparece e o de Estúdio desaparece. Marque Abrir todas as respostas: ambas as respostas de FAQ abrem.

## Altere e verifique-se

Em `04-complete_page_data.tytx`, altere `event.title` e defina `event.show.theo` como false.

**Resposta:** ambos os destinos de título recebem o novo valor e ambos os destinos de Theo começam invisíveis. Você altera os Dados iniciais uma vez para cada conceito, não cada nó de Source afetado.

## O mesmo exemplo em diferentes estágios

**E12 anterior:** cronograma, cartões e FAQ são estáticos, e o mapa não tem seleção.

**Depois 0.2.0:** `visible="^.show.theo"` pode ser reutilizado para ambos os destinos de Theo; `open="^.faq_open"` controla ambas as respostas. Um conjunto de ponteiros declarativos substitui rotinas de atualização separadas por destino. O título é deliberadamente reutilizado no herói, cuja descrição estática anterior era diferente. A página também omite a seção Destaques anterior: esta é uma variação de ensino, não uma reescrita pixel-idêntica.

## Limites e próximo passo

O mapa não possui serviço de roteamento. Alternar manualmente uma divulgação nativa não é declarado como uma escrita em `.faq_open`; a caixa de seleção compartilhada é a demonstração de controle de estado. Nenhuma gravação ou reserva no servidor é executada.

Continue com [c01 · Formula](../03-controllers/01-logic/01-formula.md). O [guia de vinculação de dados](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) explica o contrato completo.

**Dados de exemplo:** `04-complete_page_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; as vinculações lidam com edições posteriores.

</details>
