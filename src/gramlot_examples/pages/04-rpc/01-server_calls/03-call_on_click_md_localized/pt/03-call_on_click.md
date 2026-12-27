# Chamar o servidor a partir de um botão

**Tente isto:** Reserve o item indisponível e tente a ação protegida. As mensagens de erro distinguem um erro de aplicação de autenticação ausente.

Os botões chamam endpoints e exibem erros. Você aprende como a falha da aplicação difere de uma solicitação recusada; ambas preservam o resultado anterior. O **0.2.15** compara Source protegido com conteúdo meramente oculto. Esta galeria demonstra recusa anônima; o guia Kajenn cobre acesso autenticado.

**Usos:** Disparado por botão `dataRpc` e autorização de endpoint (0.2.14); autorização de Source na parte posterior (0.2.15).

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Comparar falha de aplicação e autorização padrão-negado no mesmo padrão de botão.

**Antes desta lição:** [c06 · Controlador de botão](../../03-controllers/02-actions/01-button_controller.md), [c09 · Endpoint](01-endpoint.md), [c10 · Chamar ao mudar](02-call_on_change.md).

## Leia a página

Um aninhado `dataRpc` é o mecanismo de clique do botão. Reserve levanta deliberadamente; Cancel é protegido por `auth="admin"`. `_onError` escreve código de erro/mensagem em Data. Uma chamada falhada não sobrescreve `.reserved`.

```python
reserve.dataRpc("reserve", result_path=".reserved", item="=.item", _onError=SHOW_ERROR)
```

`error.remoteName` é o nome da classe da exceção que o servidor levantou: `OutOfStock` em ambos os gêmeos. A página mostra `error.code` e `error.message`.

Python constrói Source no servidor; seu equivalente JavaScript o constrói em Node/Bun ou em um Worker independente. Os métodos Endpoint/fragment executam lá também; bindings e qualquer Logic executam no navegador. Um Worker não é um servidor privado.

## Tente e preveja o resultado

1. Reserve Lamp: espere `application_error: Lamp is out of stock`; Reserved permanece vazio.
2. Cancel na galeria anônima ordinária: espere `not_authenticated`; Reserved permanece vazio e o método protegido não é executado.

## Altere e verifique-se

Adicione `stock.reserved` com valor `"unchanged"` a `03-call_on_click_data.tytx` e repita ambas as falhas.

**Resposta:** o valor existente permanece inalterado; uma chamada falhada não é um resultado bem-sucedido nulo/falso. A exibição de erro muda.

## O mesmo exemplo entre estágios

c06 aninhava um controlador local em um botão. Este estágio 0.2.14 aninha `dataRpc` em seu lugar: dispatch e encanamento de resultado/erro pertencem ao provedor. Você não escreve um controlador local apenas para construir uma solicitação HTTP.

Ao final do estágio endpoint 0.2.14, retorne a [c08 · História de ponta a ponta](../../03-controllers/04-complete_examples/01-end_to_end.md) para sua extensão separadamente rotulada de citação/resultado/erro antes de continuar abaixo.

## Estágio posterior: Autorização de Source (0.2.15)

Mantenha o teste endpoint 0.2.14 acima. A seção adicionada demonstra uma capacidade posterior na mesma página: `auth="admin"` remove um parágrafo protegido da Source retornada quando o ambiente não tem identidade autorizada. O parágrafo oculto permanece em Source e DOM com `hidden=True`.

No FileServer comum, inspecione a resposta principal de Source e o DOM. Não espere `protected-source` nó e nenhum marcador "Source-auth"; espere `hidden-source` existir apesar de estar invisível. Exercício: em sua cópia editável remova apenas o `auth` atributo do parágrafo protegido. **Resposta:** agora é entregue e visível. Restaure a regra após o teste. Ocultar um nó não protege seu conteúdo.

Autenticação autorizada/negada e uma solicitação anônima subsequente pertencem a [passo a passo de autenticação Kajenn](https://gramlot-py-server.readthedocs.io/en/latest/505-kajenn.html#gp-505-030), usando sua integração de identidade de site existente. O passo a passo verifica solicitações anônimas, recusadas, permitidas e novamente anônimas; a galeria comum não implementa um sistema de login.

## Limites e próxima etapa

Um adaptador sensível a identidade pode produzir resultados de autenticação diferentes de acordo com as tags do usuário. Esta página demonstra recusa padrão, não login ou uma matriz de autenticação autorizada/negada. A seção 0.2.15 separadamente rotulada demonstra omissão de Source; os botões de endpoint permanecem na etapa 0.2.14 anterior. Sem `_onError`, falhas alcançam o console.

Continue com [c12 · Remoto](../02-remote_data/01-remote.md). Veja também [guia de chamadas de servidor](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) explica o contrato completo.

**Dados de exemplo:** `03-call_on_click_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões da interface inicializam o estado da UI; as vinculações de dados tratam edições posteriores.

</details>
