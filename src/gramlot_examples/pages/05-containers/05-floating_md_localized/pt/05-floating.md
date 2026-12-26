# Flutuante: mantenha a página utilizável

**Experimente isto:** Abra a janela flutuante e use o contador de fundo. Ambos permanecem utilizáveis. Edite o título e observe a página atualizar; feche e reabra para manter o mesmo rascunho.

1. Abra a janela flutuante e edite **Título**. A página e a janela vinculam-se ao mesmo `workspace.title`.
2. Experimente **Título em maiúsculas** na barra de ferramentas superior. Escreve Data; as ligações atualizam ambas as visualizações.
3. Mova, redimensione, recolha ou maximize a janela e restaure-a. A janela flutuante é não-modal: o contador de fundo permanece utilizável, mesmo enquanto edita ou recolhe a janela.
4. Feche com **Concluído** ou × e reabra. Fechar altera `workspace.open`; mantém a Source e o rascunho.

Os dados de exemplo vêm de `05-floating_data.tytx`. O Bag de acompanhamento também inicializa o contador de demonstração em zero. A exibição do contador utiliza `"^.clicks"` com `mask="Background clicks: {}"`; as expressões de ponteiro pertencem aos atributos, não ao texto do nó. Clicar no botão escreve apenas Data local. Não existe operação de gravação ou persistência de servidor neste exemplo de ensino.

A janela expõe `window.frame.top`, `.center` e `.bottom`: uma barra de ferramentas acima, um formulário no centro e um comando Concluído alinhado à direita abaixo. Todos permanecem os mesmos componentes ao longo das operações da janela.

Movimento, redimensionamento e recolhimento são ativados por padrão para floatingPane; maximizar é explicitamente ativado aqui.


**Três regiões da barra de ferramentas:** a janela possui uma `framePane`. Sua região esquerda contém uma barra de ferramentas de ícones vertical, sua região superior contém a barra de ferramentas principal e sua região inferior contém as ações de fechamento ou Guardar/Cancelar. O centro mantém os campos editáveis. Experimente um comando esquerdo e observe os mesmos dados Data atualizar no centro; a direção da barra de ferramentas altera a apresentação, não a propriedade do comando.
