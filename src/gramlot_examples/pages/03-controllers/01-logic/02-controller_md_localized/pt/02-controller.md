# Controladores de dados

**Experimente isto:** Altere o nome, envie uma solicitação e experimente a entrada atrasada. Cada seção mostra uma razão diferente para um controlador ser executado; os contadores tornam esses gatilhos visíveis.

Um controlador reage a mudanças de dados e escreve outros valores. Você aprende quando usar um controlador para uma ação em vez de uma fórmula para um resultado. Seu filtro de caminho distingue onde uma mudança ocorreu, não quem a fez.

**Usos:** Vinculação de dados e controladores locais.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Escolha um controlador para um efeito e identifique seu gatilho.

**Antes desta lição:** [c01 · Fórmula](01-formula.md).

## Leia a página

Um `dataController` executa código para efeitos. No código embutido, `this` é seu nó Source; `this.SET` escreve dados relativos. O primeiro controlador escreve `.invalid`, cujo ponteiro controla o aviso.

```python
check.dataController("this.SET('.invalid', !name.trim())", name="^.name", _init=True)
```

O botão de solicitação dispara um caminho de dados, não uma solicitação HTTP. O controlador de busca aguarda 400 ms após a última edição. O relógio é executado em `_onStart` e se repete a cada `_timing` segundos; 0 desabilita a repetição.

Python constrói Source no servidor; sua contrapartida JavaScript a constrói no Node/Bun ou em um Worker independente. Vinculações, ações e qualquer lógica são executadas no navegador; strings Python contendo JavaScript não são executadas por Python.

## Tente e preveja o resultado

1. Limpar nome: o aviso aparece; digite Ada: ele desaparece.
2. Pressione Enviar uma solicitação duas vezes: o contador local se torna 2, sem uma chamada do servidor.
3. Digite uma busca rapidamente e pause: «Buscando por…» aparece após o debounce. Defina intervalo como 0: os ticks periódicos subsequentes param.

## Altere e verifique-se

Altere `_delay=400` para `_delay=800`, recarregue e digite outra consulta.

**Resposta:** o último texto aparece após aproximadamente 800 ms de silêncio, uma vez; nenhum serviço de busca real é contatado. O tempo é aproximado pelo agendamento do navegador, não um relógio de precisão.

## O mesmo exemplo em fases

e13 usa o mesmo `_timing` em um controlador para mover um círculo SVG através de atributos Source. Para um efeito de controlador repetido, o provedor possui limpeza de temporizador, portanto os autores da página não têm identificador de temporizador e nenhum `clearInterval`. Aqui o controlador escreve dados; o controlador de e13 escreve atributos Source.

## Avançado: filtrar o caminho alterado (0.2.0)

A seção opcional usa lógica nomeada de `02-controller.js`. Dois controladores observam `.filter.name`e dois observam a Bag `.filter.address`; cada par difere apenas em `_userChanges`. Comece com um recarregamento: todos os contadores são zero.

1. Edite o nome rastreado e deixe o campo: name_exact/name_all tornar-se 1/1.
2. Pressione SET o nome: ambos se tornam 2/2. Escritas programáticas no caminho exato também se qualificam.
3. Substitua o Bag contido: name_all se torna 3 e address_all se torna 1, enquanto os contadores exatos permanecem 2 e 0.
4. Altere o filho do endereço: address_all se torna 2; address_exact permanece 0 porque `.filter.address.city` fica abaixo do observado `.filter.address`.

Exercício: altere `_userChanges=True` para False em um observador exato, recarregue e repita. **Resposta:** esse observador agora aceita eventos de container/filho como seu observador não filtrado pareado faz. O sinalizador não é um detector humano-versus-código. O Bag de Dados usado para substituição ainda é Data ordinário, não um armazenamento de estado paralelo.

## Limites e próximo passo

`requests` nesta página conta eventos locais acionados. O `_userChanges` contadores avançados são separados de `requests`: eles filtram mudanças de caminho exato, incluindo escritas programáticas, não identidade humana versus código.

Continue com [c03 · Lógica nomeada](03-named_logic.md). Veja também [guia de vinculação de dados](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) explica o contrato completo.

**Dados de amostra:** `02-controller_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da IU; as vinculações lidam com edições posteriores.

</details>
