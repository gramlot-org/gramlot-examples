# Campos de hora

**Experimente:** Altere as horas e minutos e saia do campo. Compare a segunda visualização; o valor armazenado é uma hora civil, não um timestamp.

Edite uma hora civil com horas, minutos e segundos opcionais. Os dois campos mantêm o mesmo valor digitado.

**Usos:** a coleção de entrada 0.3, labelbox, dados digitados, localidade da página e formatação Gramlot. Nenhuma chamada de endpoint ou mecanismo de validação.

<details>
<summary>Mais detalhes</summary>

Tipo `14:35`, `14:35:20` ou `14:35:20.125`. A edição usa o relógio de 24 horas; a exibição usa a localidade da página e `format` (`short` ou `medium`). Uma exibição curta pode ocultar segundos, mas não os remove dos dados. Foque o campo para ver a hora completa novamente.

Python começa com `datetime.time`; TYTX `H` contém uma hora civil, representada em JavaScript em 1970-01-01 UTC. Nenhuma mudança de fuso horário é aplicada. Meia-noite é um valor válido; um campo vazio escreve null. `25:00` permanece como um rascunho inválido sem sobrescrever os dados. Pressione Enter ou saia do campo para confirmar; Escape cancela. Precisão de milissegundos é suportada; este editor não fornece um popup de seletor de hora.

Torne os campos somente leitura; tente variantes de layout de rótulo em Configurações (⚙) no rodapé da galeria. Ambos os controles mantêm o contrato compartilhado de labelbox (`lbl_` e `box_`). Os cartões permanecem dentro de 24rem.

**Dados de exemplo:** `02-time_textbox_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da IU; as vinculações de dados lidam com edições posteriores.

</details>
