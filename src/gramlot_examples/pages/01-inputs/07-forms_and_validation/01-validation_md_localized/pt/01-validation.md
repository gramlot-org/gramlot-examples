# Valores obrigatórios e comprimento

**Experimente:** Digite um nome de um caractere e deixe o campo. O rascunho inválido permanece visível enquanto o valor aceito abaixo permanece inalterado; corrija-o para dois ou mais caracteres.

Tente um nome ausente, curto ou longo. Você aprende a diferença entre o rascunho visível em um campo e o último valor aceito em Data.

**Usos:** da coleção de entrada 0.3, validação compartilhada, caixa de rótulo e vinculações de Data. Nenhum serviço de formulário/salvamento, callbacks ou validadores remotos.

<details>
<summary>Mais detalhes</summary>

```python
fields.textbox(value="^name", lbl="Name", validate_notnull=True,
               validate_len="2:8", validate_len_error="Use 2 to 8 characters.")
```

Digite `A`; em seguida, deixe o campo: a mensagem aparece, enquanto o nome aceito permanece `Ada`. Tente mais de oito caracteres: nada é truncado. Digite `Grace` e deixe o campo: ambas as visualizações de Data são atualizadas e a mensagem desaparece. Limpe o campo: a mensagem obrigatória aparece e Data permanece `Grace`.

Ativar **Validar durante a digitação** para usar `live=True`. As mesmas regras agora funcionam em cada edição, após a composição do IME estar concluída. Caso contrário, campos de texto validam em seus eventos de mudança/desfoque normais; editores de número/data/hora digitados também confirmam ao pressionar Enter.

`validate_notnull` rejeita null e a string vazia. Zero e false são valores. `validate_len="2:8"` aceita caracteres 2–8, `"2:"` define apenas um mínimo, `":20"` apenas um máximo, e `"4"` requer um comprimento exato. O comprimento conta unidades de string JavaScript, como no PoC existente; não é um contador de grafemas. Texto vazio opcional passa na regra de comprimento, como a nota demonstra. Nenhum recorte ou normalização é adicionado.

As mensagens de erro podem ser personalizadas com `validate_notnull_error` e `validate_len_error`; elas são marcadas como strings localizáveis para o futuro serviço de localização. Regras e mensagens podem seguir indicadores de Data. A próxima edição usa as regras atuais. Alterar um rótulo não descarta um rascunho inválido; um valor externo de Data diferente o substitui. A validação não filtra gravações executadas diretamente pela lógica da aplicação.

A mensagem compartilhada também orienta ARIA e validade personalizada nativa. Gramlot permanece o proprietário da regra; `maxlength` não é imposto porque isso evitaria que o rascunho inválido fosse inserido e inspecionado. Quantidade obrigatória demonstra que limpar um editor digitado é rejeitado enquanto zero é aceito.

**Dados de amostra:** `01-validation_data.tytx` fornece o Bag inicial em Python e JavaScript. Padrões de interface inicializam o estado da IU; vinculações lidam com edições posteriores.

</details>

Um campo inválido mantém um fundo vermelho pálido. Sua mensagem flutua sem mover os outros campos, depois desaparece após cerca de dois segundos (sem animação com movimento reduzido). Foque ou passe o mouse sobre o campo para lê-la novamente; Escape a descarta. O erro e o último valor de Data aceito permanecem até serem corrigidos.
