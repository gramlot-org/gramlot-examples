# Texto e links

**Tente isto:** Siga o link local e compare ênfase, texto entre aspas e a amostra de código. O literal <tag> permanece como texto em vez de se tornar um elemento HTML.

Parágrafos, ênfase e links em uma página. Você aprende como combinar texto e elementos, mantendo o texto comum seguro para exibição.

**Usa:** Source e HTML/SVG nativo. Sem vinculação de dados.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Compor texto misto e links preservando texto literal.

**Antes desta lição:** [e01 · Hello World](01-hello_world.md). 

## Leia a página

O parágrafo tem texto e `strong`, `em`, `span` e `a` filhos. O `pre().code(...)` par apresenta código como texto. Um link de fragmento usa o HTML `id`, não um rótulo Source.

```python
main_content.h3("A local destination", id="destination")
main_content.a("Jump back to the heading", href="#destination")
```

Python constrói Source no servidor; seu equivalente JavaScript o constrói em Node/Bun ou em um Worker independente. Vinculações, ações e qualquer Lógica são executadas no navegador; strings Python contendo JavaScript não são executadas pelo Python.

## Tente e preveja o resultado

1. Encontre o literal `<tag>` texto: ele é exibido, não transformado em um elemento.
2. Ative "Voltar ao cabeçalho": o navegador se move para "Um destino local". O link de padrões abre uma página externa em separado.

## Altere e verifique a si mesmo

Adicione `main_content.h3("More", id="more")` e `main_content.a("Read more", href="#more")`.

**Responda:** o novo link pula para o novo cabeçalho. Alterar apenas `href` para `#missing` não cria um destino: os dois nomes devem corresponder.

## Limites e próximo passo

O link externo precisa de uma conexão de rede. Links locais são navegação nativa do navegador, não um roteador Gramlot ou uma solicitação de Source remoto.

Continue com [e03 · Lists](03-lists.md). A [referência de autoria](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explica o contrato completo.

</details>
