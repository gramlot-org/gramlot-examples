# Exemplos Gramlot

Aprenda o framework atual construindo um conceito por vez: Source, Data, HTML/SVG, componentes de entrada, Binding de dados, comportamento e containers. A ordem das lições segue os pré-requisitos de aprendizado, não a cronologia do lançamento.

## Um caminho pelas lições

| Tópico | Comece aqui |
| --- | --- |
| [HTML e SVG](00-html_svg/README.md) | Tags HTML e SVG, declarados através de Source. |
| [Campos e widgets de entrada](01-inputs/README.md) | Campos mais ricos, valores tipados e validação compartilhada. |
| [Data e bindings](02-binding/README.md) | Caminhos, padrões e valores reativos. |
| [Lógica, ações e eventos](03-controllers/README.md) | Fórmulas, Lógica e eventos. |
| [RPC e troca de dados](04-rpc/README.md) | Chamadas de servidor, Source remoto e Data preguiçoso. |
| [Containers e layout](05-containers/README.md) | Regiões, abas, janelas e espaços de trabalho da bandeja. |
| [Menus e barras de ferramentas](05-menus/README.md) | Uma hierarquia de comando, várias apresentações. |
| [Grid](05-grid/README.md) | Exemplos de grid Bag progressivo, de colunas básicas a um FrameGrid completo. |
| [Editores de documento e código](06-editors/README.md) | Conteúdo de documento, edição e visualizações. |
| [Ferramentas](07-tools/README.md) | Inspecionar e compor Source; Python adiciona um IDE de exemplo. |
| [Grouplets](09-grouplets/README.md) | Fragmentos remotos, instâncias separadas e conteúdo aninhado. |
| [Composição e reuso](08-composition/README.md) | Reutilize pequenos ajudantes em diferentes caminhos de dados. |
| [Tempo real](10-realtime/README.md) | Exemplos de streaming e análise de microfone em Data e gráficos (uma demonstração, listada em demos de Tempo real, servidor e IA). |

A navegação agrupa estes tópicos em sua raiz: Fundamentos, Campos e entradas, Data, lógica e RPC, Containers e layout, Ícones e barras de ferramentas, Grid, Gráficos, Editores e ferramentas, Composição, depois as demos.

Cada lição diz o que observar e fornece Source completo em Python e JavaScript. Comece com seu pequeno exemplo, altere um valor, depois compare o resultado visível com Source e Data. O mesmo conceito pode retornar em uma composição mais rica.

## Execute um exemplo aqui

Leia a lição, depois use seu playground Gramlot incorporado. Abra-o em uma aba separada para um espaço de trabalho mais amplo. O botão Inspector expõe seu Data e Source. A compilação de documentação exporta módulos Page/Logic JavaScript reais através do exportador sem servidor padrão; não executa um servidor web Python dentro do Read the Docs. Sua Source Python mostra as declarações de autoria equivalentes.

Use a galeria local do Python para endpoints Python, recursos do sistema de arquivos e exemplos que exigem um host Python ativo. Um Worker do navegador pode executar seus próprios manipuladores JavaScript exportados; não fornece armazenamento seguro nem conexão com banco de dados.

## Use a galeria

Escolha uma lição na árvore de navegação. **Exemplo** mostra a página em execução;
**Descrição** descreve o que tentar. **Código** mostra a fonte de autoria. Arraste o rótulo de sua aba para fora da faixa para ler a fonte em uma janela flutuante. Em **Configurações → Aparência → Estilo**, compare Standard, Blueprint e Pillow. Alterar o tema base preserva os dados inseridos.

Fechar uma região ou alterar abas preserva os controles conforme o contrato do container proprietário. A semântica Save/Cancel da aplicação permanece como lógica de aplicação.

## Pesquise um componente ou estenda a estrutura

Veja a [lista de verificação de cobertura de recursos](../../../docs/035-feature-coverage.md) para o que as lições ensinam, o que é apenas usado e o que ainda está faltando. A presença no catálogo não é prova de que um exemplo seja simples ou totalmente testado.

- [Referência de widgets e parâmetros](https://gramlot.readthedocs.io/en/latest/docs/public/345-widget-reference.html): declarações, padrões, binding e coleções.
- [Componentes e coleções](https://gramlot.readthedocs.io/en/latest/docs/public/340-components-and-collections-guide.html): definições JS, descritores Python gerados, recursos e substituições.
- [Menus, barras de ferramentas, quadros e janelas](https://gramlot.readthedocs.io/en/latest/docs/public/350-menus-toolbars-and-windows.html): comandos compartilhados e composição de janelas.
- [Temas e CSS](https://gramlot.readthedocs.io/en/latest/docs/public/096-themes-and-css.html): densidade, paleta, rótulos e tokens compartilhados.

Use pacotes de core, exemplos e host correspondentes ao comparar uma instalação local com este manual. Registros de engenharia históricos não são o caminho de aprendizado.

## Configuração e uso

O [manual do servidor Python](https://gramlot-py-server.readthedocs.io/en/latest/)
e [manual do servidor JavaScript](https://gramlot-js-server.readthedocs.io/en/latest/)
possuem instalação e inicialização. Este pacote fornece as páginas, galeria e catálogo, e depende do core Gramlot; não contém servidor web.

Cada lição comum tem `.py`, `.js` e `.md` arquivos e `.css`opcional. Módulos JavaScript exportam Page e Logic; páginas Python reutilizam o Logic do navegador. Endpoints, fragmentos remotos e métodos nomeados seguem os contratos Gramlot compartilhados.

## Limites de ensino atuais

Os exemplos são ferramentas de aprendizado, não aplicações comerciais completas. Eles não fornecem política de login, persistência de banco de dados ou um framework de registro/formulário. Verifique os requisitos de endpoint da lição e o ambiente selecionado. Exemplos JavaScript embutidos também exigem uma CSP compatível; uma implantação apenas com Logic nomeado deve usar Logic nomeado em vez de simplesmente ativar a execução embutida.
