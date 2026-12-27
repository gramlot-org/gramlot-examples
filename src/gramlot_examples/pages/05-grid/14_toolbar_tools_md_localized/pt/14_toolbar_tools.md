# Ferramentas da barra de ferramentas · exportação, impressão e números de linhas

Um FrameGrid sobre oito linhas de pedido. Três comutadores booleanos adicionam ferramentas da barra de ferramentas:
`export=True`, `printRows=True` e `advancedTools=True`. Cada ferramenta é um comando da barra de ferramentas que alcança a grade de seu quadro.

## Experimente

- Digite `lamp` no campo de pesquisa. Duas linhas permanecem.
- Abra o ícone de download (sua dica de ferramenta é **Exportar**) e escolha **CSV**. O navegador baixa `grid.csv` com as duas
  linhas visíveis na ordem de visualização, as legendas de coluna primeiro e os valores conforme a grade os mostra.
  mostra-os.
- Classifique o Preço unitário em ordem decrescente, limpe a pesquisa e exporte **JSON**. O arquivo
  é uma matriz de objetos com chave de campo, com valores brutos, na ordem classificada.
- Exportar **TYTX**, **XML** e **Excel**. TYTX e XML mantêm os rótulos das linhas. Excel
  escreve números como células numéricas.
- Selecione **Imprimir**. O navegador imprime as linhas visíveis como uma tabela simples.
- Abra o **…** menu (**Ferramentas avançadas**) e selecione **Números de linhas**. Os números das linhas aparecem;
  selecione-o novamente para ocultá-los. O menu repete Exportar e Imprimir.

## Leia o código

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True,
    export=True, printRows=True, advancedTools=True, height='340px')
```

`export=True` oferece CSV, JSON, TYTX, XML e Excel. Uma lista como
`export='csv,json'` restringe os formatos. O nome do arquivo é o rótulo da grade mais a extensão de formato. Apenas linhas visíveis e colunas visíveis são exportadas, portanto uma pesquisa, uma classificação ou um filtro de coluna altera o arquivo.

`printRows` e `advancedTools` seguem o mesmo padrão que `searchOn`: um comutador no quadro compõe uma barra de ferramentas `menuline` cujo comando pertence ao `grid`
namespace. `grid:lineNumbers` alterna `rowHeaders`. Um valor literal altera a Fonte da grade; um `^` ponteiro escreve Dados em seu lugar.

As linhas de amostra estão no `_data.tytx`adjacente, com preços Decimais exatos. Nada é enviado para um servidor.
