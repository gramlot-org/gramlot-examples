# Campos numéricos

**Teste isto:** Digite um decimal, depois tente texto inválido e saia do campo. Compare o rascunho editável com o valor numérico aceito e sua cópia formatada.

Teste um decimal com vírgula, um inteiro e um Decimal exato. Texto inválido permanece no campo sem alterar Data.

**Usa:** a coleção de entrada 0.3, caixa de rótulo, Data digitada, localidade de página e formatação Gramlot. Sem chamadas de endpoint ou mecanismo de validação.

<details>
<summary>Mais detalhes</summary>

A localidade da página é `it-IT`: digite `38,25`, sem separadores de milhares. O montante aceita 0–100; o campo inteiro rejeita frações. `dtype="N"` mantém um Decimal, incluindo dígitos além do intervalo de inteiro seguro do JavaScript. `format="0.00"` controla a exibição, não a precisão armazenada. O campo Decimal Exato começa em `9007199254740993.25`, e o valor armazenado mantém cada dígito: em Python o valor inicial é um `Decimal`; JavaScript faz o mesmo valor com `createDecimal`, importado de `@gramlot/gramlot/page`.

Teste `38x`: permanece visível com um erro enquanto o valor anterior de Data permanece intacto. Limpe um campo para escrever null. Digitar ou sair do campo confirma um rascunho válido; Escape restaura o último valor aceito. Com edição em tempo real, cada entrada válida completa atualiza Data. Entrada parcial ou inválida nunca escreve um valor de substituição.

Torne os campos somente leitura; tente variantes de layout de rótulo em Configurações (⚙) no rodapé da galeria. Todos os campos numéricos mantêm o contrato de caixa de rótulo compartilhada (`lbl_` e `box_`). Os cartões ficam dentro de 24rem.

**Dados de exemplo:** `03-number_textbox_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; as vinculações lidam com edições posteriores.

</details>
