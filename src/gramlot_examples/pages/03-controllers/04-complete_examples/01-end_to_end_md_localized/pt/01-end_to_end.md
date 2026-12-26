# Página conectada

**Tente isto:** Altere a quantidade e opções, depois solicite um orçamento. O total local segue as edições imediatamente; o último orçamento do servidor permanece visível até a próxima solicitação bem-sucedida.

Um pequeno formulário de pedido combina campos, um total e uma visualização SVG. Comece com o **0.2.0 local part**, onde vinculações e controladores atualizam a página.

Depois de **Endpoint** e **Call on click**, retorne para a **0.2.14 quote section**. Ele envia as mesmas entradas apenas quando você solicita um orçamento; uma solicitação com falha mantém o orçamento anterior.

**Usa:** Local binding and controllers primeiro; endpoint calls com `dataRpc` depois. O layout do módulo é do 0.2.5. Sem persistência de pedidos.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Explique a página local primeiro, depois revisit as mesmas entradas para solicitar um resultado do servidor e lidar com sua falha.

**Antes desta lição:** [b03 · Setters and defaults](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b05 · Checkbox and radio](../../02-binding/02-editing/02-checkbox_radio.md), [b07 · Bound SVG](../../02-binding/03-presentation/02-bound_svg.md), [b08 · Freeze](../../02-binding/01-paths_and_updates/04-freeze.md), [c01 · Formula](../01-logic/01-formula.md), [c03 · Named logic](../01-logic/03-named_logic.md), [c06 · Button controller](../02-actions/01-button_controller.md). Esses pré-requisitos suportam a fase local. Retorne para a seção 0.2.14 apenas após [c09 · Endpoint](../../04-rpc/01-server_calls/01-endpoint.md) e [c11 · Call on click](../../04-rpc/01-server_calls/03-call_on_click.md).

## Leia a página

Esta é a **local 0.2.0 story**, com o arranjo Logic-module mantido 0.2.5. O companheiro de amostra inicializa legenda, sinalizadores de rádio e escolha de presente; os padrões inicializam quantidade e edição ao vivo. Fórmulas derivam total/raio e o `paint` controlador seleciona cor. O botão Press manipula seu evento enquanto a barra de comandos manipula congelamento e descongelamento; a Logic encontra o `later` e `notes` nós por seu `nodeId` com `gramlot.src.builder.nodeById`.

```python
pane.dataFormula(".total", "quantity * (large ? 3 : 1) + (gift ? 5 : 0)",
                 quantity="^.quantity", large="^.size.large", gift="^.gift", _init=True)
```

A legenda vem de `01-end_to_end_data.tytx` antes da renderização. Ela não chega atrasada pela rede. As seções SVG e freeze são profundidade local opcional: nenhuma é necessária para a solicitação do servidor posterior. Deixe a seção de orçamento separadamente rotulada em paz durante esta primeira passagem; ela não envia solicitação na inicialização ou quando os campos mudam.

O Python constrói Source no servidor; seu equivalente JavaScript o constrói em Node/Bun ou em um Worker independente. Vinculações, ações e qualquer Logic são executadas no navegador; strings Python contendo JavaScript não são executadas pelo Python. Leia a **logic.js** guia (a classe Logic de `01-end_to_end.js`) ao lado da fonte Python.

## Tente e preveja o resultado

Primeira passagem: núcleo 0.2.0, usando apenas as seções locais.

1. Inicialmente, espere “The story of a page“, quantidade 2, Pequeno, sem presente, total 2 e raio 28.
2. Escolha Grande, depois Embrulho de presente: o total passa para 11, raio 64, e a tinta torna o círculo vermelho porque o total é maior que 10.
3. Pressione com Shift: “Pressed 1 times“ e “with Shift“. Congele, remova uma nota, depois descongele: a lista passa de duas notas visíveis para uma ao descongelar.

## Altere-a e verifique você mesmo

Recarregue e mude a quantidade para 3, deixando o campo, enquanto Pequeno e sem presente permanecem selecionados.

**Resposta:** total 3 e raio 32. Em seguida, selecione Grande: total 9 e raio 56. Explique a cadeia entrada → Dados → fórmula → ponteiro SVG; não há uma rotina explícita de atualização de círculo.

## Retorne após c09/c11: a etapa de servidor 0.2.14

Recarregue antes deste teste. O primeiro estágio permanece acima: o mesmo formulário possui quantidade, tamanho e presente, e a fórmula local ainda controla total/raio/cor. A nova seção declara um botão e uma exibição separada de resultado/erro:

```python
quotes.button("Request quote", type="button", id="request-quote").dataRpc(
    "quote", result_path=".quote", quantity="=.quantity",
    large="=.size.large", gift="=.gift",
    _onResult="this.SET('.quote_error', null)",
    _onError="this.SET('.quote_error', error.code + ': ' + error.message)")
```

`quote` é um método de ponto de extremidade na Página, não na Lógica do navegador. Python usa
`@endpoint`; JS usa `Page.registerEndpoint('quote')`. Ele rejeita nulo ou uma quantidade abaixo de um, depois retorna um número. O host executa este método (no ambiente JS autossuficiente, o Worker é esse host). Ele não salva um pedido.

Os `=` argumentos são lidos quando o botão solicita uma cotação. Eles não acionam solicitações em edições e não são cópias congeladas dos valores iniciais. `result_path`
escreve `.quote`; a exibição segue `^.quote`. Uma resposta bem-sucedida limpa o erro anterior por meio de `_onResult`. Uma falha escreve `.quote_error` por meio de
`_onError` e deixa a última cotação bem-sucedida inalterada. **A cotação do servidor é um instantâneo, não uma promessa dinâmica para os campos atualmente editados.**

### Prever, solicitar, falhar e recuperar

1. Após recarregar, o total local é 2 e a cotação do servidor/Erro de solicitação estão em branco.
   Nenhuma `quote` chamada de ponto de extremidade foi executada.
2. Solicite cotação: espere 2. Escolha Grande e Embrulho de presente: o total local passa para 11,
   mas a cotação do servidor permanece 2. Solicite novamente: ela passa para 11.
3. Defina Quantidade para 0, deixe o campo e solicite: o total local é 5, o servidor
   exibe `application_error: Choose at least one item`e sua última cotação
   permanece 11. Limpar Quantidade também envia nulo e é rejeitado por este ponto de extremidade.
4. Defina Quantidade para 3, deixe o campo e solicite: espere cotação 14 e um erro vazio.
   O SVG existente e os controles locais continuam funcionando durante todo o processo.

Se inspecionando o tráfego de rede, conte apenas `contentType: data`, `name: quote`: o carregamento inicial de Source é uma chamada diferente. Em um ambiente Worker, a solicitação usa seu transporte, não necessariamente HTTP.

### Exercício independente de mudança de fonte

Adicione uma taxa de entrega fixa de 4 ao **número retornado do endpoint apenas**:

```python
return quantity * (3 if large else 1) + (5 if gift else 0) + 4
```

No equivalente JS, adicione `+ 4` a `quote`à expressão de retorno. Mantenha a fórmula local, a declaração de solicitação e a exibição associada inalteradas. Recarregue, escolha Grande e Embrulho para presente com quantidade 2 e solicite.

**Resposta:** o total local permanece 11; a cotação do servidor se torna 15. Nenhum novo detector de evento, serialização de solicitação ou controlador de cópia de resultado é necessário. Quantidade 0 ainda é recusada e preserva 15. Restaure o endpoint original após o exercício. Os dois cálculos são intencionalmente retidos para comparar a visualização do cliente e o resultado do servidor, não oferecidos como uma implementação compartilhada de preços de produção.

## O mesmo exemplo entre estágios

| Estágio | O que é executado | O que o aprendiz escreve |
| --- | --- | --- |
| História local 0.2.0 | Associações de navegador, fórmula, lógica de pintura/botão nomeada | Um cálculo local; ponteiros o reutilizam para texto e SVG. Nenhuma cotação do servidor existe neste estágio. |
| Layout de módulo mantido 0.2.5 | Lógica de navegador nomeada ao lado da página Python | Um módulo Logic compartilhado para ambas as páginas de idioma; isso muda a organização, não o resultado local anterior. |
| Extensão 0.2.14 | Um endpoint de página quando o novo botão é executado | Regra de endpoint, `dataRpc`, ponteiro de resultado e pequenos retornos de chamada de erro/sucesso. Gramlot possui transporte e atribuição de resultado. |

Preservar o estágio anterior torna a responsabilidade adicional visível. A página posterior tem mais código total porque faz mais; a simplificação é que chamar o servidor não requer encanamento de solicitação de aplicativo ou sincronização manual da exibição de resultado. O endpoint não substitui uma fórmula local perfeitamente adequada apenas para tornar o exemplo mais curto.

Em **0.2.16**, compare [c12 · Remoto](../../04-rpc/02-remote_data/01-remote.md)
quando o servidor deve construir um fragmento Source, ou [c14 · Dados remoto](../../04-rpc/02-remote_data/03-data_remote.md)
quando um valor Data deve carregar preguiçosamente quando lido. Esta ação de cotação explícita precisa de um valor agora, portanto usa `dataRpc`; a página não combina os três mecanismos.

## Limites e próximo passo

Este é um exemplo de ensino de aritmética, não persistência, reserva de estoque ou um fluxo de ordem de produção. Uma Page do servidor é atualizada a cada requisição; os parâmetros da requisição carregam os valores e os Data do navegador contêm o snapshot retornado. Não há Source remota ou resolvedor lazy em c08. Fórmulas/callbacks inline exigem o perfil CSP declarado. Fechar/descartar libera provedores/listeners; a lição não qualifica cada caso extremo de timing, transporte ou ciclo de vida.

Na **primeira passagem local**, continue com [c15 · Lifecycle](../03-events/02-lifecycle.md); em seguida, projeção e troca de Data antes de c09–c11. Após retornar para a **extensão 0.2.14**, continue com a seção Source-auth 0.2.15 separadamente rotulada de c11, depois c12–c14 em 0.2.16. O
[guia de data binding](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080)
fornece o contrato completo. Não instale pacotes antigos para executar estes estágios.

**Dados de amostra:** `01-end_to_end_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; bindings lidam com edições posteriores.

</details>
