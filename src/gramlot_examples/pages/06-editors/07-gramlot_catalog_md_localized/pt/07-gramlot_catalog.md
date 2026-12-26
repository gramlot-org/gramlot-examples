# Explore componentes com gramlotCatalog

Pressione o ícone de paleta para abrir o catálogo. Mova a janela pela barra de título ou redimensione-a a partir de um canto. Feche-a e pressione a paleta novamente para reabri-la.

Em **Gramlot**, mude **Variant** de **Default** para **primary**. O botão muda e o snippet Python ganha `variant="primary"`. Escolha **Default** novamente para remover esse argumento.

Procure por `horizontalSlider` e selecione-o. O catálogo cria uma visualização ao vivo para componentes com uma amostra independente. Para outras entradas, use a declaração para ver quais parâmetros o componente precisa.

Selecione um widget para inspecionar suas **variáveis CSS** e seus valores no tema atual.

Em **Icons**, abra **base → formatting** para comparar os desenhos Regular e Fill para `align-left`, ou procure um ícone por nome. Use **Icon size (px)** na barra de ferramentas para redimensionar ambas as visualizações. O **Options** painel permite ajustar o glifo e sua caixa para Normal, Hover, Selected e Checked. Um administrador do site pode salvar a seleção de ícone opcional para o site e a predefinição de estilo para o tema atual.

## Escolha o componente inicial

O botão define `.open` como true. A janela flutuante vincula-se a esse valor e o limpa quando você fecha a janela. Seu centro contém o catálogo com `datapath=".catalog"`. Um único `dataSetter` nesse nó Source define `.components.selectedPath` como `buttons.button` quando o exemplo abre.

Defina `.selectedPage` como `icons` para abrir a grade de ícones ou `gramlot` para retornar à árvore de widgets. Use `html` e `svg` para suas árvores de elementos.
