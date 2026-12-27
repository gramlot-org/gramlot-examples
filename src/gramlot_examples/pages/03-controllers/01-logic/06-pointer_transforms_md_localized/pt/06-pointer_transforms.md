# Expressões de ligação

**Experimente isto:** Altere o número e compare sua largura CSS e texto formatado. A apresentação muda; o número armazenado mantém seu tipo.

Redimensione uma barra, ative um campo e exiba um valor. Os mesmos dados digitados acionam os três: você aprende quando produzir texto e quando manter um booleano ou número.

**Usos:** Source, Data, apontadores de atributo e o formatador de página. Sem Web Components ou chamadas de endpoint. Lições anteriores mantêm seu escopo de liberação.

**Experimente:** Digite 80 em Width, depois limpe. Ative Draft para editar Name. Altere Amount e compare o texto exibido com o título mostrado ao passar o mouse.

<details>
<summary>Mais detalhes</summary>

## Um valor, um template

Um número se torna texto CSS com um template após o apontador:

```python
main_content.div(width="^.width:{}px")
```

Leia `.width`, depois substitua `{}` no texto após `:`. Um número Data 38 se torna a string CSS `38px`; Data ainda contém 38. Ordinário `${...}` o texto é literal: `width="${pixels}px"` definiria exatamente essa string e não leria nada. Para usar outro atributo do mesmo nó, escreva seu nome em um slot após o `:`, como [c16 · Projeção de atributo](../03-events/03-attribute_projection.md) mostra.

## Uma expressão mantém seu tipo de resultado

```python
state.textbox(lbl="Name", id="name-input", value="^.name", readonly="^.draft:=!{}")
```

Após `:=` vem uma expressão JavaScript. Se Draft for false, `!{}` é true: Name é somente leitura. Com Draft true, fica editável. `:!{}` criaria texto em vez disso, o que não é o resultado booleano pretendido.

Mantenha `value` como um apontador simples: transformações de sufixo não são permitidas no valor do widget. Elas não definem como converter texto editado de volta para Data.

## Formato primeiro, máscara segundo

Para o conteúdo de um parágrafo, atributos ordinários são a escolha mais clara:

```python
main_content.p("^.amount", format="0.00", mask="Total: {} €")
```

`format` produz o texto numérico usando a localidade da página; `mask` envolve esse texto. Esta página declara `locale = "it-IT"`, portanto 1234.5 é exibido como `Total: 1234,50 €`.

Para um atributo como uma dica de ferramenta, use o mesmo formatador dentro de uma expressão:

```python
main_content.p("Amount tooltip", title="^.amount:=_F({}, {pattern: '0.00', mask: '{} €'})")
```

O primeiro `{}` passa a quantidade digitada. O `'{} €'` citado é a máscara passada para `_F`; não é outro espaço reservado de apontador. `_F` chama o `gramlot.format` desta página e não cria uma função global.

## Valores vazios

Um slot de template ordinário requer um valor não vazio. Null ou uma string vazia torna o template inteiro null; o destino aplica seu comportamento null usual. `0` e `False` são valores válidos. Use `{?}` para permitir uma string vazia explicitamente, por exemplo `title="^.name:Customer: {?}"`. Ainda não admite null.

As expressões recebem valores digitados, incluindo null. O `mask` independente envolve texto formatado; `gramlot.format(None)` retorna texto vazio sem aplicar a máscara.

**Exercício:** alterar apenas `readonly="^.draft:=!{}"` para `readonly="^.draft"`. **Resultado:** a caixa de seleção agora tem o efeito oposto; a vinculação de nome não muda.

**Dados de amostra:** `06-pointer_transforms_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões da interface inicializam o estado da IU; as vinculações lidam com edições posteriores.

</details>
