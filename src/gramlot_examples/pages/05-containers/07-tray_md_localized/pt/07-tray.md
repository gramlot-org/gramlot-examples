# Espaço de trabalho em bandeja

Organize um pequeno espaço de trabalho sem reconstruir seu conteúdo. Os quatro cartões contêm widgets comuns: um layout com bordas e abas, dois controles deslizantes, uma lista de verificação e um editor de notas. Cada auxiliar constrói um cartão; um loop compõe o espaço de trabalho.

## Teste

1. Edite a nota e o campo Proprietário. Arraste um cartão pela sua barra de título escura e redimensione-o com o puxador no canto inferior direito. Suas edições e abas ativas permanecem no lugar.
2. Selecione um cartão e depois Shift+clique em outro. A borda mostra a seleção. Arraste um título selecionado para mover ambos juntos, mantendo sua distância. Alternativamente, arraste do espaço vazio da bandeja para envolver vários cartões. Shift adiciona à seleção; Escape cancela o retângulo.
3. Aproxime dois cartões: na mesma camada, eles param no contato. Abra o ícone de camadas no canto superior direito e escolha uma camada inteira diferente (−10 a +10). Cartões em camadas diferentes podem se sobrepor; números maiores aparecem acima. Uma mudança de camada que causaria sobreposição é rejeitada.
4. Gire a partir do puxador no canto superior esquerdo; altere o zoom usando o outro ícone no canto superior direito. O contato usa cada retângulo externo transformado, excluindo sombras e cantos arredondados. Os campos permanecem interativos.
5. Configure **Grade px** e **Shift °** na barra de ferramentas. Mantenha Shift pressionado ao mover, redimensionar ou girar para encaixar; solte-o para movimento livre. **Grade** mostra apenas a grade. Um passo zero desabilita o encaixe.
6. Escolha **Salvar layout**, reorganize os cartões e escolha **Restaurar**. Posição, tamanho, camada, rotação, zoom, seleção e configurações da barra de ferramentas retornam ao instantâneo. O conteúdo dos cartões não é revertido.
7. **Bloquear layout** oculta puxadores e desabilita o arranjo, enquanto campos, abas e botões permanecem utilizáveis.

O espaço de trabalho permanece deliberadamente amplo em telas estreitas: role para alcançar todos os cartões, em vez de comprimir seus controles em colunas ilegíveis.

## O que vai onde

O exterior `framePane` fornece uma região superior para uma `menu(presentation="bar")` comum e um centro para o `trayPane`. A bandeja é dona do arranjo; a barra de ferramentas usa vinculações para suas configurações. Cada filho direto tem um `node_label` e um `lbl`estáveis. A filiação fornece o chrome do cartão e puxadores de arranjo.

`storepath="layout"` aponta para a Data Bag. Cada filho usa seu `node_label` como chave de linha:

| Caminho | Significado |
| --- | --- |
| `layout.workspace.left`, `.top` | Posição em coordenadas da bandeja |
| `layout.workspace.width`, `.height` | Tamanho do cartão não dimensionado |
| `layout.workspace.layer` | Camada de empilhamento e colisão |
| `layout.workspace.rotation` | Ângulo em graus |
| `layout.workspace.scale` | Fator de zoom; 1 significa 100% |
| `layout.workspace.selected` | Estado de seleção |

O irmão `07-tray_data.tytx` fornece o arranjo inicial como um Bag. O conteúdo do cartão tem seus próprios datapaths (`project`, `mixer`, `checklist`, `memo`). Alterar a geometria atualiza a apresentação DOM dos mesmos widgets; não substitui seu Source nem os recria.

## Salvar é uma operação de Data

O exemplo copia `layout` e `ui` com `deepcopy()` em caminhos de snapshot separados. Restore os copia de volta. Isso demonstra uma viagem de layout **dentro da página atual**: recarregar a página descarta o snapshot. Uma aplicação pode serializar esse Bag como TYTX e armazená-lo através da sua própria API de servidor. O exemplo não salva silenciosamente no armazenamento do navegador ou disco.

Use a aba Code para comparar as versões Python e JavaScript. Os helpers são funções ordinárias: reutilize uma sob um datapath diferente para lhe dar dados independentes.
