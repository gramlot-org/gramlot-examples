# Gráficos · Relatórios ao vivo

> **O que você aprende** — Use os relatórios do servidor existentes com o configurador de gráfico compartilhado. Tanto a configuração quanto as linhas exibidas residem em Data: as alterações chegam aos gráficos através de bindings ordinários.

## Comece aqui

- **Vendas australianas:** totais do banco de dados anual, uma grade e dois gráficos observando sua visualização filtrada. Compare receita, clientes distintos, receita por cliente e mudança anual.
- **Vendas ao longo do tempo:** instantâneos diários ou mensais preparados pelo servidor com eixos de reprodução estáveis. A navegação temporal seleciona instantâneos; ela não agrega registros comerciais no renderizador.
- **Estados e subúrbios:** clique em um estado, inspecione os limites de subúrbios ABS e retorne à Austrália. Ano, medida e pesquisa de grade permanecem selecionados.
- **Linhas de atributo / Linhas de valor:** o mesmo contrato de relatório com ambas as representações de linha Bag, incluindo resultados vazios e solicitações falhadas.

## Mecanismos e reatividade

ECharts fornece visualizações 2D, 3D e geográficas; Plotly fornece visualizações 2D, 3D numérica e geográfica; Vega suporta barras, linhas e tortas implementadas; uPlot manipula sinais de linha numérica/temporal. Os mecanismos carregam quando usados. O configurador oferece combinações suportadas. 3D requer WebGL.

Um gráfico lê as linhas Bag e sua configuração Bag. Alterar qualquer uma delas atualiza a visualização. Filtrar a grade muda a visualização compartilhada sem deletar as linhas de origem. Gráficos independentes mantêm configuração independente sobre esse mesmo armazenamento.

## Pré-requisitos do servidor

As páginas de vendas usam o provedor PostgreSQL/Asqueel somente leitura existente, geometria de estado australiano e arquivos de localidade ABS SAL 2021. Estes são os relatórios de banco de dados originais, não acessórios de substituição. Os dois acessórios de linha explicitamente nomeados são exemplos de qualificação determinísticos. Nenhum aplicativo de fatura está incluído.

O comum **Gráficos** seção apresenta os componentes com lições menores. Estes relatórios ao vivo estendem essa seção com os casos originais de ponta a ponta. Desconecte Exemplo, Explicação e Código para inspecioná-los lado a lado.
