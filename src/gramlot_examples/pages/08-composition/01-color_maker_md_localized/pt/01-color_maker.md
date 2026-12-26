# Criador de cores reutilizável

**Experimente:** Abra a paleta, selecione Fundo, Texto ou Sombra e mova um controle deslizante. Aleatório altera apenas o bloco selecionado; os três editores usam o mesmo método em caminhos de dados diferentes.

Este é um exemplo de aprendizado de blocos de Fonte reutilizáveis.

Abra a paleta flutuante com o ícone de paleta ao lado do título. Selecione um bloco clicando dentro dele ou focalizando um de seus controles deslizantes; seu fundo é destacado. A janela flutuante é não-modal e móvel. Feche e reabra para manter as cores.

Mover **Vermelho**, **Verde** ou **Azul** em um painel. Sua amostra, valor RGB numérico e parte do pôster são atualizados imediatamente. Os outros dois painéis mantêm seus valores. A paleta tem **um botão Aleatório**. Ele atribui três números inteiros aleatórios de 0 a 255 apenas ao bloco selecionado. O Fundo é selecionado inicialmente usando um padrão de Dados. A seleção pertence à paleta; o auxiliar RGB reutilizável não sabe qual bloco está selecionado e ainda usa apenas seu próprio caminho de dados relativo.

Tente os controles deslizantes também com o teclado: foque um controle deslizante e use as teclas de seta.

## O que observar

Os nove controles deslizantes são criados por dois loops, não nove declarações copiadas.
`palette()` chama `color_rgb()` em três seções com caminhos de dados relativos diferentes:
`.background`, `.ink` e `.shadow`, abaixo do `maker` da página. O `^.red`, `^.green`, `^.blue` e `.rgb` do método permanecem inalterados.

`color_rgb()` define uma fórmula local; suas três instâncias calculam independentemente.
`preview()` vincula aos seus resultados. Uma ação de botão curta usa o contexto selecionado para escrever valores de canal aleatórios. Não há atualizações de DOM manuais, RPC ou Lógica personalizada do navegador. As cores iniciais são padrões de interface nos controles deslizantes. Recarregar as restaura; este exemplo não salva uma paleta.

## Leia o código nesta ordem

1. **principal**: abra a paleta e componha o exemplo.
2. **paleta**: crie três contextos, rastreie a seleção e randomize a selecionada.
3. **color_rgb / colorRgb**: percorra os canais e calcule o valor RGB local.
4. **visualização**: consuma os três resultados em estilos de fundo, texto e sombra.

A folha de estilos complementar trata do layout, tipografia e apresentação responsiva; não contém nenhum comportamento de aplicação. Os controles vivem em uma paleta flutuante separada, deixando a visualização principal visível. Os temas de galeria claro e escuro estilizam os controles circundantes; as cores do pôster escolhidas são suas e podem intencionalmente produzir baixo contraste.

## Reutilize em um projeto

Consulte o [guia de composição](README.md) para `from mywidgets import color_rgb`. Extraia o método em uma função que aceita um nó Source pai, sem `self`. Um pai diferente `datapath` realoca todas as suas vinculações locais. Passar o mesmo contexto para duas instâncias as faz, em vez disso, editar os mesmos Dados.

A mesma regra se aplica a blocos maiores: um formulário de endereço do cliente, um painel de filtro ou um cartão de resumo pode ser uma função antes de precisar se tornar um novo componente.
