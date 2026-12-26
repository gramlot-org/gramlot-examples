# Editor visual com assistente

O editor visual da família Tools, com um chat à direita. Descreva uma alteração em palavras, por exemplo “adicionar um formlet com nome e email“. O assistente primeiro avalia toda a solicitação, lê as seções pertinentes dos manuais do Gramlot, então aplica uma operação Source por vez. O editor valida cada operação. O assistente vê o resultado real antes da próxima etapa. Uma operação rejeitada deixa a Source inalterada.

Selecione um nó primeiro para torná-lo o destino padrão. Uma edição manual durante uma solicitação interrompe as operações seguintes. Cada solicitação permite no máximo doze edições e oito leituras manuais. O chat aceita apenas texto; nunca executa scripts ou salva arquivos.

O painel chat fica ao lado do editor visual. Seu PageStore envia a Source atual, seleção e metadados de widget para Anthropic. O editor recebe cada alteração solicitada através de um caminho Data vinculado. A chave de API permanece no servidor.

Quando o servidor define `GRAMLOT_AI_MODELS`, apenas esses modelos são oferecidos e qualquer outro modelo é rejeitado. Na galeria pública cada sessão de página tem um limite de solicitações. Sem uma chave de API a lição mostra “Exemplos de AI não estão configurados neste servidor.“
