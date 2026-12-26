<a id="ge-db-grid-05"></a>
# Teste de seleção · JSONL / HTTP

JSONL é o caminho completo de seleção selecionado para esta lição e a fatura flutuante da Grade. Os iteradores TYTX preservam Datas e Decimais enquanto o navegador constrói um Bag isolado. Apenas um recibo de conclusão válido publica a nova seleção. Solicitações canceladas, falhadas ou substituídas preservam o último Bag bem-sucedido.

Escolha até 100.000 linhas de fatura. A consulta mede a execução e a busca completa; a codificação do servidor mede a codificação de linha TYTX/JSON. A recepção do corpo sobrepõe decodificação e inserção do cliente e não é tempo de rede isolado. Ready termina antes da publicação e renderização de Data. A pesquisa permanece local e exclui debounce e paint.

As antigas lições de resposta JSON HTTP e WebSocket completo estão desativadas. Sua comparação de 100.000 linhas permanece como evidência histórica em GC-375. cachedFetch permanece uma página Asqueel separada com pesquisa/classificação do servidor e uma pequena janela do navegador. Esta rota JSONL está disponível no Kajenn Base local e nos hosts de visualização de lançamento.
