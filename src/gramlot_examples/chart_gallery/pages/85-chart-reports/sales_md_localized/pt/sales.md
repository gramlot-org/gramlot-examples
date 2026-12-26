# Vendas australianas

> **O que você aprende** — Compare vendas anuais ao vivo em uma grade, mapa e gráfico de barras.

O host fornece `SalesCharts` e geometria do estado australiano. `load_report` delega para esse provedor existente; sua consulta anual calcula totais e comparações no servidor. Pesquise a grade para filtrar ambos os gráficos. Selecione um ano e depois recarregue. Um ano vazio mantém a configuração intacta; uma comparação com falha preserva o último relatório bem-sucedido. O período carregado pertence aos dados retornados, não apenas ao seletor.

`ChartReportPage` é compartilhado por esta página e pelos dois exemplos de representação de linha. Sua implementação está em `gramlot_examples/base/chart_report.py`; essa reutilização é intencional.
