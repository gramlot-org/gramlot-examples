# Grade

Um pedido tem uma linha por item. Uma grade pode mostrar o produto, quantidade e preço unitário em colunas separadas. No Gramlot, as linhas vivem em um Data Bag. As colunas descrevem quais campos mostrar e como exibi-los.

## Escolhendo uma grade

Use **grid** quando uma tabela se encaixa em um layout que você já possui. Use **frameGrid** quando as pessoas precisam trabalhar com as linhas. Ele coloca a mesma grade em um quadro onde você pode adicionar um campo de pesquisa, comandos de linha ou um botão de exportação.

## Um conjunto de linhas, duas visualizações

Em **Duas grades, visualizações independentes**, uma grade mostra móveis e a outra mostra itens com pelo menos duas unidades. Altere a quantidade da cadeira de linho para zero. A cadeira permanece na grade de móveis e desaparece da grade filtrada por quantidade. Ambas leem o mesmo registro. Cada grade decide quais linhas mostrar e em que ordem.
