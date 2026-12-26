# Diálogo: edição modal

**Teste isto:** Abra o diálogo e teste o contador de fundo: ele fica bloqueado até você fechar o diálogo. Edite o título, feche e reabra: o rascunho é retido.

1. Abra o diálogo e edite **Título**. A página e a janela vinculam-se ao mesmo `workspace.title`.
2. Teste **Título em maiúsculas** na barra de ferramentas superior. Escreve Data; as vinculações atualizam ambas as visualizações.
3. Mova, redimensione, recolha ou maximize a janela, depois restaure-a. O diálogo permanece modal mesmo quando recolhido. O contador de fundo não pode ser usado até você fechá-lo.
4. Feche com **Pronto** ou × e reabra. Fechar altera `workspace.open`; mantém a Source e o rascunho.

Os dados de exemplo vêm de `04-dialog_data.tytx`. O Bag complementar também inicializa o contador de demonstração para zero. A exibição do contador usa `"^.clicks"` com `mask="Background clicks: {}"`; expressões de ponteiro pertencem a atributos, não a texto de nó. Clicar no botão escreve apenas Data local. Não há operação de salvamento ou persistência de servidor neste exemplo educacional.

A janela expõe `window.frame.top`, `.center` e `.bottom`: uma barra de ferramentas acima, um formulário no centro e um comando Pronto alinhado à direita abaixo. Todos permanecem os mesmos componentes ao longo das operações de janela.

Movimento, redimensionamento, recolhimento e maximização são explicitamente ativados aqui; os padrões de diálogo permanecem desativados.


**Três regiões de barra de ferramentas:** a janela possui uma `framePane`. Sua região esquerda contém uma barra de ferramentas de ícones vertical, sua região superior contém a barra de ferramentas principal e sua região inferior contém as ações de fechamento ou Salvar/Cancelar. O centro mantém os campos editáveis. Teste um comando à esquerda e observe a mesma Data sendo atualizada no centro; a direção da barra de ferramentas altera a apresentação, não a propriedade do comando.
