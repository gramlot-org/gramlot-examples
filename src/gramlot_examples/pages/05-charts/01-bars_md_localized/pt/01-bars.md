# Barras e dados em tempo real

Altere a receita do Norte, abra Chart e observe os mesmos dados na grade e no gráfico.

## Experimente

Abra **Chart** na barra de ferramentas da grade. Abra **Configurações do gráfico** para escolher engines, tipos e medidas compatíveis. Pesquise na grade enquanto o gráfico flutuante fica aberto: o gráfico segue as linhas filtradas. Limpe a pesquisa para restaurá-las. Feche e reabra o gráfico: sua configuração é retida.

## Leia as declarações

- `datapath="report"` fornece a este frame seu próprio escopo de estado. Sua configuração de gráfico é `report._chart`.
- `storepath=".rows"` lê as linhas nesse escopo. `rowMode="values"` diz que cada linha é um Bag de valores de campo.
- `searchOn=True` e `chart='bar'` criam os controles da barra de ferramentas compartilhada. O exemplo não constrói um campo de pesquisa ou botão de gráfico.
- `chart_engine` e `chart_captionField` inicializam o engine e a categoria. Edições subsequentes são mantidas em `._chart`, não em um objeto de aplicação separado.
- `frame.grid.struct()` e suas colunas descrevem como os mesmos dados aparecem na grade. Declarações `dtype` numéricas fornecem exibição em grade com tipo e pesquisa.
- O TYTX adjacente contém o pequeno conjunto de dados e a seleção de medida inicial. Nenhum banco de dados ou RPC personalizado é necessário.

## Observe a reatividade

Altere **a receita do Norte** antes ou depois de abrir Chart. A entrada escreve diretamente em `report.rows.north.revenue`; o gráfico é atualizado sem uma chamada de redesenho. Use Inspector para alterar o mesmo valor de Data ou `report._chart.chartType`: ambos os caminhos usam as mesmas assinaturas.

## O que isso ensina

Barras comparam valores de categoria preparados. Altere as medidas selecionadas ou escolha barras horizontais/empilhadas nas configurações compartilhadas. Vega suporta barras básicas; opções não suportadas não são propostas.
