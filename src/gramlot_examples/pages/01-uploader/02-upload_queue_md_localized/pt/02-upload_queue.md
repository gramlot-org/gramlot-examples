# Fila de upload e metadados

Escolha dois arquivos e selecione cada nome de arquivo na fila. Digite um título e uma descrição para cada um, depois selecione o primeiro arquivo novamente para ver seus próprios valores. **Upload** envia cada arquivo com os campos que pertencem à sua linha. O formulário fica somente leitura após uma transferência começar.

O exemplo usa o uploader compartilhado, um `selectedPath` binding e controles Gramlot comuns com um caminho de dados reativo. A aplicação declara os campos e os valida em sua operação de upload. Ela conta bytes e retorna os campos, mas **não** persiste o conteúdo dos arquivos. Cada arquivo é limitado a 1 MiB.

Os uploads precisam de um servidor que os aceite. O servidor Kajenn e o servidor Python Uvicorn de `gramlot-gallery` aceitam uploads. A exportação serverless também aceita. As galerias públicas hospedadas, os outros servidores Python e o servidor Node.js/Bun não aceitam: ali **Upload** marca cada arquivo "Upload não está disponível neste ambiente". A linha no topo da página indica qual caso se aplica; escolher arquivos e editar a fila funcionam em ambos.
