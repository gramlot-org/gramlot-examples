<a id="ge-grid-09"></a>
# Grade flutuante · redimensionar e rolar

O painel flutuante é aberto com 1.000 registros já em um Bag residente. Seu centro usa layout flex com preenchimento de 5px em todos os quatro lados. FrameGrid preenche o espaço restante sem altura fixa. Sua própria região superior contém a barra de ferramentas de pesquisa; seu centro contém o Grade. O painel flutuante não tem barra de ferramentas de conteúdo separada. A janela e o grade usam componentes compartilhados, sem manipuladores de redimensionamento ou rolagem específicos do exemplo.

1. Arraste o canto inferior direito da janela para torná-la mais curta e mais alta. A barra de ferramentas de pesquisa
   e os cabeçalhos das colunas permanecem acima do corpo rolável.
2. Amplie a janela e inspecione as notas de entrega de múltiplas linhas. Estreite-a novamente:
   as larguras de coluna declaradas permanecem, com rolagem horizontal quando necessário.
3. Arraste a borda inferior de um número de linha para aumentar essa linha. Redimensione a janela,
   role para longe e volte: essa linha mantém sua altura manual.
4. Coloque o foco no corpo rolável e pressione End para alcançar **R1000**, depois Home para voltar.
   Apenas as linhas visíveis e uma margem são montadas.
5. Pesquisa **limpe o filtro e classifique uma coluna. Feche e reabra o**, painel flutuante: o grade mantém sua visualização e alturas de linha.
   O painel flutuante: o grade mantém sua visualização e alturas de linha.

O identificador de redimensionamento também aceita teclas de seta (10 pixels ou 1 com Shift). As alturas de linha natural não vistas são estimadas até serem medidas; a extensão da barra de rolagem pode se ajustar conforme as linhas entram na viewport. Os dados permanecem totalmente residentes.
