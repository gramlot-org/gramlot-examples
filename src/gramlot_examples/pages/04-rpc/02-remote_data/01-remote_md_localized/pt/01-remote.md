# Carregar um fragmento de Source remoto

**Experimente:** Escolha Lâmpada, Mesa ou Cadeira. O servidor constrói o fragmento de detalhes selecionado; a página substitui apenas essa seção.

Uma escolha carrega um fragmento de página construído pelo host. Você aprende quando solicitar estrutura com `remote` em vez de um valor com `dataRpc`. O método de fragmento permanece fixo; seus parâmetros podem mudar.

**Usa:** Data binding e Source remoto declarativo.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Escolha substituição de Source quando o servidor possui a estrutura de conteúdo.

**Antes desta lição:** [c09 · Endpoint](../01-server_calls/01-endpoint.md), [c11 · Chamar ao clicar](../01-server_calls/03-call_on_click.md).

## Leia a página

O `filteringSelect` escreve `.record_id`. `remote` pertence ao elemento details, e seu parâmetro prefixado segue esse valor. Python `@source` / JS `Page.registerSource('details')` declara um método de fragmento que popula uma raiz.

```python
details = pane.section("Waiting for the server", class_="card stack", id="details")
details.remote("details", record_id="^.record_id")
```

O fragmento contém um título e parágrafo padrão. Ele substitui o **conteúdo**, não a seção contida. O conteúdo anterior permanece enquanto uma substituição está pendente.

Python constrói Source no servidor; seu equivalente JavaScript constrói no Node/Bun ou em um Worker independente. Métodos Endpoint/fragmento são executados lá também; bindings e qualquer Logic são executados no navegador. Um Worker não é um servidor privado.

## Experimente e preveja o resultado

1. Após a primeira resposta, espere Lâmpada e "3 em estoque".
2. Escolha Cadeira: espere Cadeira e "12 em estoque". Escolha Mesa: espere "0 em estoque".
3. No HTTP inspecione `contentType: "source"`, `name: "details"`; nenhum código de busca de aplicação ou inserção no DOM está presente.

## Mude e verifique você mesmo

Mude o estoque da Cadeira em `RECORDS` de 12 para 7 e recarregue, depois selecione Cadeira.

**Resposta:** o fragmento retornado diz "7 em estoque". Alterar a constante de origem requer recarregamento do host; não é um banco de dados compartilhado editável.

## O mesmo exemplo entre estágios

Na 0.2.14, `dataRpc` trouxe um valor para uma exibição predeclarada. Na 0.2.16, `remote` pode pedir à Page que construa o conteúdo dessa exibição. Remove coordenação explícita de solicitação/montagem de fragmento do código da página. Não é automaticamente mais curto para todos os problemas: mantenha `dataRpc` para um valor quando o cliente já possui a estrutura.

## Prática avançada

Após o teste básico, selecione um registro inválido editando o valor de uma opção em seu **arquivo de origem** e recarregar. Primeiro monte um registro válido, então escolha o inválido. Espere que o conteúdo anterior permaneça e uma falha no console. Restaure a opção em seguida. Não invente um callback de erro no remoto. O nome do método é fixo aqui; se viesse de Data, um nome vazio ou nulo rejeitaria a solicitação com um erro, e `_if` (por exemplo `_if="record_id"`) é como uma página não faz nenhuma solicitação enquanto nada é escolhido.

Para fragmentos aninhados, o método proprietário pode declarar outro `.remote(...)` na Source retornada. Cada fragmento tem seu próprio tempo de vida; esta página não pretende ser um exercício completo de fragmentos aninhados.

## Limites e próximo passo

Um fragmento é Source tipada, não um endpoint que retorna texto HTML. Uma solicitação está em andamento para o elemento e sua resposta sempre é montada: a primeira alteração durante o andamento espera com seus parâmetros e é enviada quando a resposta chega, e alterações posteriores não fazem nada enquanto se aguarda. Uma resposta lenta pode deixar o conteúdo uma escolha atrás da seleção até a próxima resposta. Remover o elemento proprietário cancela sua solicitação. Uma falha retém conteúdo já montado e é relatada ao console; remoto não tem `_onError` callback.

Continue com [c13 · Remoto em cache](02-cached_remote.md). Veja também [guia de conteúdo remoto](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) explica o contrato completo.

**Dados de amostra:** `01-remote_data.tytx` fornece a Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; as ligações de dados manipulam edições posteriores.

</details>
