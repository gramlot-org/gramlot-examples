# Compor uma cena SVG

**Experimente:** Localize as casas, árvores e flores repetidas. Cada pequeno método recebe uma posição; loops reutilizam esses métodos para criar uma cena.

Uma cena SVG montada a partir de partes menores. Você aprende como grupos e métodos reutilizáveis de construção de páginas mantêm um desenho maior fácil de acompanhar.

**Usa:** Source e HTML/SVG nativos. Sem vinculação de dados.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Reutilizar métodos de construção de Source para compor uma cena.

**Antes desta lição:** [e03 · Listas](../01-html_basics/03-lists.md), [e08 · Formas SVG](01-svg_shapes.md). 

## Leia a página

`house`, `tree` e `flower` preencha um grupo no mesmo SVG. Uma transformação move o grupo inteiro, então suas coordenadas filhas permanecem locais.

```python
for x in (115, 330):
    self.house(drawing, x)
# Inside house:
group = drawing.g(transform=f"translate({x} 0)")
```

Python constrói Source no servidor; seu equivalente JavaScript o constrói em Node/Bun ou em um Worker independente. Vinculações, ações e qualquer Logic são executadas no navegador; strings Python contendo JavaScript não são executadas por Python.

## Experimente e preveja o resultado

1. Conte duas casas, três árvores e três flores.
2. Compare as duas casas: suas declarações filhas são compartilhadas; apenas a translação do grupo difere.

## Altere e verifique você mesmo

Altere as posições das casas para `(115, 330, 210)` e recarregue.

**Resposta:** três casas são construídas. A adicionada pode se sobrepor à cenografia existente: um loop reutiliza declarações, mas não resolve automaticamente o layout. Tente uma viewBox mais ampla ou um reposicionamento deliberado.

## Limites e próximo passo

Estes são métodos ordinários de ajudante de Page construindo Source, não um registro de receitas ou uma API de componentes. A cena é estática.

Continue com [e10 · Cartões com ícones](../04-page_composition/01-cards_with_icons.md). Consulte também [referência de autoria](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explica o contrato completo.

</details>
