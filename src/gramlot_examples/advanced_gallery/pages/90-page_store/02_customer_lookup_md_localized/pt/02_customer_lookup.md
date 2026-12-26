# Publicar uma solicitação de cliente

O navegador publica load_customer com um argumento pkey nomeado. Omitir pageId seleciona seu próprio PageStore. subscribe_load_customer=True ativa o controlador de servidor nomeado.

1. Carregar chave 1: Mario Rossi aparece e o status se torna carregado.
2. Carregar chave 2: Anna Bianchi substitui o registro e a ID carregada se torna 2.
3. Carregar chave 99: o status se torna erro, com Cliente não encontrado. Anna e sua ID carregada permanecem visíveis.
4. Carregar chave 1 novamente: o erro é limpo e o registro muda.

customer.record contém o registro. customer?pkey e customer?status são atributos de nó; customer.error contém o erro de negócio. dataBinder mapeia esse ramo para view.customer. O cliente reage através de vinculações ordinárias.

Publicação ok reconhece validação e aceitação antes de os assinantes executarem; não é o resultado da busca. Erros esperados são capturados explicitamente pelo controlador e escritos em Data; exceções inesperadas são registradas pelo servidor. Não há caminho de erro implícito ou resposta de conclusão.

Os registros fixos mantêm o exemplo executável sem um banco de dados. Substituir read_customer com acesso ao banco de dados de aplicação. Os controladores atualmente executam de forma síncrona; o carregamento pode ser muito breve para ver.


No sucesso, o PageStore publica customer_loaded para o remetente validado page_id. O subscribe_customer_loaded dataController do navegador escreve a notificação ramo mostrado como **Evento de servidor**. No uso entre páginas, isso aparece no remetente, enquanto o vinculador atualiza o destinatário. Aceitação e este evento são independentes.

O controlador do navegador também lê _subscription_metadata.pageId e exibe
**Evento de servidor — ID do PageStore**. O servidor fornece a identidade do armazenamento de origem separadamente da carga útil da aplicação; não é a ID do destinatário do navegador.
