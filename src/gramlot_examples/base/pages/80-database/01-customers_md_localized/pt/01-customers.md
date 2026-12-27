# Clientes em adaptadores de banco de dados

Procure por um cliente, selecione-o e verifique a localidade e o nome completo do estado. Reabra e limpe a seleção. Em dbComboBox, Enter mantém texto livre; setas ou cliques selecionam uma sugestão.

O host Asqueel passa `auxColumns='@state.name'` diretamente, sem uma aliasColumn de modelo. Asqueel retorna `_state_name`; `selected__state_name` escreve-o nos dados da página. Colunas auxiliares mostram o cliente e o estado com rótulos de modelo. A mesma página Python recebe o `state_name` projeção registrada de SQLAlchemy/Django de seus executores; esses provedores retêm sua junção externa nativa e anotação F.

A fonte tem 3.200 clientes. A cópia retém cada linha e suas 21 colunas físicas. Nenhuma política de exclusão lógica ou coluna física de nome de estado é adicionada. O provedor somente leitura retorna no máximo dez sugestões.
