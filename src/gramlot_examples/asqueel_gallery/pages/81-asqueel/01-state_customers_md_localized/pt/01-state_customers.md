# Estado e cliente

Altere o Estado após escolher um Cliente. Uma condição rígida retém a seleção anterior com um erro; uma condição fraca é uma preferência. Os parâmetros são data bindings reativos. Alterne o rótulo de Estado entre Nome completo e Código: caption_field atualiza o rótulo mantendo a chave selecionada.

**Texto livre ou cliente** é um `dbComboBox`: seu valor é o próprio texto. Enter mantém o texto livre; setas ou um clique escolhem uma sugestão da mesma tabela de clientes, e `selected_suburb` copia a localidade desse cliente para Data.

O host fornece um serviço de seletor Asqueel somente leitura para o banco de dados PostgreSQL da Invoice. Os dois `dbSelect` controles e o `dbComboBox` chamam o mesmo `dbSelect` endpoint. Seus valores selecionados e legendas pertencem ao `selection` ramo Data desta página.
