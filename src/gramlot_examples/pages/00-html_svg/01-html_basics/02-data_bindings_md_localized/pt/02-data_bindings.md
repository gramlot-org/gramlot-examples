# Dados e vinculações

## Experimente

Digite no campo de texto: o parágrafo muda imediatamente. Passe o mouse sobre o parágrafo para ver o mesmo texto como dica de ferramenta. Mova o controle deslizante: o parágrafo desaparece sem mudança seu texto. A mensagem usa texto de 48 px, então a mudança de opacidade é fácil de ver.

## Por que estas linhas

`default` inicializa a entrada vinculada na **Armazenamento de dados**, um Bag, quando ainda não tem valor; um valor existente é preservado:
`message` contém texto e `opacity` contém um número. Data é o estado atual da página; é separado das declarações que descrevem sua interface.

`^message` conecta uma declaração à entrada `message` . Na entrada HTML,
`value` lê essa entrada e as edições do usuário gravam de volta para ela. `live=True` em Python (`live: true` em JavaScript) grava enquanto digita ou arrasta, em vez de aguardar o evento de alteração do controle.

A segunda entrada também é HTML comum: `type="range"` a torna um controle deslizante.
`min`, `max` e `step` são atributos fixos que definem seu intervalo. Seu `value`
está conectado a `opacity`, então mover o controle deslizante atualiza essa entrada Data.
`lbl` fornece cada rótulo visível e associa automaticamente com sua entrada. Não há necessidade de repetir o rótulo em um atributo ARIA.

`root.p("^message", ...)` conecta o **conteúdo** do parágrafo aos Data. Seu `title="^message"` conecta um **atributo HTML** à mesma entrada. Seu `opacity="^opacity"` conecta um **atributo de estilo** à entrada do controle deslizante. Um mecanismo de vinculação funciona para valores, conteúdo e atributos; nenhum manipulador de evento ou redesenho manual é necessário. O controle deslizante para em 0,2 para que o texto permaneça visível.

## Olhe por dentro com Inspector

Com este exemplo aberto, escolha **Inspector** no trilho da galeria. Em **Data**, encontre `message` e `opacity`, depois digite e arraste novamente: seus valores mudança com os controles. Em **Source**, encontre os dois `input` nós e o `p`
nó. Inspecione o valor e os atributos do parágrafo: eles contêm as `^`
conexões declaradas no código.

Source descreve o que a página contém e como está conectada. Data contém o que essas conexões leem atualmente. Essa distinção também se aplica aos componentes Gramlot introduzidos após Fundamentals.
