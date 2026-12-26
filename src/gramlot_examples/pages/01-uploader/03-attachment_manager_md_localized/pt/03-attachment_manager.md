# Anexos

Escolha um ou mais arquivos pequenos antes de salvar o registro. Eles permanecem na fila do navegador. Clique em **Salvar registro**: os arquivos enfileirados são carregados automaticamente. Selecione um anexo enviado na lista para ver uma visualização de texto ou imagem raster compatível, ou remova-o com **Remover anexo**. Mais arquivos selecionados após o salvamento são carregados automaticamente.

Esta é uma demonstração em memória de propriedade da aplicação, não um armazenamento permanente: o registro e os arquivos são acessíveis apenas na sessão da página atual; recarregar perde o acesso e os dados permanecem na memória até que o processo ou Worker termine. Cada arquivo é limitado a 1 MiB. A aplicação vincula o registro à sua sessão de página, usa o gerenciador de anexos reutilizável e fornece suas próprias operações de carregamento, listagem, visualização e remoção. É pública e não possui login; aplicações reais devem fornecer sua própria identidade autenticada, permissões de registro e armazenamento persistente.

O carregador lê o identificador do registro salvo do contexto compartilhado Bag da aplicação quando cada carregamento começa. Os metadados específicos do arquivo permanecem separados.

Os carregamentos precisam de um servidor que os aceite. O servidor Kajenn e o servidor Python Uvicorn de `gramlot-gallery` aceitam carregamentos. A exportação sem servidor também aceita. As galerias públicas hospedadas, os outros servidores Python e o servidor Node.js/Bun não aceitam: lá **Carregamento** marca cada arquivo como "Upload não está disponível neste ambiente". A linha no topo da página indica qual caso se aplica; escolher arquivos e editar a fila funcionam em ambos.
