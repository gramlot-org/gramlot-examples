# Bandeja de galeria

Comece com um espaço de trabalho vazio. A barra de ferramentas lê o catálogo da galeria; selecione um exemplo e pressione **Adicionar** para abri-lo em um cartão em **zoom de 65%**. Adicione o mesmo exemplo duas vezes para comparar cópias independentes.

## Experimente

1. Adicione um exemplo de campo de texto e um exemplo de controle deslizante. Nada é carregado antes de você pressionar Adicionar.
2. Edite um campo. Arraste o cartão pelo seu título, redimensione pela alça no canto inferior direito e retorne ao campo: seu valor é retido.
3. Use o controle de zoom do cartão para ampliá-lo. O iframe é redimensionado com o cartão; a rolagem ordinária da página permanece disponível quando seu conteúdo precisa de mais espaço.
4. Adicione mais exemplos. Os cartões começam em duas colunas e o espaço de trabalho cresce verticalmente. Role o espaço de trabalho para alcançar linhas posteriores.
5. Altere a camada de um cartão para sobrepor outro. Na mesma camada, os cartões param no contato. Cada cartão usa os controles padrão de seleção, rotação e redimensionamento da bandeja.

A bandeja e o carrossel são excluídos do seletor para evitar embutir recursivamente o próprio seletor. A lista inclui as lições de galeria comuns, não ferramentas específicas do host ou plug-ins nativos móveis.

## Três pequenas responsabilidades

`main` compõe um `framePane`: uma barra de ferramentas de menu comum acima de um `trayPane`. `example_picker` constrói escolhas agrupadas do catálogo compartilhado, sem duplicar sua lista.

O companheiro `_data.tytx` inicializa um Bag de layout vazio e uma contagem de cartão zero. Nenhuma lição é carregada inicialmente.

O JavaScript compartilhado `addExample` o controlador escreve uma linha de geometria em `galleryTray.layout`,“keyed pelo `node_label`. `scale=0.65` do novo cartão. É armazenado junto com posição, tamanho, camada e rotação. Em seguida, cria o cartão e seu iframe através do Browser Builder. Nenhuma construção de DOM ou registro de estado separado é necessário.

Cada cartão contém um iframe. O controlador do navegador compartilhado define `src_wrapper: 'data'` no iframe para que o filho carregue seus próprios Data iniciais sem repetir as abas da galeria. Essa página possui sua própria Source, Data e Logic do Gramlot; o pai possui apenas a organização dos cartões. Mover ou redimensionar altera a apresentação do cartão existente, mantendo o mesmo iframe e sua página ativa. Recarregar a bandeja descarta essas páginas; este exemplo não persiste seu conteúdo.

Os títulos do catálogo e as URLs fornecidas pelo host são valores dinâmicos, portanto usam um pequeno `dataSetter`. Os dados de amostra ordinários permanecem na `_data.tytx`da lição escolhida. Ver também `gallery_urls`/`galleryUrls` o mapeamento também permite que o exportador de documentação forneça seus URLs de página independente.

Use os três controles à esquerda do título de um cartão para rotação, zoom e camada. A cruz à direita remove esse cartão e sua entrada de layout; outros cartões mantêm seus conteúdos ativos. O contador segue o Bag de layout. Os cartões recém-adicionados têm chaves novas, portanto adicionar após remoção não substitui um cartão sobrevivente.

## Rótulos de campo

`lbl` declara o rótulo visível e o associa à entrada por meio da labelbox compartilhada. Nenhum rótulo HTML separado ou nome ARIA repetido é necessário.
