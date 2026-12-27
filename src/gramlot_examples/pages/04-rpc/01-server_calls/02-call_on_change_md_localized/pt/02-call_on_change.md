# Chamar o servidor quando um valor muda

**Experimente:** Altere a quantidade várias vezes rapidamente. Uma solicitação começa após você pausar a digitação; compare o status e a cotação retornada.

Um campo solicita um resultado quando seu valor muda. Você aprende como um atraso agrupa edições próximas e como a página distingue uma solicitação pendente de um resultado recebido anteriormente.

**Usos:** Ligação de dados e reativo atrasado `dataRpc` chamadas.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Debounce uma chamada de endpoint e distinguir valores pendentes de valores recebidos.

**Antes desta lição:** [c02 · Controller](../../03-controllers/01-logic/02-controller.md), [c09 · Endpoint](01-endpoint.md).

## Leia a página

O `quote` endpoint cobra 10 cada abaixo da quantidade 10 e 8 cada a partir de 10. `quantity="^.quantity"` dispara chamadas; `_delay=500` aguarda uma pausa. `_onCalling` escreve status antes de enviar, `_onResult` depois de escrever `.total`.

```python
pane.dataRpc("quote", result_path=".total", quantity="^.quantity", _delay=500, _init=True,
             _onCalling="this.SET('.status', 'Asking the server for ' + quantity)",
             _onResult="this.SET('.status', 'Answered ' + result + ' for ' + quantity)")
```

Python constrói Source no servidor; seu equivalente JavaScript o constrói em Node/Bun ou em um Worker independente. Métodos Endpoint/fragment são executados lá também; bindings e qualquer Logic são executados no navegador. Um Worker não é um servidor privado.

## Experimente e preveja o resultado

1. Aguarde "Respondido 10 por 1".
2. Substitua Quantity por 12 e pare de digitar. Após a pausa e resposta, espere total 96 e "Respondido 96 por 12".
3. Na inspeção HTTP `quote` chamadas; múltiplas edições dentro de uma única janela silenciosa de 500 ms são combinadas, mas edições espaçadas mais distantes podem chamar cada uma.

## Mude e verifique você mesmo

Experimente as quantidades 9 e 10 separadamente, esperando por cada resposta.

**Resposta:** totais 90 e 80. O limiar do endpoint, não um truque de exibição do cliente, altera o preço unitário. Uma rede lenta pode tornar o status Asking mais fácil de ver.

## O mesmo exemplo entre etapas

c02 usou `_delay` para um efeito de status de busca local. c10 reutiliza essa declaração para uma computação de servidor; nenhum timer de aplicação adicional, chamada fetch ou escrita separada de resultado para Data é necessária. O cálculo do endpoint permanece código de servidor.

## Limites e próximo passo

Debounce não é uma garantia de uma solicitação para todos os padrões de digitação. `_delay` substitui a chamada que está agendada, nunca a chamada em andamento: uma chamada está em andamento por vez, sua resposta sempre é escrita, o primeiro disparo durante o andamento aguarda com seus argumentos e é enviado quando a resposta chega, e disparos posteriores não fazem nada enquanto um aguarda. Um resultado `false` de `_onCalling` não faz nenhuma chamada. Callbacks aqui são inline e precisam do perfil CSP permitido.

Continue com [c11 · Chamar ao clicar](03-call_on_click.md). Consulte também [guia de chamadas de servidor](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) explica o contrato completo.

**Dados de exemplo:** `02-call_on_change_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; as vinculações tratam edições posteriores.

</details>
