# Barras 3D

Compare receita por região e trimestre usando duas dimensões categóricas.

## Experimente

Abra **Gráfico** na barra de ferramentas da grade. Abra **Configurações do gráfico** para escolher mecanismos, tipos e medidas compatíveis. Pesquise na grade enquanto o gráfico flutuante permanece aberto: o gráfico segue as linhas filtradas. Limpe a pesquisa para restaurá-las. Feche e reabra o gráfico: sua configuração é retida.

## Leia as declarações

- `datapath="report"` fornece a este frame seu próprio escopo de estado. Sua configuração de gráfico é `report._chart`.
- `storepath=".rows"` lê as linhas nesse escopo. `rowMode="values"` diz que cada linha é um Bag de valores de campo.
- `searchOn=True` e `chart='bar3D'` criam os controles da barra de ferramentas compartilhada. O exemplo não constrói um campo de pesquisa ou botão de gráfico.
- `chart_engine` e `chart_captionField` inicializam o mecanismo e a categoria. As edições subsequentes são mantidas em `._chart`, não um objeto de aplicação separado.
- `frame.grid.struct()` e suas colunas descrevem como os mesmos dados aparecem na grade. Declarações `dtype` numéricas fornecem exibição e pesquisa de grade digitadas.
- O TYTX adjacente contém o pequeno conjunto de dados e a seleção de medida inicial. Nenhum banco de dados ou RPC personalizado é necessário.

## O que isto ensina

Região e Trimestre são duas dimensões categóricas; Receita é a altura. `chart_secondCaptionField` fornece a segunda dimensão. Este tipo é implementado com ECharts GL; barras de malha personalizada do Plotly estão fora do escopo suportado.
