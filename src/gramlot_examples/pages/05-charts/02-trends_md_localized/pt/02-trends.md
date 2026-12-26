# Linhas e áreas

Comparar amostras numéricas fornecidas como linhas ou áreas; tente uPlot para linhas.

## Teste

Abra **Gráfico** na barra de ferramentas de grade. Abra **Configurações de gráfico** para escolher mecanismos, tipos e medidas compatíveis. Pesquise na grade enquanto o gráfico flutuante permanece aberto: o gráfico segue as linhas filtradas. Limpe a pesquisa para restaurá-las. Feche e reabra o gráfico: sua configuração é retida.

## Leia as declarações

- `datapath="report"` fornece a este quadro seu próprio escopo de estado. Sua configuração de gráfico é `report._chart`.
- `storepath=".rows"` lê as linhas naquele escopo. `rowMode="values"` diz que cada linha é uma Bag de valores de campo.
- `searchOn=True` e `chart='line'` criam os controles de barra de ferramentas compartilhados. O exemplo não constrói um campo de pesquisa ou botão de gráfico.
- `chart_engine` e `chart_captionField` inicializam o mecanismo e a categoria. Edições subsequentes são mantidas em `._chart`, não em um objeto de aplicação separado.
- `frame.grid.struct()` e suas colunas descrevem como os mesmos dados aparecem na grade. Declarações numéricas `dtype` fornecem exibição de grade digitada e pesquisa.
- O TYTX adjacente contém o pequeno conjunto de dados e a seleção de medida inicial. Nenhum banco de dados ou RPC personalizado é necessário.

## O que isto ensina

Use posições de amostra numérica no X. Compare linhas e áreas no ECharts ou Plotly; uPlot aceita apenas linhas. Uma linha conecta amostras fornecidas: o gráfico não inventa medições ausentes.
