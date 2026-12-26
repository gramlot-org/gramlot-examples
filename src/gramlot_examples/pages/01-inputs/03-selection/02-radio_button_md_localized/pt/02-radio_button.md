# Botões de rádio individuais

**Experimente:** Selecione Padrão, Expresso e Retirada em sequência. Seus booleanos são exclusivos dentro de um grupo; a escolha independente pertence a outro grupo.

Cada rádio vincula seu próprio booleano. Um grupo compartilhado torna as escolhas exclusivas; um grupo separado permanece independente.

**Usa:** a coleção de entrada 0.3, caixa de rótulo compartilhada, Source, Data e vinculações. Sem chamadas de endpoint, armazenamentos ou mecanismo de validação.

<details>
<summary>Mais detalhes</summary>

`radioButton` usa um booleano por controle; `group` nomeia o grupo exclusivo dentro do formulário Source atual (ou página). Selecionar Expresso escreve `express=True` e limpa o par selecionado. Use teclas de seta entre as escolhas ou clique nos títulos. Compare com w03: `radioButtonText` armazena um código selecionado. Estes são dois contratos de valor diferentes.

Todos os controles usam `lbl`, `lbl_position` (TL por padrão; um ponteiro faz seguir Data) e o `lbl_`/`box_` prefixos de estilo compartilhados. Desabilite os controles para comparar seu comportamento comum. As variantes de layout de rótulo estão em Configurações (⚙) no rodapé da galeria.

**Dados de exemplo:** `02-radio_button_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões da interface inicializam o estado da UI; as vinculações lidam com edições posteriores.

</details>
