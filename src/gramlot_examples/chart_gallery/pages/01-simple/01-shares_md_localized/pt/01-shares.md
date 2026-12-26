# Gráfico de pizza e rosquinha

Mostrar quatro totais regionais preparados como partes de um todo.

## Experimentar

Abra **Gráfico** na barra de ferramentas da grade. Abra **Configurações do gráfico** para escolher engines, tipos e medidas compatíveis. Pesquise na grade enquanto o gráfico flutuante permanece aberto: o gráfico segue as linhas filtradas. Limpe a pesquisa para restaurá-las. Feche e reabra o gráfico: sua configuração é retida.

## Leia as declarações

- `datapath="report"` dá a este quadro seu próprio escopo de estado. Sua configuração de gráfico é `report._chart`.
- `storepath=".rows"` lê as linhas nesse escopo. `rowMode="values"` diz que cada linha é um Bag de valores de campo.
- `searchOn=True` e `chart='pie'` criam os controles da barra de ferramentas compartilhada. O exemplo não constrói um campo de pesquisa ou botão de gráfico.
- `chart_engine` e `chart_captionField` inicializam o engine e a categoria. Edições subsequentes são mantidas em `._chart`, não em um objeto de aplicação separado.
- `frame.grid.struct()` e suas colunas descrevem como os mesmos dados aparecem na grade. Declarações numéricas `dtype` fornecem tipagem de grade e pesquisa.
- O TYTX adjacente contém o pequeno conjunto de dados e a seleção de medida inicial. Nenhum banco de dados ou RPC personalizado é necessário.

## O que isso ensina

Cada linha é uma parte preparada de um total. Compare Gráfico de pizza e Rosquinha usando ECharts ou Plotly; Vega oferece Gráfico de pizza. A filtragem altera quais partes são exibidas, não as linhas originais.
