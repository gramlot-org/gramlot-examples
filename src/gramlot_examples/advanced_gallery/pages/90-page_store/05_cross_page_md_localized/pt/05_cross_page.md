# Publicar em outra página

O remetente é uma janela filho conectada. O destinatário é um iframe irmão com seu próprio PageStore. Ambos pertencem ao mesmo proprietário e compartilham o socket da galeria.

1. Abrir **Abrir janela do remetente**.
2. Copiar **Este ID de página** do iframe destinatário para o do remetente
   **Publicar em outra página → ID da página destinatária** campo.
3. No remetente, insira cliente 1 e clique **Carregar na página destinatária**.
   O destinatário mostra Mario Rossi. O remetente mostra **Aceito**, mas seu próprio
   registro e status permanecem inalterados.
   **Publicado pela página** no destinatário mostra o ID de página da janela do remetente.
4. Enviar chave 99: a publicação é aceita, enquanto o controlador do destinatário
   escreve **Cliente não encontrado** em seu Bag e preserva o registro anterior.
5. Substitua o ID do destinatário por um ID inexistente: o remetente mostra uma recusa.
   Restaure o ID válido e envie a chave 2 para verificar que a conexão permanece utilizável.

O descritor existente seleciona o armazenamento remoto:

```javascript
gramlot.publish(
    {topic: 'load_customer', server: true, pageId: targetPageId},
    {pkey}
);
```

O transporte preserva o pageId do remetente separadamente de targetPageId. A resposta de aceitação/erro retorna ao remetente; as mudanças de registro/status/erro chegam ao destinatário através de seu binder. O servidor verifica a propriedade antes de despachar a publicação.

O controlador inscrito recebe o remetente validado separadamente da carga útil:

```python
def load_customer(self, node, pkey, *, _subscription_metadata):
    sender_page_id = _subscription_metadata["pageId"]
    customer = self.data.get_node("customer")
    customer.set_attr({"status": "loading", "sender_page_id": sender_page_id})
    # Read the record and write the result to customer.record.
```

O exemplo exibe customer?sender_page_id através de seu binder ordinário. Os metadados identificam o filho que publicou, não sua janela primária ou o destinatário. Uma carga útil de cliente não pode substituir este contexto fornecido pelo servidor.

A entrada do destinatário é um auxiliar de ensino explícito, não uma credencial de proprietário. O limite de proprietário também se aplica em conexões primárias independentes. Destinos desconhecidos, expirados e não possuídos compartilham a mesma recusa para evitar revelar a existência de uma página de outro proprietário.


Após carregar o registro, o controlador do servidor publica de volta para o remetente:

```python
self.publish(
    "customer_loaded", {"pkey": pkey, "record": record},
    page_id=_subscription_metadata["pageId"],
)
```

O remetente tem um controlador de navegador ordinário inscrito nesse tópico:

```python
pane.dataController(
    """
    this.SET('.notification.record', record);
    this.SET('.notification.pkey', pkey);
    this.SET('.notification.sender', _subscription_metadata.pageId);
    """,
    subscribe_customer_loaded=True,
)
```

**Evento de servidor** mostra este branch de notificação separado. O registro de cliente vinculado do remetente permanece intacto. Este evento é independente da aceitação inicial e das atualizações do binder do destinatário; usa o mesmo socket primário. A chave 99 não emite customer_loaded evento, portanto a notificação anterior permanece. A publicação inversa enfileira a entrega; não aguarda assinantes do navegador.


**Evento do servidor — ID do PageStore** na janela filha deve corresponder **Este ID da página**
do iframe destinatário. O servidor gera metadata.pageId a partir do PageStore que executa publish; o pageId externo do evento permanece como destino do navegador. O controlador lê _subscription_metadata, independentemente dos campos de payload.
