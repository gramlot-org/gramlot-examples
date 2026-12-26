# Campos de senha

**Tente isto:** Digite uma senha fictícia em um campo. O outro acompanha enquanto ambos ocultam o texto; este é um exemplo de binding, não um formulário de entrada.

Dois campos de senha compartilham um valor de exemplo. O navegador mascara os caracteres; alterar qualquer campo atualiza o outro.

**Usa:** a coleção 0.3 input, labelbox compartilhada, Source, Data e bindings. Sem chamadas de endpoint, armazenamento ou mecanismo de validação.

<details>
<summary>Mais detalhes</summary>

`passwordbox` envolve uma entrada de senha nativa. O mascaramento altera sua exibição, não o valor em Data: esta lição usa um exemplo, e o inspector pode lê-lo. Tem o mesmo comportamento de string, edição em tempo real e labelbox que `textbox`.

Todos os controles usam `lbl`, `lbl_position` (TL por padrão; um apontador faz com que siga Data) e o `lbl_`/`box_` prefixos de estilo compartilhados. Desative os controles para comparar seu comportamento comum. As variantes de layout de rótulo estão em Configurações (⚙) no rodapé da galeria.

**Dados de exemplo:** `03-passwordbox_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões da interface inicializam o estado da UI; os bindings lidam com edições posteriores.

</details>
