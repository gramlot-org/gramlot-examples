# Duas grades, visualizações independentes

As grades exibem os **mesmos nós Bag** através de duas visualizações de coleção independentes. A primeira começa apenas com Furniture, ordenada por Category ascendente e Quantity descendente. A segunda começa com Quantity >= 2, ordenada por Quantity descendente e Unit price ascendente.

## Experimente

- Pesquise, ordene ou arraste linhas em uma grade. A outra mantém seu próprio filtro e ordem.
- Clique **Alternar quantidade da cadeira Linen**. Ambas as visualizações veem o mesmo registro atualizado:
  em zero ela permanece em Furniture e sai da visualização filtrada por quantidade. Alterne
  novamente para trazê-la de volta. Nenhum registro foi copiado ou excluído pela filtragem.
- Redimensione uma linha: sua altura também pertence a essa grade.
- Limpe uma pesquisa: apenas essa visualização revela todas as linhas, mantendo sua ordem atual.

## Ordem mista ascendente e descendente

1. Clique **Category**: ascendente, prioridade 1.
2. Shift-clique **Quantity**: ascendente, prioridade 2.
3. Shift-clique **Quantity** novamente: descendente, ainda prioridade 2.

O resultado é **Category ↑ 1, Quantity ↓ 2**. Um clique simples escolhe uma única coluna de ordenação; Shift-clique preserva as outras. Cada cabeçalho ativo mostra sua seta e número de prioridade. Enter/Space em um cabeçalho focado tem o mesmo comportamento, incluindo Shift. Arrastar uma linha muda apenas essa visualização para ordem manual.

## Leia o código

Ambas as declarações frameGrid usam `.rows`. Cada Source de grade possui um
`BagCollectionView`; o pai `BagCollectionStore` fornece os nós originais e suas notificações de alteração. Os índices de ordenação e filtros não são armazenados nos nós de negócios compartilhados. A estrutura da grade permanece Data comum.

`sortedBy` e `filter` são solicitações declarativas. O exemplo fornece valores iniciais diferentes; as ligações reativas podem emitir solicitações posteriores alterando esses valores. Os critérios interativos atuais pertencem à visualização e não são reescritos nesses parâmetros. A análise de filtro numérico/data herda a localidade do navegador.

As células permanecem somente leitura. O botão usa um método Logic normal para alterar o Bag compartilhado. Reload restaura as linhas de exemplo e as duas visualizações iniciais; não há salvamento de banco de dados ou filtragem remota neste exemplo.
