# Página semântica

**Tente isso:** Use Story e Notes para se mover entre seções. Compare header, navigation, main, article e footer com a estrutura na fonte.

Uma página com um header, navigation, main content e footer. Você aprende como HTML dá a cada parte um papel e como links levam a seções dentro da página.

**Usos:** Source e HTML/SVG nativos. Sem data binding.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Construir regiões semânticas e conectar navegação aos seus IDs.

**Antes desta lição:** [e02 · Texto e links](02-text_and_links.md), [e03 · Listas](03-lists.md). 

## Leia a página

O Source declara `header`, `nav`, um marco main, um `article`, um `aside` e `footer`. `aria_label` nomeia a navegação. Os links de Story e Notes direcionam para `id="story"` e `id="notes"`.

```python
nav.a("Story", href="#story")
article = main_content.article(id="story", class_="stack")
```

Aqui `main_content` é uma variável de elemento, distinta do método Page `main(root)`.

Python constrói Source no servidor; seu equivalente JavaScript o constrói em Node/Bun ou em um Worker independente. Bindings, actions e qualquer Logic executam no navegador; strings Python contendo JavaScript não são executadas pelo Python.

## Tente e preveja o resultado

1. Ative Notes, depois Story. Cada link direciona sua seção dentro da visualização.
2. Inspecione o Source: cards visuais e marcos semânticos são declarações, não um template HTML separado.

## Mude e verifique você mesmo

Adicione `main_content.article(id="references").h2("References")` e um link de navegação com `href="#references"`.

**Resposta:** um terceiro destino aparece; o navegador controla o salto. Adicionar apenas um link não criaria um article.

## Limites e próximo passo

Markup de marco não por si só prova a acessibilidade de um aplicativo inteiro. Esta lição não possui roteador de cliente ou banco de dados.

Continue com [e05 · Tabelas](05-tables.md). Veja também [referência de autoria](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explica o contrato completo.

</details>
