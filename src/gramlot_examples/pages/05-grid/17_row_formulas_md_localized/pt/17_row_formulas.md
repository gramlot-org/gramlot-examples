# Fórmulas de linha · totais, IVA e cadeias

Uma coluna com um `formula` calcula seu campo para cada linha e escreve o resultado no Bag da linha. As linhas de pedido abaixo calculam o total da linha, o valor do IVA e o valor bruto.

## Experimente

- Altere Quantidade em uma linha e saia da célula. Total, valor do IVA e Bruto seguem em
  essa linha.
- Altere **IVA %** acima da grade durante a digitação (`live=True`). O valor do IVA e o
  valor bruto de cada linha seguem; os Dados da página `sample.vat` é a entrada.
- Altere Preço unitário. Total, depois valor do IVA, depois Bruto são recalculados nesta
  ordem.
- Abra o Inspector: os resultados da fórmula são escritos nos nós da linha, então qualquer
  outra grade ou formulário nas mesmas linhas os vê.

## Leia o código

```python
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('tax', dtype='N', formula='total * vat / 100',
         formula_vat='^.vat', calculated=True)
s.column('gross', dtype='N', formula='total + tax', calculated=True)
```

Os nomes de fórmulas referem-se aos campos de linha e aos `formula_<name>` parâmetros. `formula_vat`
escrito `^.vat` recalcula quando esses Dados mudam; `=path` leria o valor atual sem ativar, e qualquer outro valor é um literal. O caminho é relativo ao contêiner `datapath`aqui `sample`.

As colunas formam uma cadeia: `gross` depende de `tax`que depende de `total`. A grede as avalia em ordem de dependência, onde quer que sejam declaradas, e rejeita um ciclo. `calculated=True` calcula a fórmula quando a grade configura; caso contrário, ela primeiro é executada quando uma dependência muda.

Os preços e o IVA são Decimais exatos (`dtype='N'`). As fórmulas aqui são aritmética simples, portanto são avaliadas sem compilar código e mantêm a precisão Decimal. Uma fórmula recalcula quando um valor confirmado chega ao Bag, não enquanto um rascunho está sendo digitado. Outras expressões JavaScript também são possíveis; elas são executadas apenas a partir de um `struct` inline e precisam de uma página que permita avaliação inline.
