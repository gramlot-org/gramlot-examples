# Divulgação e progresso

**Experimente isto:** Abra e feche cada pergunta. A barra de progresso e o medidor mostram valores de exemplo fixos; abrir uma pergunta não inicia uma tarefa.

Detalhes expansíveis, uma barra de progresso e um medidor. Você aprende como declarar controles cujo comportamento básico já é fornecido pelo navegador.

**Usos:** Source e HTML/SVG nativos. Sem vinculação de dados.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Reconhecer o comportamento fornecido pelo HTML nativo em vez do código da aplicação.

**Antes desta lição:** [e03 · Listas](../01-html_basics/03-lists.md), [e04 · Página semântica](../01-html_basics/04-semantic_page.md). 

## Leia a página

Cada `details` contém um `summary` e parágrafo de resposta. O navegador alterna a divulgação. `progress(value=70, max=100)` e `meter(value=8, max=10)` são medições fixas, com rótulos explícitos.

Python constrói Source no servidor; seu equivalente JavaScript o constrói em Node/Bun ou em um Worker independente. Vinculações, ações e qualquer Lógica são executadas no navegador; strings Python contendo JavaScript não são executadas por Python.

## Experimente e preveja o resultado

1. Abra e feche "O que é Source?". A resposta muda de visibilidade sem um controlador criado.
2. Espere: Preparação permanece em 70% e Qualidade permanece em 8 de 10.

## Altere e verifique a si mesmo

Adicione outra pergunta/resposta à tupla e altere o valor de progresso para 80 **e** seu rótulo para "Preparação: 80%".

**Resposta:** outra divulgação e uma barra de 80% aparecem após o recarregamento. Atualizar apenas a barra deixaria um rótulo enganoso; este estágio não tem vinculação para mantê-los sincronizados.

## O mesmo exemplo em todos os estágios

Mais tarde b11 revisita a FAQ com `open="^.faq_open"`: uma caixa de seleção vinculada controla ambas as divulgações. O framework projeta esse valor para cada declaração; nenhuma lista de operações manuais de abrir/fechar é necessária.

## Limitações e próximo passo

Nenhuma tarefa ativa ou progresso de fundo está sendo medido. A divulgação nativa não é vinculação de dados.

Continue com [e08 · Formas SVG](../03-svg/01-svg_shapes.md). A [referência de autoria](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explica o contrato completo.

</details>
