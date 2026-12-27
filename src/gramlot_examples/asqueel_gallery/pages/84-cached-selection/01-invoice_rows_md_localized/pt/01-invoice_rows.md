<a id="ge-db-grid-cached-01"></a>
# Apenas Asqueel · linhas de fatura em cache

A grade lê linhas de fatura unidas a clientes, faturas e produtos da cópia local da Base XL. Escolha até 500.000 linhas; o fixture contém 410.429.

Até o limite mostrado na grade, a seleção carrega completamente. Acima dele, Asqueel materializa um snapshot numerado em seu esquema de cache. O navegador normalmente retém apenas 200 linhas. Rolar solicita outra janela; as respostas substituem o pequeno Bag. Cabeçalhos e números de linha descrevem o total do servidor.

Clique em um cabeçalho de coluna para classificar; clique novamente para invertê-lo. Shift+clique em outro cabeçalho adiciona um critério. Setas e números mostram direção e prioridade. A busca requer que todas as palavras ocorram nas colunas de texto; é executada no servidor e é diferente do searchOn digitado numérico/data. Ambas redefinem a rolagem para o início.

Os tempos mostram contagem, materialização, primeira janela pronta, leitura da janela do servidor, pronto para rolagem, busca no servidor, pronto para busca e classificação do servidor. Cliente pronto exclui pintura; o total de busca inclui o debounce de 200 ms. A latência da primeira janela não é o tempo completo de transferência da seleção. A lição JSONL permanece disponível para seleções residentes completas.

O cache é por página e limpo ao fechar; Recarregar reconstrói o snapshot. Uma saída abrupta do servidor requer limpeza explícita do cache. As alturas de linhas não carregadas são estimadas. Este experimento desativa redimensionamento/reordenação manual de linhas e não possui edições.

## Explore a mesma seleção por grupo

Escolha 1.000 linhas e abra **Visualização agrupada** à esquerda. Selecione um estado para ver suas linhas de fatura. Feche o painel para limpar o filtro de branch. Escolha **Plano**, arraste um cabeçalho de data da Grid primária para a Grid agrupada e escolha ano e mês. Arraste um valor numérico e escolha **Soma**.
Mova o mês antes do estado, mude para **Hierárquico** e expanda um mês. Use o menu de configurações da Grid agrupada para salvar o plano neste navegador. Seleções pequenas abaixo do limite de cache mostram apenas um resumo.
