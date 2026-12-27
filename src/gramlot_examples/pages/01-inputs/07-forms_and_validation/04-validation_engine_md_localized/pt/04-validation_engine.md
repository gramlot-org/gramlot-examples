# Regras de validação

**Experimente:** Experimente um nome vazio, quantidade 11 e um email malformado. Compare rascunhos com Dados Aceitos, depois torne o aviso de email bloqueador e tente novamente.

Um groupBox rotulado contém quatro blocos focados, cada um com seu próprio formlet. Eles compartilham o mesmo `profile` Bag de Dados. Experimente valores obrigatórios, comprimento, normalização, regras condicionais, avisos e validação assíncrona. O ícone de cópia do grupo copia o `profile` Bag aceito como TYTX; seu menu também oferece JSON. Rascunhos inválidos não são copiados. O painel de Dados aceitos expansível mostra o que realmente mudou.

**Usa:** validação de entrada compartilhada, condições de Source, Lógica nomeada e RPC tipado. O endpoint também é executado no Worker sem servidor. Nenhum banco de dados ou serviço de salvamento de formulário.

<details><summary>Mais detalhes</summary>

```python
group = main_content.groupBox(datapath="profile", copy=True, lbl="Profile")
fields = group.formlet(lbl_position="L")
fields.textbox(value="^.code", validate_case="upper", validate_regex="(?:^[A-Z]{2,6}$)")
fields.textbox(value="^.email", validate_email=True, validate_email_iswarning="^.strict:=!{}")
fields.textbox(value="^.nickname", validate_call="checkNickname")
fields.textbox(value="^.remote_name", validate_remote="check_name")
```

Limpe Name ou Appointment para testar valores obrigatórios. Escreva mais de 40 caracteres em Notes. Delivery aceita uma escolha listada e não pode estar vazio. O groupBox declara `datapath="profile"` uma vez; seu formlet herda e os campos usam `^.field` apontadores relativos. O formlet alinha automaticamente os rótulos à esquerda sem larguras de rótulo fixas.

Experimente `abc` no Code: o valor aceito se torna `ABC`. Limpe o fallback: se torna Guest. Quantity rejeita valores fora de 0–10. Um email malformado é aceito com um aviso a menos que a chave bloqueadora esteja ligada. A condição de comprimento lê o `validate_enabled` parâmetro resolvido como `enabled`.

O callback local reserva `admin`. O endpoint reserva `taken` e normaliza nomes aceitos para maiúsculas. Ele retorna um resultado de validação; não escreve Data. Enquanto uma solicitação está pendente, Data retém seu último valor. Editando novamente, alterando as regras ou removendo o campo torna a resposta antiga obsoleta. Timeout e erros de transporte rejeitam o candidato.

`validate_onAccept` é executado após a escrita de Data. `validate_onReject` vê o candidato rejeitado enquanto Data ainda contém seu valor anterior. Lógica Nomeada recebe `(node, {value, result, validations, userChange, ...parameters})`; pequenas condições/corpos inline devem originar-se de Source ativada. A sintaxe completa é documentada no guia do componente principal.

**Dados de amostra:** `04-validation_engine_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; bindings lidam com edições posteriores.

</details>

## Compare as variantes

| Bloco | O que mudar | O que observar |
| --- | --- | --- |
| Obrigatório e intervalos | Limpe Name ou Date; insira quantidade 11; escreva uma nota longa | Limites obrigatórios, de comprimento e de valor tipado |
| Normalização | Insira `abc`; limpe o fallback | `ABC` e `Guest` tornar-se os valores aceitos |
| Avisos e condições | Altere ambos os switches e tente novamente os campos | O mesmo candidato pode avisar ou falhar conforme os Dados |
| Callbacks e remoto | Tentar `admin` e `taken`, então nomes válidos | Callbacks locais e uma verificação de servidor pendente |

`main` compõe estes blocos. Cada método mostra apenas essa família de declarações;
`accepted_values` exibe seus resultados compartilhados. Estas são validações de campo fora de uma sessão de formulário; a lição do estado do Form mostra rascunhos, erros e salvamento de propriedade do Form.
