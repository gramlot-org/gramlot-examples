# Campos de data

**Experimente:** Digite domani e saia do campo. Compare os formatos de data italiana longo e curto: representam a mesma data civil.

Digite uma data de calendário ou uma palavra como oggi ou domani. Dois campos compartilham uma data civil.

**Usos:** a coleção de entrada 0.3, labelbox, Data digitada, localidade de página e formatação de Gramlot. Nenhuma chamada de endpoint ou mecanismo de validação.

<details>
<summary>Mais detalhes</summary>

A localidade de página é `it-IT`. Foque em um campo para editar sua data curta; saia dele para ver seu `format`. Tente `18/10/2026`, `oggi` e `domani`. Palavras como `ieri`, `oggi` e `domani` são relativas a hoje no navegador, independentemente da data já no campo. Um `workdate="YYYY-MM-DD"` explícito pode ser usado quando uma aplicação deliberadamente precisa de um dia de referência diferente.

O valor de Data é um Python `date`, transportado como TYTX `D`; JavaScript a representa como uma Date em UTC meia-noite. Permanece uma data civil, independente do fuso horário da página. `31/02/2026` é inválido e não altera Data. Expressões de período são rejeitadas: este campo edita uma data completa. Limpar escreve null; Escape cancela o rascunho. O controle é primeiro um editor de texto; o calendário pop-up do primeiro campo é descrito abaixo.

Torne os campos somente leitura; experimente variantes de layout de rótulo em Configurações (⚙) no rodapé da galeria. Ambos os controles mantêm o contrato de labelbox compartilhado (`lbl_` e `box_`). Os cartões ficam dentro de 24rem.

**Dados de exemplo:** `01-date_textbox_data.tytx` fornece o Bag inicial em Python e JavaScript. Padrões de interface inicializam estado de UI; bindings lidam com edições posteriores.

</details>

O primeiro campo também abre um calendário (Alt+Down ou seu botão). O segundo usa `calendar=False` para manter apenas edição de texto. Veja **Calendário de data** para a visualização independente e binding compartilhado.
