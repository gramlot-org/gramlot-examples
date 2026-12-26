# Carregar e salvar um cliente

A chave de requisição está vinculada a `request.pkey` no PageStore. Seu controlador lê
`app.customer` através de `self.db()` e coloca o registro em `customer.record`. O nó do cliente carrega `pkey` e `status` atributos. Salvar publica
`save_customer`; seu controlador valida o rascunho, atualiza Asqueel e confirma.

A página abre com um cliente já carregado. Quando o PageStore inicia, seu
`_onStart` controlador lê os primeiros 20 clientes por chave, oferece-os por nome em
**Cliente a carregar**, e coloca a chave do primeiro nome em `request.pkey`. Escolha outra nome para carregá-lo, ou digite uma chave em **ID do cliente a carregar**.

Na galeria pública o host mapeia `app.customer` para `invc.invc_customer` em
**test_invoice_pg_xl**; `name` mapeia para `account_name`. As chaves são strings de 22 caracteres como `UOoM_JZuPLyFcrTUxRxEIQ`. Estes são registros de demonstração inventados compartilhados com as grades de banco de dados. Salvar altera o nome e email desse cliente.

Uma consulta falha preserva o registro anterior e a ID carregada. Salvar usa essa ID carregada, não uma chave de requisição malsucedida. Um nome ou email vazio é rejeitado. Correja-o e salve novamente: o rascunho permanece disponível após um erro.

O executor SQLite opcional independente semeia as chaves **1** e **2**. Essa é uma fixture local, não o banco de dados usado pela galeria pública.

A publicação reconhece a aceitação; `saved` na Bag confirma a confirmação. Recarregar lê o banco de dados novamente. Este é um banco de dados de demonstração dedicado, não um framework de autorização de aplicativos ou resolução de conflitos colaborativos.

Carregue o mesmo cliente em outro frame ou janela conectada. Salve aqui, depois recarregue lá: ambos usam o mesmo banco de dados, enquanto cada PageStore mantém seu próprio rascunho. O último salvamento bem-sucedido vence.
