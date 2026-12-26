# Anotações de imagem

> **O que você aprende**
>
> Anote uma imagem com um `drawingPane`. O componente fornece sua barra de ferramentas
> e escreve as formas editáveis diretamente em um Data Bag.

## Experimente

Escolha **Seta**, **Desenhar** ou **Círculo** e arraste no plano. Escolha **Texto**,
clique na imagem, digite uma nota e pressione Enter. Escape cancela a edição de texto. Use **Selecionar** para mover uma anotação; clique duas vezes em uma nota de texto para editá-la.
**Cor** e **Tamanho da caneta** alteram a anotação selecionada e os traços subsequentes.
**Excluir** remove a anotação selecionada.

Abra o Inspector e inspecione `drawing.annotations` em Data enquanto desenha ou move uma anotação. A imagem permanece inalterada: as anotações são uma sobreposição separada. Você pode desanexar Example, Explanation e Code para compará-los lado a lado; fechar um painel desanexado o coloca de volta em sua aba.

## O código essencial

`datapath="drawing"` dá ao exemplo sua própria área de Data. O caminho relativo
`.annotations` pertence a essa área. O complemento `06-drawing_data.tytx`
o inicializa como um **Bag**, carregado pela galeria antes da página ser executada.
`drawingPane` edita esse Bag original; a página não precisa de código de inicialização.

`image=IMAGE` fornece um pequeno plano de piso SVG independente, então este exemplo não precisa de um servidor de imagens. Substitua essa constante pela sua própria URL de imagem.
`annotations="^.annotations"` vincula o componente ao Bag original. O componente fornece suas ferramentas; a página não implementa eventos de desenho nem duplica a barra de ferramentas. `height="480px"` reserva uma área de edição utilizável.

## O que o Bag contém

Cada anotação é um Bag filho com um tipo, coordenadas, cor e largura de traço. Setas armazenam seus dois pontos finais; círculos armazenam um centro e raio; traços livres armazenam uma lista de pontos; anotações de texto armazenam seu texto e posição. As coordenadas referem-se às dimensões da imagem original, portanto redimensionar a visualização não altera a geometria salva. Editar ou excluir uma forma atualiza este Bag.

Este exemplo mantém anotações **apenas nos Data da página atual**. Ele não faz upload da imagem, não mescla anotações nela nem salva em um servidor. Recarregar a página começa com um Bag vazio. A persistência do servidor é uma etapa separada.
