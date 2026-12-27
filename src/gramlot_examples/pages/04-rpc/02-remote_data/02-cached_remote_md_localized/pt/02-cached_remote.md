# Armazenar fragmentos remotos

**Experimente:** Mude de Lamp para Spotlight e depois para Chair. Os dois primeiros compartilham uma categoria, portanto o contador de fragmento-montado permanece inalterado até Chair.

Revisitar **Remoto** com armazenamento em cache. Solicite o mesmo conteúdo novamente e observe o contador de fragmento-montado: você aprende como entradas inalteradas podem reutilizar o fragmento atual. O contador mede montagens, não chamadas de rede.

**Usa:** Vinculação de dados e Source remoto em cache. A regra de solicitação e a condição de prontidão `_if` são as do núcleo atual.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Reutilizar o último fragmento montado quando as entradas relevantes permanecerem as mesmas.

**Antes desta lição:** [b02 · Caminho de dados variável](../../02-binding/01-paths_and_updates/02-variable_datapath.md), [c12 · Remoto](01-remote.md).

## Leia a página

O cartão de produto usa o caminho de dados variável de b02. O fragmento depende de **categoria**, não do nome do produto: Lamp e Spotlight são ambos iluminação. `_onRemote` é executado após uma montagem bem-sucedida.

```python
rules.remote("rules", category="^.category", _cachedRemote=True, _onRemote=ON_REMOTE)
```

**Fragmentos montados** contam montagens bem-sucedidas, não solicitações enviadas. Uma solicitação com falha envia tráfego sem incrementá-lo, e uma solicitação ignorada por `_cachedRemote` não envia nenhum. Para verificar uma chamada HTTP ignorada, inspecione envelopes de Rede com `contentType: "source"` e `name: "rules"`; não conte bootstrap/main. Standalone usa mensagens de Worker.

Python constrói Source no servidor; seu equivalente JavaScript o constrói em Node/Bun ou em um Worker independente. Os métodos de Endpoint/fragmento são executados lá também; vinculações e qualquer Logic são executadas no navegador. Um Worker não é um servidor privado.

## Experimente e preveja o resultado

1. Aguarde as regras de iluminação de Lamp: Fragmentos montados = 1.
2. Escolha Spotlight: o nome do produto muda, as regras permanecem as mesmas, as montagens permanecem 1 e nenhuma chamada de regra adicional deve ser enviada.
3. Escolha Chair e aguarde: as montagens se tornam 2 e as regras de assento aparecem. Retorne a Lamp e aguarde: as montagens se tornam 3. Este é um cache de último resultado, não um dicionário retendo todas as categorias.

## Mude e verifique você mesmo

Remova apenas `_cachedRemote=True` da declaração, recarregue, aguarde Lamp e depois escolha Spotlight.

**Resposta:** as mesmas regras visíveis são solicitadas/montadas novamente e a contagem se torna 2. Restaure o atributo depois. Compare observações de transporte separadamente da contagem de montagem.

## O mesmo exemplo entre estágios

c12 declarou substituição reativa de Source. Aqui um `_cachedRemote=True` a declaração elimina a necessidade do código de página lembrar quais entradas produziram o fragmento atualmente exibido e decidir se chamar novamente. O contexto do produto pode mudar enquanto as entradas relevantes do fragmento permanecem iguais.

`_cachedRemote` compara o nome do método e o **snapshot TYTX dos parâmetros, capturado quando a solicitação é feita**, com a solicitação em voo; quando nenhuma está em voo, com o fragmento montado por último. Uma falha não substitui esse registro; um fragmento montado a partir do código com `gramlot.src.remoteSource` o faz. Mutar um Bag/objeto no local pode alterar o próximo snapshot mesmo que sua identidade de objeto permaneça a mesma. Reordenar chaves de objeto pode produzir um snapshot diferente e uma chamada extra; nenhuma normalização insensível à ordem é garantida.

## Prática avançada

Execute-os separadamente após o teste básico. Recarregue entre edições de fonte para que cada teste tenha um estado inicial conhecido.

1. **Atrasado A → B → A.** Deixe Lamp/lighting (A) terminar de montar. Respostas lentas no ambiente HTTP, escolha Chair/seating (B), depois Lamp antes de B terminar. Esperado: a solicitação em voo nunca é cancelada. A mudança de volta para Lamp não envia nada durante o voo: apenas marca o nó. Quando B responde, a marca descarta a resposta: as regras de assentos não são montadas e `_onRemote` não é executado. O nó então lê os dados atuais novamente e avalia `_cachedRemote` novamente. Lamp tem os mesmos parâmetros que o fragmento montado por último, portanto nenhuma solicitação é enviada. A página mantém as regras de iluminação e as montagens permanecem em 1. Observe as duas `rules` solicitações na rede: o contador sozinho não as mostra.
2. **Parâmetros mutáveis.** Adicione uma entrada com `value="^context.revision", default=1`e `context="=context"` à declaração remota. Após Lamp montar, altere a revisão para 2 e saia do campo, depois escolha Spotlight. Esperado: o `=` parâmetro sozinho não é um gatilho, mas a mudança de contexto subsequente lê o Bag modificado e envia uma nova chamada de regras. O método do fragmento já ignora campos de palavra-chave/objeto não utilizados; o texto visível permanece o mesmo e as montagens se tornam 2. Esta é uma comparação de snapshot, não uma comparação de objeto idêntico.

Para `_if`adicione uma caixa de seleção de dados booleana e `enabled="^enabled", _if="enabled"` à declaração em uma cópia separada. `_if` é uma condição de prontidão: após uma montagem, desabilitá-la não faz solicitação, não cancela nada e deixa o conteúdo como está; habilite-a para retomar. `_else` seria executado como código inline enquanto a condição for falsa. Teste a vida útil da requisição através da observação, não adicionando estado de rede ou cache à aplicação.

## Limites e próximo passo

`_onRemote` e código condicional requerem o perfil CSP inline. Um falso `_if` não faz requisição, não cancela nada e pode executar `_else`. Esta lição mantém o nome do método fixo: `remote("rules", category="^.category", ...)` varia a categoria enquanto sempre chama `rules`. O nome também pode ser um ponteiro como `remote("^method", ...)`: o método é então lido de Data e um leitor de Source não vê mais qual método executa. Um nome vazio ou nulo rejeita a requisição com um erro, então escreva `_if` para não fazer requisição enquanto nenhum método for escolhido. A semântica ao vivo de mutação de atributo Source permanece fora desta lição.

Continue com [c14 · Data remoto](03-data_remote.md). Veja também [guia de conteúdo remoto](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) explica o contrato completo.

**Dados de amostra:** `02-cached_remote_data.tytx` fornece o Bag inicial em Python e JavaScript. Padrões de interface inicializam o estado da UI; bindings tratam edições posteriores.

</details>
