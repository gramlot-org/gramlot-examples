# Editar dados compartilhados com campos nativos

**Teste isto:** Edite um campo e depois saia. Compare os dados aceitos abaixo; ative a edição ao vivo para ver atualizações enquanto digita.

Um formulário exibe os dados escritos por cada controle. Mude **ao vivo** ligado e desligado: você aprende quando a digitação atualiza dados e se cada controle escreve texto, um número ou uma lista.

**Usa:** Source, Data, ponteiros e vinculação nativa. Sem chamadas de endpoint.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Observe quando um controle escreve dados e qual tipo escreve.

**Antes desta lição:** [e06 · Formulários](../../00-html_svg/02-native_controls/01-forms.md), [b01 · Ponteiros](../01-paths_and_updates/01-pointers.md).

## Leia a página

Text e textarea escrevem strings; number/range escrevem números ou null para um valor vazio; datas mantêm sua representação de string. Single select escreve um valor, multiple select uma lista. O checkbox controla `live` para os outros campos.

```python
form.input(type=kind, value=f"^.{key}", live="^.live", id=key)
```

Os valores do lado direito leem esses mesmos caminhos. Não há manipulador de input-scraping de aplicativo.

Python constrói Source no servidor; sua contraparte JavaScript o constrói em Node/Bun ou em um Worker independente. Bindings, ações e qualquer Logic executam no navegador; strings Python contendo JavaScript não são executadas por Python.

## Teste e preveja o resultado

1. Com live desmarcado, digite em Text sem sair: a exibição Data permanece “Edit me“. Saia do campo: ele se atualiza.
2. Marque live e digite novamente: a exibição segue cada evento de entrada.
3. Escolha tamanho L e mude Topics: o Data armazena um valor e uma lista respectivamente.

## Mude e verifique você mesmo

Limpe Number com live ativado e depois digite 7.

**Resposta:** o controle vazio escreve null (sua exibição está vazia), depois numérico 7. Ele não escreve as strings `"null"` ou `"7"`. Uma data ainda é uma string de data; editar não a transforma em um datetime Python.

## O mesmo exemplo em diferentes estágios

Em e06 o navegador edita apenas valores de controle nativos. Aqui `value="^.text"` mais o companheiro de dados de exemplo substitui o valor literal e conecta a edição ao estado da aplicação. A exibição espelhada precisa apenas de outro ponteiro; nenhuma rotina de cópia por controle é introduzida.

## Limites e próximo passo

Use `change`/deixar o campo para o teste não-ao vivo; não confie em Enter ter comportamento idêntico em cada controle nativo. A validação do navegador e a apresentação de seletor variam.

Continue com [b05 · Checkbox e radio](02-checkbox_radio.md). O [guia de vinculação de dados](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) explica o contrato completo.

**Dados de exemplo:** `01-native_editing_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões da Interface inicializam o estado da UI; as vinculações tratam edições posteriores.

</details>
