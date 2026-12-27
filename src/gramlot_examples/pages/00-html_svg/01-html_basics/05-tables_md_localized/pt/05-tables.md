# Tabelas com cabeçalhos e totais

**Experimente:** Verifique um total de linha e os totais finais. Em sua própria cópia, adicione uma região a ROWS: o loop e os cálculos a incluem automaticamente.

Uma tabela com cabeçalhos, linhas e um total. Você aprende a transformar um pequeno conjunto de dados em uma tabela legível sem repetir as declarações de linha.

**Usos:** Source e HTML/SVG nativo. Sem vinculação de dados.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Derivar linhas e totais de um conjunto de dados único e fixo.

**Antes desta lição:** [e03 · Listas](03-lists.md). 

## Leia a página

`ROWS` contém North (12, 8), South (9, 11) e West (15, 6). `thead`, `tbody` e `tfoot` fornecem a estrutura da tabela; `scope` identifica cabeçalhos de linha/coluna. Python computa `q1 + q2` antes de escrever cada célula.

```python
for value in (q1, q2, q1 + q2):
    row.td(str(value))
```

Python constrói Source no servidor; sua contraparte JavaScript o constrói em Node/Bun ou em um Worker independente. Bindings, ações e qualquer Logic são executados no navegador; strings Python contendo JavaScript não são executadas por Python.

## Experimente e preveja o resultado

1. Verifique os totais de linha: 20, 20 e 21.
2. Verifique o rodapé: Q1 = 36, Q2 = 25, total = 61. Explique por que ambos os totais usam as mesmas tuplas.

## Altere e verifique a si mesmo

Adicione `("East", 2, 3)` a `ROWS` e recarregue.

**Resposta:** os novos totais de linha 5; o rodapé fica 38, 28 e 66. Nenhuma aritmética específica de célula precisa ser editada, porque o loop e as somas lêem o conjunto de dados ampliado.

## O mesmo exemplo em vários estágios

Na lição posterior 0.2.0 c01, a mesma ideia de um total computado se torna `dataFormula`: as entradas modificam Data e a estrutura agenda recomputação. O cálculo estático antigo permanece válido para um relatório fixo.

## Limites e próximo passo

Os totais são fixos no Source compilado. Editar uma constante requer uma reconstrução/recarregamento; não estabelece fórmulas dinâmicas.

Continue com [e06 · Formulários](../02-native_controls/01-forms.md). Consulte também a [referência de autoria](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) que explica o contrato completo.

</details>
