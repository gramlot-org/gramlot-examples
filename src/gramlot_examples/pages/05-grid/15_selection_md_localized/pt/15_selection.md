# Seleção · nenhuma, única e múltipla

Uma grade seleciona linhas de acordo com `selectionMode`. O grupo de opções acima da grade escreve o modo em Data, e a grade o lê. A lista abaixo da grade mostra o que a grade publica.

## Experimente

- Escolha **Múltipla** (o padrão). Clique em uma linha, depois Ctrl/Cmd+clique em outra para alternar, e Shift+clique para selecionar o intervalo desde a primeira.
  Ctrl/Cmd+A seleciona todas as linhas visíveis.
  cada linha visível.
- Leia **selectedPkeys**: as identidades das linhas selecionadas, na ordem da seleção.
  seleção. **selectedId** é a linha atual. **selected_description** lista as
  descrições distintas. **selectionLength** conta as linhas selecionadas.
- Escolha **Única**. Um clique seleciona uma linha e Cima/Baixo movem a linha atual.
  As linhas já selecionadas permanecem selecionadas até o próximo clique.
- Escolha **Nenhuma**. A seleção é limpa, cliques não selecionam nada e a lista fica vazia.
  fica vazia.
- Classifique um cabeçalho ou pesquise com um filtro que exclua uma linha selecionada: uma classificação mantém a seleção, enquanto uma linha que sai da vista deixa a seleção.
  deixa a seleção.

## Leia o código

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', rowHeaders=True,
    selectionMode='^.mode', selectedId='^.id', selectedPkeys='^.keys',
    selected_description='^.names', height='300px')
```

A identidade de uma linha é seu rótulo de nó (`r1`, `r2`, ...). Um caminho de publicação é escrito apenas quando a grade o declara: `selectedId`, `selectedPkeys` e a família `selected_<field>` são fornecidas aqui. `selectionLength` é sempre escrito, próximo aos outros caminhos da grade. Outros caminhos como `selectedIndex`, `selectedRowidx`,
`selectedNodes` e `selectedRowData` funcionam da mesma forma.

A grade declara `selectionMode` e `selected_<field>`, por isso `frameGrid` encaminha esses caminhos para a grade sem prefixo. Os caminhos são relativos ao container
`datapath`, então a página abaixo da grade os lê com `^.id`, `^.keys`, `^.names`
e `^.selectionLength`. A seleção nunca é contada como uma mudança de edição.
