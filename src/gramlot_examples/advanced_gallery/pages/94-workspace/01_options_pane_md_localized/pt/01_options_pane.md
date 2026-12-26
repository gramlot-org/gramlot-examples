# Manter um rascunho enquanto navega pelas configurações

1. Abrir **Configurações** com a engrenagem pouco antes de **Detalhes**. Em **Geral**, substitua Alex pelo seu nome de exibição.
2. Expandir **Conexões** e escolha **Proxy**. Digitar `proxy.example.org`. Com o teclado, foque em Conexões, pressione Seta para a Direita para expandir, Seta para a Direita novamente para alcançar Proxy e depois Digite.
3. Retorne a **Geral**. Seu nome ainda está lá. Defina um modelo em **LLM** e uma ramificação em **Repositório**. Feche Configurações e abra **Detalhes** para ver o host proxy junto com o perfil atualizado.
4. Arraste o divisor para redimensionar a árvore. Expandir **Aparência** e selecione **Tema**, **Estilo** ou **Widgets**. Estreite a janela e a navegação se move acima do editor.
5. Abrir **Detalhes**. Alterne de **Conexão** para **Ramificação** para ver um OptionsPane genérico com navegação independente.

## Como a seleção funciona

Cada chamada para `section(path, title)` adiciona uma entrada de árvore e retorna um painel de conteúdo. Declare `connections` antes de `connections.proxy`. A árvore escreve o caminho selecionado em `.selectedPath`. A pilha o lê como `selectedPage` e mostra o painel correspondente. Editores ocultos permanecem montados. A visualização lê as mesmas vinculações relativas que as entradas.

IndexPage passa um **SettingsPane** para o método de configurações da página. Declare apenas as seções específicas para sua aplicação. Gramlot adiciona **Aparência** por último, incluindo a herdada **Tema**, **Estilo** e **Widgets** seções filhas. Chamar o método de configurações pai ou adicionar Appearance você mesmo duplicaria esse trabalho.

**Detalhes** usa um **OptionsPane** diretamente. Mostra apenas as seções que você declara. Seu próprio `connectionPreview` datapath mantém a seleção independente de Settings. Os campos somente leitura usam ponteiros absolutos como `^index.proxy` para acompanhar edições no espaço de trabalho.

O perfil de exemplo reside em Data de página. Não faz requisições de repositório ou modelo. Um aplicativo fornece sua própria operação de salvamento e mantém credenciais no servidor.
