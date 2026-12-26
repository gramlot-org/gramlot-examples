# Use expressões inline curtas

**Teste isto:** Edite o nome e a pontuação. Expressões curtas atualizam a saudação e a mensagem de aprovação/reprovação diretamente a partir dos outros atributos do seu nó.

Pequenas expressões calculam o que um elemento exibe diretamente a partir das suas entradas. Você aprende como formatar um resultado local sem adicionar outro campo de Data calculado.

**Usos:** Vinculação de dados e expressões inline.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Calcule um valor de exibição local sem armazenar outro campo de Data derivado.

**Antes desta lição:** [c01 · Fórmula](01-formula.md), [c03 · Lógica nomeada](03-named_logic.md).

## Leia a página

`==` inicia uma expressão do navegador. Seus nomes vêm de outros atributos no mesmo nó Source: `first="^.first"`, `last="^.last"`; ou `score="^.score"`.

```python
result.h2("==first + ' ' + last", first="^.first", last="^.last", id="full-name")
```

O veredicto usa score para texto, classe e título; a barra SVG usa score × 3 para largura. O `action` define `.started` após `disabled` torna-se falso.

Python constrói Source no servidor; seu equivalente JavaScript constrói no Node/Bun ou em um Worker independente. Vinculações, ações e qualquer Logic são executadas no navegador; strings Python contendo JavaScript não são executadas por Python.

## Teste e preveja o resultado

1. Espere Ada Lovelace, pontuação 40, “Ainda não“, largura da barra 120 e Iniciar desabilitado.
2. Mova a pontuação para 60: veredicto fica Aprovado e largura fica 180.
3. Aceite as regras, em seguida Iniciar: o texto Iniciado aparece.

## Mude e verifique você mesmo

Preveja o resultado exatamente em pontuação 50, depois teste.

**Resposta:** Aprovado e largura 150, porque a condição usa `>= 50`. Mudando para `> 50` muda esse limite, não o mecanismo de vinculação.

## O mesmo exemplo em diferentes etapas

Para um valor usado apenas por um exibidor, compare um `.full_name` dataFormula mais um `^.full_name` heading com o `==` heading acima: remove o destino e provedor extras. Ambos são escolhas 0.2.0. Mantenha uma fórmula nomeada/compartilhada quando o resultado é necessário em outro lugar; menos linhas não é o único critério.

## Limites e próximo passo

Expressões/scripts inline requerem o perfil CSP permitido e não são código carregado de Data. Não ensine macros SET obsoletos. Uma expressão não pode usar outro `==` atributo como dependência calculada; use uma fórmula Data quando vários nós precisarem de um resultado.

Para templates de atributo, compare [c16 · Projeção de atributo](../03-events/03-attribute_projection.md): o slot `{name}` após o `:` de um pointer lê um atributo irmão declarado, e text ordinary `${name}` fica literal. Nenhum permite cadeias de `==` atributos.

Continue com [c05 · Métodos de nó](05-node_methods.md). Veja também [guia de vinculação de dados](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) explica o contrato completo.

**Dados de exemplo:** `04-inline_expressions_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da IU; as vinculações lidam com edições posteriores.

</details>
