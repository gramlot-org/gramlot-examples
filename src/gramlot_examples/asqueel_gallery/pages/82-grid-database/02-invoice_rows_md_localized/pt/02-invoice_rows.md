<a id="ge-db-grid-03"></a>
# Grade em uma consulta de banco de dados

> **O que você aprende** — Coloque o resultado de uma consulta do servidor em Data e exiba-o em uma grade: `dataRpc` → `.selection` → grade vinculada a `.selection.rows`.

A página lê `invc.invoice_row` da cópia somente leitura de `test_invoice_pg_xl`
(60.179 faturas, 410.429 linhas de fatura) por meio do modelo Asqueel existente.

## Três etapas

1. **`dataRpc`** chama o endpoint `load_rows` quando a página inicia, quando
   **Máximo de linhas** muda (`limit="^.limit"`) e quando **Recarregar** é acionado `.reload`.
   O endpoint executa uma consulta e retorna uma Bag: `rows`, `count` e `requested`.
2. **`.selection`** recebe essa Bag (`result_path=".selection"`). A barra de status
   vincula a `.selection.requested` e `.selection.count`.
3. **A grade** é um `frameGrid` com `storepath=".selection.rows"`. Cada registro é
   uma linha cujos campos são atributos de nó (`rowMode="attributes"`).

As colunas vêm das relações da linha de fatura: nome e estado do cliente seguem
`@invoice_id.@customer_id`, número e data da fatura seguem `@invoice_id`, código do produto e descrição seguem `@product_id`. Quantidade, preço unitário e total são os valores da linha de fatura armazenados.

## Dados residentes

Todas as linhas retornadas permanecem no navegador. A rolagem renderiza apenas a fatia visível; pesquisa e classificação de várias colunas funcionam em cada linha carregada sem uma nova consulta. Escolha de 100 a 100.000 linhas (padrão 1.000) para ver como o tamanho da seleção muda ao carregar e pesquisar. Um recarregamento com falha relata o erro e mantém a última seleção.

## Leia o código

Em **Código**, escolha um idioma e siga as mesmas três partes. A grade vincula aos registros, sua barra de ferramentas inferior mostra a contagem carregada e o endpoint lê o número solicitado de registros. A consulta segue as relações de cliente e produto no servidor. Classificação e pesquisa operam nos registros já carregados.
