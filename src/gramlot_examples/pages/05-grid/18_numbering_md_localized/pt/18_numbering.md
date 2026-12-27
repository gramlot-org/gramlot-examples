# Numeração e somas acumuladas

Três fórmulas não são armazenadas nas linhas. Cada grade as calcula em suas próprias linhas visíveis, em sua própria ordem:

- `#` é o número da linha, a partir de 1.
- `+=total` é a soma acumulada de `total`.

`%=total` é diferente: é o percentual de cada linha do total da coluna sobre todas as linhas e é escrita no Bag da linha como uma fórmula normal.

## Experimente

- Leia a **#** coluna e a **Acumulada** coluna: a soma acumulada cresce
  linha por linha e termina no total do pedido.
- Ordene Preço unitário em ordem decrescente. Os números recomeçam em 1 na nova ordem e a
  soma acumulada acumula nessa ordem.
- Digite `lamp` no campo de pesquisa. As duas linhas visíveis são numeradas 1 e 2 e a
  soma acumulada recomeça. As células dessas duas colunas têm um
  plano de fundo diferente: elas numeran apenas as linhas visíveis. Os números do cabeçalho de linha de uma
  grade com `rowHeaders=True` se comportam da mesma forma.
- Limpe a pesquisa. Os números retornam para 1..8 e o plano de fundo desaparece.
- **% do total** não muda com a pesquisa: ela cobre todas as linhas.

Classificar ou pesquisar por `#` ou pela soma acumulada é um erro, porque esses valores derivam da ordem e não são campos armazenados; clicar em seus cabeçalhos não classifica.

## Leia o código

```python
s.column('position', name='#', formula='#')
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('running', dtype='N', formula='+=total')
s.column('share', dtype='N', formula='%=total', calculated=True)
```

Uma fórmula que depende de um valor de exibição também é um valor de exibição. O plano de fundo distinto é a cor do tema `--gramlot-grid-filtered-numbering-background`. Duas grades nas mesmas linhas mostrariam sua própria numeração cada uma.
