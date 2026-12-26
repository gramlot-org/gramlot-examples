# Pesquisar · texto, números e datas

Um FrameGrid, oito produtos de exemplo e um controle de pesquisa. O campo arredondado contém o seletor de coluna, ícone de pesquisa e um botão limpar interno. O botão limpar aparece apenas quando há texto. O rótulo da coluna tem um fundo sutil separado; o foco usa uma borda neutra sem halo externo. Clique no ícone de informações circulado para obter instruções adequadas à coluna selecionada.

## Experimente

| Escolha | Digite | Resultado |
| --- | --- | --- |
| Todas as colunas | `lamp` | Luminária de latão e Luminária de mesa |
| Produto | `lamp\|desk` | Luminária de latão, Mesa de carvalho e Luminária de mesa |
| Categoria | `^Furniture$` | Os quatro registros de móveis |
| Quantidade | `> 2` | Quatro produtos com mais de duas unidades |
| Quantidade | `= 0` | Luminária pendente |
| Preço unitário | `<= 100` | Luminária de latão, Luminária de mesa e Luminária de parede |
| Atualizado | `>= 2026-10-15` | Cinco produtos atualizados em ou após 15 de outubro |

Texto é uma expressão regular sem distinção de maiúsculas e minúsculas. Uma palavra simples pesquisa em qualquer lugar;
`^` e `$` ancoram seu início/fim, e `|` significa uma ou outra alternativa. **Todas as colunas**
pesquisam seu texto exibido. Uma coluna número/data selecionada compara seu valor Bag bruto, usando `=`, `>`, `>=`, `<`, `<=` ou `!` (não igual).

Use pontuação decimal e datas locais do seu navegador; datas ISO também são aceitas. Nenhuma localidade é forçada por esta página. A entrada permanece visualmente vazia até você digitar. Clique **Instruções de pesquisa** (o i circulado) para a sintaxe da coluna selecionada; clique fora ou pressione Escape para descartar as instruções.

Digite `>` sozinho em Quantidade: uma explicação aparece e o último resultado válido permanece visível. Conclua a comparação para aplicá-la. O **×** ou **Escape**
interno limpa a entrada e restaura todas as linhas. Mudar de colunas limpa a consulta anterior. Ordenar um cabeçalho, pesquisar e depois limpar preserva a ordem atual.

## Leia o código

```python
frame = pane.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True, height='330px')
s = frame.grid.struct()
s.column('description', name='Product')
s.column('quantity', name='Quantity', dtype='L')
s.column('price', name='Unit price', dtype='N')
s.column('updated', name='Updated', dtype='D')
```

`searchOn=True` ativa Todas as colunas mais as colunas declaradas. Use
`searchOn='Product:description,Stock:quantity'` para um menu restrito com suas próprias legendas, ou `searchOn='*LRN'` apenas para colunas numéricas.

O filtro aceito e as `filtered` derivadas pertencem à visualização de coleção desta grade. Os registros Bag originais são compartilhados e inalterados. A pesquisa é residente e não envia uma consulta a um servidor. O `_data.tytx` adjacente armazena os dados de exemplo; Python e JavaScript criam Source equivalente. A lição não adiciona filtragem específica da aplicação, manipuladores de eventos ou estilo de componente duplicado.
