# Editar um contador com multiValueEditor

Alterar **Título** para *Milhas caminhadas*, definir **Contagem** para *5* e renomear o botão *Adicionar uma milha*.
Pressione uma vez. A visualização e o editor mostram *6*. Ativar **Desabilitado** para evitar outro incremento.

## Adicionar uma propriedade

1. Em **Atributos do botão**, remover **Desabilitado** com **×**. Você pode pressionar o botão novamente.
2. Abrir **Nome da propriedade**, escolher `disabled` das sugestões e pressionar **+**. A caixa de seleção retorna porque a descrição do campo ainda declara um Booleano.
3. Em **Valores do contador**, digitar `goal` como um novo nome de propriedade, escolher **Número** e pressionar **+**. Enter *20* na nova linha. Abra o Inspector para encontrar `counter.score.goal` em Data. A visualização exibe apenas os campos que lê, portanto adicionar uma meta deixa a contagem inalterada.

## Acompanhar uma edição

Os dois editores usam diferentes partes do mesmo Data Bag.

| Editor | Onde os campos vivem | Binding na visualização |
| --- | --- | --- |
| Atributos do botão | Atributos do `.props` nó | `^.props?variant` |
| Valores do contador | Filhos do `.score` Bag | `^.score.count` |

Com `rowMode="attributes"`, o botão lê a legenda, variante e estado desabilitado de um nó. Com `rowMode="values"`, o contador lê um valor de texto, um inteiro e uma cor de três nós filhos. O botão escreve no mesmo `.score.count` que o segundo editor mostra.

Cada `fields` Bag descreve como editar os dados. Os rótulos de seus nós correspondem aos nomes das propriedades. O `label` atributo fornece a legenda visível, `dtype` identifica o tipo de valor e
`widget` selecciona um controle específico. A variante usa um `filteringSelect` com quatro opções. O acento usa um `colorpicker`. Altere-o para recolorir a faixa ao lado da contagem.
