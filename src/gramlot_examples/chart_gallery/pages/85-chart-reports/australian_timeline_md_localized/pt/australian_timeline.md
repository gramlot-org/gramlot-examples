# Vendas ao longo do tempo

> **O que você aprende** — Reproduza dados de vendas diários ou mensais preparados pelo servidor.

Escolha dados diários ou mensais para executar a agregação do banco de dados original. As linhas retornadas incluem período, território, receita, contagem de faturas, unidades e clientes. Use os controles temporais nas configurações do gráfico para reproduzir os snapshots preparados.

Receita e contagens podem usar eixos separados. As contagens de clientes são distintas em cada período e território e não devem ser adicionadas em períodos. `load_sales` delega ao provedor existente; o gráfico não calcula esses totais. Alterar o grão preparado atualiza o passo de tempo do gráfico.
