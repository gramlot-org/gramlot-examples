# Trocar mensagens entre frames

**Experimente:** Envie uma mensagem ao filho e depois responda dela. Compare os dois registros para ver qual frame recebeu cada mensagem.

Envie uma mensagem à página incorporada e depois responda dessa página. O exemplo reutiliza o receptor page-topic de **Publicar e assinar** e adiciona um destino a `publish`.

**Usa:** Source, Data, Logic nomeado, referências iframe criadas e parent/child direto `postMessage`. Nenhuma chamada de endpoint ou mensagens do servidor.

**Experimente:** edite a Message externa e pressione Send to child assim que o botão estiver ativado. Ambos os resumos mudam: a publicação é primeiro local, depois chega ao filho selecionado. Edite a Message do filho e pressione seu Reply to parent. O filho publica localmente primeiro e o pai recebe a resposta.

<details>
<summary>Mais detalhes</summary>

O iframe `src` está vinculado a `^.frame_url` e seu tamanho vem da `frame-preview` classe da folha de estilo da lição. O controlador de configuração escreve `.frame_url` com a mesma página e o `#child` hash, então a página abre a si mesma dentro do iframe. O iframe define `src_wrapper="data"` para carregar os dados de amostra sem repetir o cabeçalho e abas da galeria. Nessa página filho, o controlador oculta a seção pai e não escreve URL, então o aninhamento para após um filho. O hash da URL é apenas o seletor de modo deste exemplo; não é um endereço de mensagem.

Python e JavaScript passam o iframe Source como `target`. Logic usa `{topic: 'message', iframe: target}`. O filho usa `{topic: 'message', parent: true}`. Todas as chamadas entre frames usam postMessage, incluindo páginas de mesma origem; cada página receptora ativa seu subscribe_message controlador comum.

Send to child começa desativado. Quando o filho está pronto para receber mensagens, o `onStarted` handler do iframe define `.childReady` como true e a vinculação ativa o botão. Se a conexão for interrompida, o remetente exibe o erro de entrega. Não há fila automática ou broadcast. Objetos Source/DOM permanecem locais: a referência iframe seleciona um destino local, enquanto apenas os dados da mensagem cruzam a conexão. Recarregar o filho estabelece uma nova conexão.

**Exercício:** adicione outro filho pertencente e envie apenas para sua referência. **Resposta:** a entrega local ainda ocorre, mas apenas o filho selecionado recebe a cópia remota. Não há broadcast recursivo nesta versão.

**Dados de amostra:** `05-frame_messages_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; as vinculações lidam com edições posteriores.

</details>
