# Elementos filhos e estilos

> **O que você aprende**
>
> Crie um contêiner com elementos filhos, gere uma lista com um loop e estilize o
> resultado por meio de atributos separados.

## Um contêiner e seus elementos filhos

`section = root.section(...)` cria um contêiner. Chamar `section.h2(...)`
adiciona seu título; `section.ul()` adiciona sua lista. O retorno `items` permite que você adicione elementos filhos dentro dessa lista.

No Inspector, abra Source: o título e a lista pertencem à seção; os três itens da lista pertencem à lista.

## Uma declaração, três itens

O loop chama `items.li(name)` uma vez para cada nome. Adicione outro nome e recarregue: você obtém outro item de lista sem outra declaração.

O loop constrói Source quando a página é criada. Ele não observa alterações de Data posteriores como as vinculações na lição anterior.

## Estilos como atributos

Na seção, `padding` fornece espaçamento interno, `border_radius` arredonda os cantos e `background` dá ao grupo uma superfície visível. No título,
`color` altera apenas o título. Gramlot traduz esses atributos em CSS.

Tente alterar a cor do título de `steelblue` para `seagreen`. Recarregue e verifique se a lista mantém sua própria cor de texto.

## Compare o exemplo e o código lado a lado

Arraste o rótulo da guia Example, Explanation ou Code para fora da barra para abrir esse painel em uma janela flutuante. Mova a janela pela sua barra de título e redimensione-a do seu canto para organizar o exemplo ao lado destas instruções ou seu código.

Feche a janela flutuante com **×** para retornar o mesmo painel à sua guia. Desancorar e ancorar preservam o estado do exemplo em execução.
