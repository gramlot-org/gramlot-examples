# Territórios

Associe linhas a um pequeno mapa GeoJSON fictício e altere os valores exibidos.

## Experimente

Abra **Gráfico** na barra de ferramentas da grade. Abra **Configurações do gráfico** para escolher mecanismos, tipos e medidas compatíveis. Pesquise na grade enquanto o gráfico flutuante permanece aberto: o gráfico segue as linhas filtradas. Limpe a pesquisa para restaurá-las. Feche e reabra o gráfico: sua configuração é retida.

## Leia as declarações

- `datapath="report"` fornece a este quadro seu próprio escopo de estado. Sua configuração de gráfico é `report._chart`.
- `storepath=".rows"` lê as linhas nesse escopo. `rowMode="values"` diz que cada linha é um Bag de valores de campo.
- `searchOn=True` e `chart='map'` criam os controles de barra de ferramentas compartilhados. O exemplo não constrói um campo de pesquisa ou botão de gráfico.
- `chart_engine` e `chart_captionField` inicializam o mecanismo e a categoria. Edições subsequentes são mantidas em `._chart`, não em um objeto de aplicação separado.
- `frame.grid.struct()` e suas colunas descrevem como os mesmos dados aparecem na grade. Declarações numéricas `dtype` fornecem exibição em grade com tipo e pesquisa.
- O TYTX adjacente contém o pequeno conjunto de dados e a seleção de medida inicial. Nenhum banco de dados ou RPC personalizado é necessário.

## O que isto ensina

Este é um mapa fictício de três territórios. O texto JSON reside em Data; `dataFormula` o analisa na configuração do campo GeoJSON existente. Cada região de linha deve corresponder a uma `properties.name`. `chart_mapValueField` escolhe a medida. Experimente mapas 2D em ECharts ou Plotly; ECharts também oferece geográfico 3D. Nenhum serviço de limites ou download de rede é necessário.
