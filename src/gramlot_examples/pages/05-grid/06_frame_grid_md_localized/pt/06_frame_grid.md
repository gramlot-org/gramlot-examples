# FrameGrid

O frame une uma grade somente leitura a barras de comando ordinárias. Altere o tema, as cores ou o modo claro/escuro em **Configurações da galeria**: a página segue a galeria sem seu próprio seletor de tema.

## Experimente

- Clique em um cabeçalho de coluna para classificar; Shift+clique adiciona critérios com prioridades visíveis.
- Arraste uma linha para definir a ordem manual. Isso altera os índices desta visualização e limpa a classificação,
  enquanto a ordem do nó Bag físico permanece inalterada.

- Percorra horizontalmente Detalhes do pedido, Entrega e Alternativas. Ver também
  a barra de rolagem pertence às linhas, abaixo dos cabeçalhos.
- Use **Atualizar primeiro preço**: o comando atinge a grade central e atualiza
  sua primeira linha no Data Bag. **Remover última linha** também atualiza a contagem.
- Estreite a visualização. A barra de ferramentas compartilhada move seu grupo de ações para estouro.
- Arraste um cabeçalho de coluna para movê-lo. Ele mantém seu grupo original: a banda colorida
  se divide em execuções contíguas e se une novamente quando suas colunas se tornam adjacentes.
- Arraste a borda direita de um cabeçalho para redimensionar; Escape cancela a visualização. Teclas de seta em
  a alça de redimensionamento ajusta a largura; Alt+Seta no cabeçalho move a coluna.
- As notas usam a `white_space='pre-wrap'` propriedade. Grupo `background` e
  `color` usam variáveis de paleta, para que as bandas sigam o tema da galeria.
- Arraste a borda inferior de um número de linha para ajustar a altura dessa linha individual.
  Duplo clique ou Home restaura a altura automática; Seta para cima/baixo ajusta e
  Escape cancela um arrasto ativo. Outras linhas e grades mantêm suas próprias alturas.
- Abra o Código para comparar o `main`breve, a estrutura da coluna e as barras.

## Leia o código

`frameGrid(...)` retorna um frame ordinário. `frame.grid.struct()` declara as colunas; `frame.top` e `frame.bottom` contêm `menu(presentation='bar')`. Grupos, espaçadores e roteamento de comando são os mesmos mecanismos das outras lições de barra de ferramentas.

### Onde cada palavra-chave vai

`frameGrid` recebe as palavras-chave de dois elementos e as roteia por lista:

- Uma palavra-chave sem prefixo que a grade declara como parâmetro vai para a grade:
  `storepath`, `rowMode`, `rowHeaders`, `rowResize` e `selfDragRows` aqui.
- Cada outra palavra-chave vai para o frame: `datapath`, `height`, `id`, `border` e
  os outros atributos de estilo.
- `grid_<name>` força qualquer atributo para a grade e `frame_<name>` para o frame;
  o prefixo é removido. Esta página usa `grid_id` para a id da grade e
  `grid_selfsubscribe_updateFirst` para inscrever a grade nos dois comandos;
  `frame_overflow` define o estouro do frame.
- Dar o mesmo nome duas vezes, por exemplo `rowHeaders` e `grid_rowHeaders`, é um
  erro.

A lista segue os parâmetros declarados da grade, portanto um novo parâmetro de grade é roteado sem alterar `frameGrid`. A mesma chamada define a grade, o quadro e os comandos sem um `frame.grid.set_attr(...)`.

O adjacente `_data.tytx` contém doze pedidos de amostra como atributos de linha.
`rowMode='attributes'` torna isso explícito. Os valores são campos de amostra; `rowHeaders=True` gera os números de linha com o estilo de cabeçalho compartilhado e os mantém em sequência após remoção. O pequeno manipulador de atualização recalcula seus valores de amostra manualmente; a lição de fórmulas mostra como uma coluna os calcula.

A estrutura é Data comum: `view_0.rows_0` contém os nós de célula ordenados e
`info.columnsets` contém definições de grupo. Cada célula retém sua `columnset`
referência; redimensionar escreve sua `width`. A declaração Python aninhada é consumida pelo setter de dados nesta representação herdada. Não há array de ordem separado, e as alterações são visíveis no Inspector da galeria.

`rowResize=True` permite esses gestos. As alturas manuais pertencem a esta instância de grade e são redefinidas quando o exemplo é recarregado; os dados compartilhados não são alterados.

Os valores das linhas não são diretamente editáveis. Seleção, fórmulas e totais têm suas prórias lições; colunas congeladas e um configurador não fazem parte deste exemplo. Recarregar o exemplo restaura sua Data de amostra; os botões não salvam em um banco de dados.


## Pesquisar a coleção

`frameGrid(searchOn=True, ...)` adiciona o controle de pesquisa compartilhado na barra superior. Escolha **Todas as colunas** ou uma coluna de seu menu. As pesquisas de texto são expressões regulares insensíveis a maiúsculas: tente `lamp|desk` em Produto. Para Qtd ou Preço unitário use uma comparação: `> 2`, `<= 100`, `= 4`, `! 0` (também `# 0` e `!= 0`). A pontuação numérica segue a localidade do navegador. Uma expressão incompleta exibe um erro e mantém o último resultado aceito.

A visualização de coleção de cada grade possui seu próprio filtro e ordenação. A classificação ainda se aplica à coleção completa; limpar a pesquisa restaura todas as linhas em sua ordem lógica atual. Arrastar linha retém linhas ocultas e limpa os critérios de classificação, como faz sem um filtro. Alterar um valor correspondente em Data pode adicionar ou remover essa linha do resultado visível. A filtragem não exclui ou copia registros ou escreve metadados de ordenação no Bag comercial.

Para um menu restrito use `searchOn='Product:product,Quantity:quantity'`; o `searchOn='*LRN'` seleciona colunas numéricas. As colunas de data usem comparações como `>= 28/10/2026` em uma localidade italiana. Um campo de pesquisa completo pode ser limpo com seu botão de limpeza ou Escape.
