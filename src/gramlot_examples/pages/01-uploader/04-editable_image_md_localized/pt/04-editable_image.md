# Imagens editáveis

Escolha uma imagem PNG, JPEG ou WebP, ajuste seu enquadramento e confirme. O primeiro controle armazena uma URL de dados PNG na Bag de Dados da página. O segundo envia o PNG através da operação de upload da aplicação. Esta demonstração retorna uma URL de dados temporária e não persiste a imagem; uma aplicação pode armazenar os bytes como um arquivo de servidor ou em seu banco de dados e retornar uma URL exibível.

A página anexa explicitamente o provedor de câmera do navegador. Se o acesso à câmera estiver disponível, **Tirar foto** abre uma visualização ao vivo; a câmera para após a captura ou cancelamento e a imagem abre no mesmo editor. Permissões do navegador e um contexto seguro são necessários.

Onde a captura de tela está disponível, **Capturar tela** abre o seletor do navegador. Selecione uma tela, janela ou aba; o compartilhamento para após um quadro e o mesmo editor permite enquadrar o resultado. Permissões do navegador e do sistema operacional podem ser necessárias.

Os uploads precisam de um servidor que os aceite. O servidor Kajenn e o servidor Python Uvicorn de `gramlot-gallery` aceitam uploads. A exportação sem servidor também aceita. As galerias públicas hospedadas, os outros servidores Python e o servidor Node.js/Bun não aceitam: lá **Upload** marca cada arquivo com "Upload não está disponível neste ambiente". A linha sob **Upload de aplicação** diz qual caso se aplica; o **Apenas navegador** controle funciona em ambos.
