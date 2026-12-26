# Combinar texto livre e sugestões

**Experimente isto:** Escolha uma cidade sugerida e depois digite uma cidade fora da lista. Ambas são aceitas: as sugestões auxiliam o texto livre em vez de restringi-lo.

Escolha uma cidade sugerida ou digite uma diferente. Dois campos compartilham o mesmo texto; as sugestões não restringem o que você pode escrever.

**Utiliza:** a coleção de entrada 0.3, labelbox, e vinculações Source e Data. Sem endpoints ou mecanismo de validação.

<details>
<summary>Mais detalhes</summary>

Digite `Pa` e escolha **Paris** nas sugestões. Depois digite uma cidade ausente da lista e pressione Enter ou saia do campo: o novo texto é aceito e aparece em ambos os controles.

```python
fields.comboBox(value="^choice", values="Rome,Paris,Berlin", lbl="City")
```

`comboBox` armazena o texto, incluindo a legenda de uma sugestão escolhida. Compare com **Seleção com filtro**, que aceita apenas escolhas listadas e armazena seus códigos. Se `values` contiver `code:Caption` pares, comboBox ainda armazena a legenda, não o código.

A seta abre todas as sugestões. Setas para cima/baixo movem o destaque; Enter ou um clique o escolhem. Escape cancela um rascunho não confirmado. Texto vazio escreve uma string vazia; um null inicial intacto permanece null. `live=True` ativa atualizações de texto durante a digitação, através da mesma vinculação e tratamento de IME que textbox.

`values`, `lbl_position` e readonly podem seguir ponteiros de Data. Alterar o rótulo preserva a entrada e o cursor. Cards e campos permanecem compactos, usando o contrato de estilo compartilhado `lbl_` e `box_` para definir os estilos.

**Dados de exemplo:** `05-combo_box_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da IU; as vinculações lidam com edições posteriores.

</details>
