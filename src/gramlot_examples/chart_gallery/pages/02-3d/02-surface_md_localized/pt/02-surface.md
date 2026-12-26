# Pontos e superfícies

Compare uma malha numérica como uma superfície, pontos 3D ou linhas 3D.

## Experimente

Abrir **Gráfico** na barra de ferramentas da grade. Abrir **Configurações do gráfico** para escolher engines, tipos e medidas compatíveis. Pesquise na grade enquanto o gráfico flutuante permanece aberto: o gráfico acompanha as linhas filtradas. Limpe a pesquisa para restaurá-las. Feche e reabra o gráfico: sua configuração é retida.

## Leia as declarações

- `datapath="report"` fornece a este frame seu próprio escopo de estado. Sua configuração de gráfico é `report._chart`.
- `storepath=".rows"` lê as linhas nesse escopo. `rowMode="values"` diz que cada linha é um Bag de valores de campo.
- `searchOn=True` e `chart='surface'` criam os controles da barra de ferramentas compartilhada. O exemplo não constrói um campo de pesquisa ou botão de gráfico.
- `chart_engine` e `chart_captionField` inicializam o engine e a categoria. Edições posteriores são mantidas em `._chart`, não em um objeto de aplicativo separado.
- `frame.grid.struct()` e suas colunas descrevem como os mesmos dados aparecem na grade. Declarações `dtype` numéricas fornecem exibição e pesquisa de grade digitadas.
- O TYTX adjacente contém o pequeno conjunto de dados e a seleção de medida inicial. Nenhum banco de dados ou RPC personalizado é necessário.

## O que isto ensina

X e Y são coordenadas numéricas em uma malha pequena completa; Height é o valor Z fornecido. Compare Surface, Scatter 3D e Line 3D com Plotly ou ECharts. Surface mostra as amostras fornecidas, não uma agregação comercial.
