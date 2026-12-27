# Ligação de Bag bidirecional

Dois nós dataBinder mapeiam server.order para view.order e view.mirror. A inicialização de snapshot precede as mudanças ativas.

1. Altere a primeira quantidade para 5 e deixe o campo: a segunda fica 5 e o total fica 62,50.
2. Altere a segunda quantidade para 3: a primeira segue e o total do servidor fica 37,50.
3. Digite -1: o controlador escreve um status de erro, preservando o total válido anterior.
4. Digite 4 para recuperar.

O PageStore separado constrói sua receita em main. Seu dataController reage a order.quantity e escreve o total e o status. Nenhum dataSetter, cálculo do cliente ou RPC é necessário. O ligador originário é excluído do echo de mudança; o outro ligador o recebe.
