# Eco e respostas interativas

Escreva uma mensagem e pressione **Enviar**. Sua mensagem e uma resposta vazia aparecem simultaneamente. O servidor então escreve o eco palavra por palavra, como um modelo escreve uma resposta longa. A linha de feedback acima da entrada informa o que o servidor faz. Essas pausas apenas facilitam a observação da demonstração; o eco base é imediato.

Escolha **Exemplo de Source** duas vezes. Cada resposta é um painel de pedido com três abas.

- **Cliente**: nome (obrigatório), email (validado), data de entrega, método de envio e observações.
- **Itens**: uma grade editável. `total` é a fórmula da coluna `quantity * price`. O rodapé mostra o total. **Adicionar linha** e **Excluir** (selecione uma linha primeiro) alteram as linhas.
- **Resumo**: nome do cliente, contagem de linhas, total, percentual de IVA e bruto. **Confirmar** marca o painel como confirmado e desativa seus campos. Nada é enviado ao servidor.

Edite um painel e observe o outro: ele mantém seus próprios valores. Cada painel tem seu próprio caminho Data relativo (`.order` sob o caminho da mensagem). Enviar outra mensagem preserva ambos os painéis, seus valores e seu DOM. **Nova conversa** limpa as respostas e mantém um rascunho não enviado. Fechar a página encerra esta conversa na memória.

O **+** botão aceita imagens, PDF e texto/código UTF-8. Este exemplo mostra nomes de anexos e visualizações de imagens; não interpreta arquivos. Escolha até cinco arquivos. O upload começa na seleção e retoma no último bloco de 256 KiB confirmado enquanto a página está aberta.

O compositor envia uma solicitação através de um Data binding. O async `process_message`
do PageStore escreve as partes da resposta em `reply_node` através `run_sync`. Também pode retornar texto simples ou um painel Source Gramlot completo como conteúdo final. Feedback e respostas retornam através do mesmo binding. O painel Source usa campos ordinários, fórmulas e uma grade, permitindo edição in loco.

Abra **Código** para comparar como cada servidor constrói a conversa. Esta lição é executada localmente sem serviço de IA ou credenciais de provedor.
