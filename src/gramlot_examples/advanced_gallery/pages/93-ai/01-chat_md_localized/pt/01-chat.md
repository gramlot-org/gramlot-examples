# Chat com IA e imagens

Escreva uma mensagem e pressione **Enviar**. A PageStore envia a conversa para o modelo Anthropic escolhido em **Chat** e escreve a resposta na conversa vinculada. Peça-lhe para desenhar uma imagem. O servidor usa o modelo OpenAI escolhido em **Imagem** para gerar um PNG.
`/image <description>` solicita uma imagem diretamente.

Abra a engrenagem para alterar o título, instruções ou notas de fundo. Elas mudam a próxima solicitação. **Nova conversa** limpa o histórico e as configurações. Suas seleções de modelo permancem.

O **+** botão anexa imagens, PDF e arquivos de texto/código UTF-8. Escolha até cinco arquivos. O navegador os envia em blocos de 256 KiB e depois envia suas referências de propriedade de página com a mensagem. O provedor pode usar seu conteúdo em turnos posteriores dentro do seu orçamento de contexto.

O painel de chat compartilha sua conversa com a PageStore por meio de uma vinculação de Dados. A PageStore chama os provedores e retorna texto ou uma Source contendo a imagem gerada. As credenciais permanecem no servidor.

O servidor verifica cada escolha novamente. Um modelo que não é oferecido é rejeitado antes de qualquer chamada do provedor. Quando o servidor define `GRAMLOT_AI_MODELS`, apenas esses modelos são oferecidos. Na galeria pública, cada sessão de página pode enviar um número limitado de mensagens e gerar um número limitado de imagens; o aviso acima da entrada indica quando o limite é atingido. Sem chaves de API, a lição mostra “Exemplos de IA não estão configurados neste servidor.“

Nenhum streaming, cancelamento ou arquivo persistente é implementado. Fechar a página encerra a conversa.
