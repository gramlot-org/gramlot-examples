# Uma Stack, três controles

Digite uma nota. Escolha **Revisar** na barra dentro de **Notas**. Essa barra desaparece com sua página. As barras superior e inferior ainda mostram **Revisar** como selecionado. Escolha **Início** para retornar à mesma nota.

Abra **Rascunho** na barra inferior. Clique seu X, cancele uma vez e confirme. As três barras perdem o botão Rascunho. Início e o nome da página atual permanecem no lugar porque são slots separados.

## Qual widget devo usar?

| O que você quer | O que usar |
| --- | --- |
| Uma linha de abas anexadas aos painéis | `tabContainer` |
| Um controle deslizante ou Dados escolhe a página visível | `stackContainer`, como na lição do controle deslizante |
| Botões de página entre ações da barra de ferramentas fixa | `stackButtons` na barra de ferramentas do quadro |
| Navegação dentro de uma página | `parentStackButtons` encontra a Stack envolvente mais próxima |
| Um segundo controle fora do quadro | Passe o nó Source da Stack para o independente `stackButtons` |

## Acompanhe a seleção

O menu superior lê `home,|,stackButtons,*,current`. O quadro fornece a Stack central. A Page fornece o botão Início e o rótulo da página atual. O separador e o espaço flexível pertencem ao menu.

Apenas a Stack vincula `selectedPage` a `^.page`. Os botões seguem os painéis intitulados em ordem. **Início** escreve o nome da página `notes` para o mesmo caminho de Dados. Fechar Rascunho remove seu painel. Recarregue para restaurar o exemplo inicial.
