# Código QR e Códigos de Barras

Altere o link para uma mensagem curta e escaneie o código QR. Limpe o campo para remover a imagem.

Escolha **EAN2** no painel de código de barras. Sua amostra é `05`. Exclua o zero e o widget limpa o código de barras antigo e relata o valor inválido. Clique **Restaurar amostra** para recuperá-la. Alterar o formato também carrega uma amostra nova.

## Como a página funciona

Cada painel tem seu próprio `datapath`. Ambas as caixas de texto escrevem em `^.value` conforme você digita, então editar um painel deixa o outro intocado. O texto preserva os zeros à esquerda.

Gramlot fornece `qrCode` através da `drawing` coleta padrão. A página adiciona a `barcodes` coleta opcional para `barCode`. Os dois widgets são renderizados no navegador com lean-qr e JsBarcode.

Clique com o botão direito no grupo de código de barras para ver os mesmos formatos em um menu. A marca de seleção e o campo Formato seguem `^.format`. Ambos leem `=_gramlot.widgets.enum?widget=barCode&property=format` dos dados do sistema da página. O resolvedor lê a definição do widget, portanto o seletor pode preceder o código de barras.

O Bag de Dados complementar contém o link QR inicial e uma amostra para cada formato de código de barras. O controlador lê a amostra selecionada na inicialização, quando o formato muda e quando você clica **Restaurar amostra**. Editar o código de barras altera apenas o valor de funcionamento.
