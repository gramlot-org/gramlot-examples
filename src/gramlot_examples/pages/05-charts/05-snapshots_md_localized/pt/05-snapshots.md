# Gráficos e tempo

`chartPane` constrói o gráfico compartilhado e suas configurações. `storepath` identifica as linhas originais da Bag; `configpath` identifica sua Bag de configuração. Ambas vivem em Data. O TYTX adjacente fornece vendas mensais preparadas e a configuração inicial, portanto a página contém apenas a declaração do componente. Nenhum banco de dados é necessário.

Abrir **Configurações do gráfico** para alterar o mecanismo, tipo de gráfico, categoria, medidas selecionadas, cores e eixos. Apenas tipos implementados por esse mecanismo são oferecidos. Mecanismos externos carregam quando selecionados. Configuração e linhas não são copiadas para uma implementação de gráfico de propriedade de aplicativo.

A categoria inicial é Região e a medida é Receita. Em Animação Temporal, escolha Mês e use Reproduzir, Pausar, Anterior, Próximo ou o controle deslizante. As linhas já estão preparadas por mês: o gráfico não calcula agregados de negócios. Os eixos mantêm intervalos estáveis durante a reprodução. Desativado mostra a seleção completa.

Compare ECharts, Plotly e Vega. Para uPlot escolha Lines e Rank como categoria: uPlot requer um eixo X numérico. Uma configuração não suportada permanece visível com um erro explicativo; não é convertida silenciosamente.

O gráfico retém sua configuração quando a Bag Data muda. Este exemplo ensina configuração de gráfico e reprodução temporal; preparação de dados geográficos e consultas de banco de dados pertencem aos seus exemplos de host separados.
