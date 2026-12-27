# Ferramentas de linha · adicionar, duplicar e excluir

Mais três comutadores de `frameGrid` alterar as linhas do Bag de armazenamento:
`addrow`, `duprow` e `delrow`. Eles precisam de uma coluna editável e `duprow` e
`delrow` também precisam de um modo de seleção. `gridsemaphore` mostra o status de edição.

## Experimente

- Selecionar **Adicionar linha**. Uma linha aparece no final com a descrição `New item` e
  quantidade 1, os valores de `addrow_defaults`. Clique duas vezes em uma célula para editá-la.
- Selecione duas linhas (Ctrl/Cmd+clique) e escolha **Duplicar**. Cada linha selecionada é
  copiada para uma nova linha com uma nova identidade.
- Selecione uma linha e escolha **Excluir**. As linhas selecionadas são removidas.
- Observe os contadores **Erros** e **Alterações** no final da barra de ferramentas. Adicionar,
  duplicar ou excluir uma linha incrementa **Alterações**; um valor inválido em um
  cell incrementa **Erros**.

## Leia o código

```python
frame = main_content.frameGrid(
    datapath='sample', storepath='.rows', rowMode='attributes',
    selectionMode='multi', addrow=True,
    addrow_defaults={'description': 'New item', 'quantity': 1},
    duprow=True, delrow=True, gridsemaphore=True, height='340px')
```

Cada ferramenta é um comando da barra de ferramentas deste `grid` espaço de nomes: `grid:addrow`,
`grid:duprow` e `grid:delrow`. Eles alteram o Bag de linha, então fórmulas, totais e a sessão de edição veem as novas linhas como qualquer outra alteração.

`gridsemaphore=True` adiciona um `editingStatus` à barra de ferramentas. O frame se torna o formulário cuja sessão a grade usa, portanto o frame precisa de seu próprio `datapath`; aqui é
`sample`. Sem uma coluna editável ou sem um modo de seleção para `duprow` e
`delrow`, a grade relata um erro quando se configura. Recarregar o exemplo restaura os dados de exemplo: nada é salvo em um banco de dados.
