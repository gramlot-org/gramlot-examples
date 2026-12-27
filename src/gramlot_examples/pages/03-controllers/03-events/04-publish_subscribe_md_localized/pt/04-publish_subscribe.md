# Publicar e assinar mensagens

**Tente isto:** Execute o controlador direto, depois Publicar. Ambos chegam ao mesmo resumo; os receptores independentes mostram onde cada mensagem foi entregue.

Revisitar **Controlador de botão**: um botão chama um controlador diretamente, outro publica uma mensagem para o mesmo comportamento. Depois enderece dois receptores independentes sem procurar seus IDs, e colete uma mensagem em um diálogo.

**Usos:** Source, Data, Logic nomeada, assinaturas de página/self, referências autorais e nativa `ask`. Sem chamadas de endpoint. Lições anteriores permanecem no estágio 0.2.0.

**Tente:** edite Message, pressione controlador Direto, depois Publicar. O resumo é o mesmo exceto pela razão do gatilho. Envie para esquerda: apenas o receptor esquerdo muda. Pergunte, depois publique deixa você editar a mensagem de saída; Cancelar deixa o resumo inalterado.

<details>
<summary>Mais detalhes</summary>

O controlador direto mantém o mecanismo de clique c06. O controlador de publicação conhece o tópico `saved`; `subscribe_saved=True` conecta o receptor. O editor não precisa de um caminho de gatilho Data para ativar esse receptor. Repetir a mesma mensagem ainda a entrega.

Cada receptor declara `selfsubscribe_refresh=True`. Python passa esse controlador como `target`; Gramlot resolve a referência autorizada no navegador. `target.publish('refresh', {text})` endereça apenas esse nó. A Página JavaScript faz a mesma declaração, e ambos usam a classe Logic compartilhada.

`_ask` adiciona coleta de campo nativo ao controlador existente. Ele executa o controlador uma vez após confirmação e nunca após cancelamento. Este exemplo usa métodos nomeados em toda parte; não precisa de avaliação JavaScript inline. Para uma confirmação condicional use uma string `_ask` com `_ask_if`; essas condições inline precisam da política CSP correspondente.

**Exercício:** assine um segundo controlador a `saved`, escrevendo outro caminho Data. Preveja se ambos são executados quando Publicar é pressionado. **Resposta:** ambos são executados, em ordem de registro; cada um deve escrever seu próprio resultado. Uma auto-assinatura não também assina o tópico de página simples.

**Dados de exemplo:** `04-publish_subscribe_data.tytx` fornece o Bag inicial em Python e JavaScript. Padrões de interface inicializam estado da UI; vinculações lidam com edições posteriores.

</details>
