# Gráficos

> **O que você aprende** — Conecte um armazenamento de dados a grades e gráficos, altere a configuração através de bindings, compare engines e anime sinais e snapshots.

Um gráfico tem **duas entradas no armazenamento de dados**: as linhas a exibir e a configuração descrevendo como exibi-las. São ambas Bags. Alterar qualquer entrada atualiza o gráfico através dos bindings reativos do Gramlot: edite um valor, altere uma medida ou eixo, filtre a grade ou substitua linhas recebidas de um servidor. Ações do aplicativo não precisam chamar um método de redraw.

`frameGrid` usa `storepath` para as linhas e sua própria `datapath` para o estado da interface. `chart=True` adiciona o ícone de gráfico à sua barra de ferramentas existente. `chart="bar"` também escolhe o tipo inicial. `chart_*` fornece configuração inicial; a configuração ativa fica em `._chart` abaixo do caminho de dados do frame. A configuração existente é retida quando a janela é fechada e reabre. Cada frameGrid precisa de um caminho de dados distinto, mesmo quando vários frames compartilham o mesmo armazenamento de linhas.

`searchOn=True` adiciona pesquisa à mesma barra de ferramentas. O gráfico segue a visão filtrada dessa grade. A pesquisa não exclui linhas do Bag original. Abra o Inspector para comparar linhas, `._chart` e Source ao experimentar os exemplos.

## Escolha uma rota

- **Barras e tendências:** um armazenamento de dados atrás de uma grade e um gráfico, incluindo vendas na Austrália.
- **Tempo:** avance através de snapshots de vendas mensais preparados.

## Galeria de gráficos

Gráficos de pizza e rosca, pontos de dispersão, barras 3D e superfícies, mapas e os tipos de gráfico (medidores, funil, radar, coordenadas paralelas, mapa de calor, sankey, candlestick, boxplot, treemap e sunburst) estão na
[galeria de gráficos](/chart_gallery/). A galeria de gráficos faz ligações de volta para esta galeria.

## Engines

| Engine | Uso implementado no Gramlot | Experimente aqui |
| --- | --- | --- |
| ECharts | Gráficos 2D, visualizações Cartesianas 3D e geográficas; 3D carrega ECharts GL | Barras e tendências; ações, barras 3D e mapas na galeria de gráficos |
| Plotly | Gráficos 2D nativos, dispersão/linha/superfície 3D e mapas 2D | Comparações de engines; 3D numérico na galeria de gráficos |
| Vega | Gráficos de barras, linhas e pizza | Altere engine em um gráfico simples |
| uPlot | Linhas com um campo X numérico ou de data | Tendências com posições de amostra numérica |

Estas são capacidades de adaptador implementadas, não cada recurso oferecido pelas bibliotecas externas. Os mecanismos são carregados quando utilizados. As configurações compartilhadas mostram opções compatíveis; configuração externa não suportada é reportada em vez de ser silenciosamente convertida. 3D requer suporte WebGL do navegador.

## Leia o código

Python e JavaScript declaram a mesma interface. Linhas de amostra iniciais e configuração opcional estão no arquivo adjacente `_data.tytx` arquivo, portanto dados gerados não obscurecem a lição. Abra **Explicação** para a função de cada declaração. As medições são preparadas a montante: o renderizador não calcula totais de negócios ou agrupa registros para você. Todos estes exemplos funcionam sem um banco de dados.


## Continue com os relatórios ao vivo originais

A galeria de servidor configurada também expõe **Gráficos · Relatórios ao vivo**: Vendas australianas, instantâneos diários/mensais, drilldown de estado para bairro, o fluxo de seno contínuo e ambas as representações de linha Bag. Eles usam os provedores e exemplos originais; requisitos de banco de dados e geografia estão documentados naquela seção.
