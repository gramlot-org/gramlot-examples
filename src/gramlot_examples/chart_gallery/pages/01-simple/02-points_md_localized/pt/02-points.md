# Dispersar pontos

Comparar observações numéricas sem agrupamento ou ajuste de modelo.

## Experimente

Abra **Gráfico** na barra de ferramentas da grade. Abra **Configurações do gráfico** para escolher engines, tipos e medidas compatíveis. Pesquise na grade enquanto o gráfico flutuante permanece aberto: o gráfico segue as linhas filtradas. Limpe a pesquisa para restaurá-las. Feche e reabra o gráfico: sua configuração é retida.

## Leia as declarações

- `datapath="report"` dá a este frame seu próprio escopo de estado. Sua configuração de gráfico é `report._chart`.
- `storepath=".rows"` lê as linhas nesse escopo. `rowMode="values"` diz que cada linha é um Bag de valores de campo.
- `searchOn=True` e `chart='scatter'` criam os controles da barra de ferramentas compartilhada. O exemplo não constrói um campo de pesquisa ou botão de gráfico.
- `chart_engine` e `chart_captionField` inicializam o engine e a categoria. Edições subsequentes são mantidas em `._chart`, não em um objeto de aplicação separado.
- `frame.grid.struct()` e suas colunas descrevem como os mesmos dados aparecem na grade. Declarações numéricas `dtype` fornecem exibição de grade e pesquisa tipificadas.
- O TYTX adjacente contém o pequeno conjunto de dados e seleção de medida inicial. Nenhum banco de dados ou RPC personalizado é necessário.

## O que isto ensina

Cada linha é um par observado. X é numérico; a medida selecionada é Y. Os pontos mostram associação, não um modelo ajustado ou uma relação causal inferida.
