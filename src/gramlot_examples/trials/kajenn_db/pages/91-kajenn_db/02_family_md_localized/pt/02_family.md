# Edição de cliente entre janelas

Páginas de iframe direto e aninhado, bem como janelas conectadas, utilizam seus próprios PageStores, com um WebSocket físico único na galeria primária. Cada página pode ler e salvar.

Escolha o mesmo cliente em **Cliente para carregar** no iframe direto e em uma janela conectada. Altere seu nome e salve na janela, depois recarregue no iframe para ver o valor confirmado. Repita a partir do iframe aninhado. Uma página não sobrescreve o rascunho de outra página quando salva: as alterações do banco de dados ficam visíveis ali ao recarregar. O último salvamento bem-sucedido prevalece; este exemplo não fornece sincronização automática ou resolução de conflitos entre rascunhos. Fechar um pai fecha as janelas descendentes conectadas.
