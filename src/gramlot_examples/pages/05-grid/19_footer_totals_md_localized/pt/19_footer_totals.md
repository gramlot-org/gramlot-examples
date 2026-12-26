# Totais do rodapé

Uma linha de rodapé soma colunas. `footer='Totals'` mostra a linha com uma legenda, e
`totalize=True` em uma coluna soma seu campo.

## Experimente

- Leia o rodapé: a quantidade total e o total do pedido, formatados com
  `footer_format='0.00'`.
- Abaixo da grade, **Total do pedido** é um elemento de página que lê a mesma soma de
  `^.totalize.total` em Data.
- Procure por `lamp`. A grade mostra duas linhas, mas o rodapé e o total da página
  não mudam: os totais cobrem todas as linhas do armazenamento, não apenas as exibidas.
- Abra Inspector e encontre `sample.totalize`. A grade escreve um caminho para cada
  coluna totalizada.

## Leia o código

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', footer='Totals', searchOn=True, height='340px')
s.column('quantity', dtype='L', totalize=True)
s.column('total', dtype='N', formula='quantity * price', calculated=True,
         totalize=True, footer_format='0.00')
main_content.div().span('^.totalize.total', dtype='N', format='0.00')
```

`footer=True` mostra a linha sem legenda. `totalize=True` publica a soma para
`.totalize.<field>` relativo à Fonte da grade. Um valor de texto, `totalize='.summary.done'`, fornece outro caminho Data. Os totais também são publicados quando nenhuma linha de rodapé é exibida. Booleanos contam como 0 e 1.

`footer_value` define um texto de rodapé fixo para uma coluna. Um total que não pode ser calculado é publicado como null e exibido como um travessão com o erro como dica de ferramenta. Os totais das linhas filtradas não são publicados.
