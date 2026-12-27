# Procurar faturas de clientes

A árvore lista até 25 clientes com faturas, classificados por nome. Cada cliente aparece uma vez, mesmo que tenha várias faturas. Abra um cliente e depois uma de suas faturas. Expanda uma linha para ver seu produto. Compare duas faturas para ver quais linhas pertencem a cada uma. A árvore lê registros do PostgreSQL conforme você abre seus ramos.

Abrir **Código → Lógica** para seguir dois tipos de relacionamento. Um cliente pode ter muitas faturas e uma fatura pode ter muitas linhas. Para ambos, `relManyResolver` usa o ID pai. Uma linha se refere a um produto. Aqui `relOneResolver` lê `product_id` quando você abre a linha. Por exemplo, “Linha 2 · Quantidade 79“ significa 79 unidades do produto mostrado abaixo.

Esta árvore somente leitura exibe uma relação por linha. O servidor verifica o caminho completo antes de retornar um produto. Os produtos são folhas.
