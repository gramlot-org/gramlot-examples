# Ações de linha de árvore

Selecione **Notas**, e depois mova o ponteiro para **Lista de Verificação** sem clicar em sua legenda. A árvore move sua barra de ação compartilhada para Lista de Verificação. Pressione seu botão de marca de seleção. O caminho sobre o qual se atuou torna-se `checklist`, enquanto o caminho selecionado permanece
`notes`. A barra também segue a linha focada ao navegar com o teclado.

Mover para **Arquivo**. Seu `actionMode` atributo oculta o botão de inspeção, enquanto **Mais**
permanece disponível. Abra a lista suspensa e escolha **Registrar caminho de linha**. O relatório agora mostra `archive` e ainda mostra `notes` como a seleção.

Com o teclado, pressione Tab para entrar na árvore e use Seta para Cima ou Seta para Baixo para focar uma linha. Pressione Tab para alcançar suas ações disponíveis e depois Enter para ativar uma.

A árvore aceita um `rowActions` filho. Aqui contém um botão e uma lista suspensa. O método denominado `actionState` recebe `{item, path, action, state}`
para cada controle com um `rowAction` código e retorna `{hidden, icon, title}`
sincronamente. O controlador de ação e menu recebem `item` e
`path` da barra. Seu único efeito é atualizar o relatório da página.
