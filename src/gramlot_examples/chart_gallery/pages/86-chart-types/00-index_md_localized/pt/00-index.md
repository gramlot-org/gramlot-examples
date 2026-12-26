# Gráficos · Tipos de valor e gráfico

> **O que você aprende** — Exiba um valor ou uma forma de dados diferente de linhas com um elemento de gráfico que possui seus próprios parâmetros.

## Comece aqui

- **Medidores:** um valor em um mostrador de agulha, um anel de progresso ou um arco de semicírculo. Altere o valor, o intervalo, os limites, a máscara e a apresentação e observe os mesmos Dados acionarem cada medidor.
- **Funil:** estágios de pipeline em uma medida, na ordem das linhas.
- **Radar:** um polígono por linha, um eixo por medida.
- **Coordenadas paralelas:** uma polilinha por linha, um eixo vertical por medida.
- **Mapa de calor:** duas categorias e uma medida como cor da célula.
- **Sankey:** links de uma coluna de origem para uma coluna de destino, com detecção de ciclo.
- **Vela:** uma vela por linha a partir de abertura, máxima, mínima e fechamento.
- **Gráfico de caixa:** uma caixa por linha a partir de mín, q1, mediana, q3 e máx.
- **Treemap:** um Bag aninhado de departamento, equipe e item de custo como retângulos aninhados, com drill-down.
- **Sunburst:** o mesmo Bag aninhado como anéis concêntricos.
- **Quando um gráfico não pode ser desenhado:** remova uma coluna que um gráfico precisa e leia o aviso que a substitui, com Mais informações.

As nove páginas de gráfico usam um elemento por tipo de gráfico, como `chartFunnel` ou `chartCandlestick` (mecanismo ECharts). Cada elemento é `chartView` com um `chartType`; seus atributos são as colunas que o tipo lê e uma ausente é rejeitada pelo Builder. Cada página coloca uma grade editável ao lado do gráfico no mesmo Bag de Dados, portanto editar uma célula atualiza o gráfico. Treemap e sunburst leem um Bag aninhado com `rowMode='attributes'`.

## Como o medidor difere dos elementos de gráfico

Os elementos de gráfico, `chartView` e `chartPane` desenham as linhas de um armazenamento. O medidor desenha os Dados para os quais apontam: o valor do nó é o valor, escrito como um ponteiro de Dados como `^.cpu.load` ou `^.cpu.load?percent`. Ele não escreve nada de volta.

Esta família é experimental. Tudo aqui está na `charts` coleção do núcleo, que o servidor fornece a cada página.
