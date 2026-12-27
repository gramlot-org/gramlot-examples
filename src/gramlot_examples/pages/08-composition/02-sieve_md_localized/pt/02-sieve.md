# Crivo de Eratóstenes

**Experimente:** Pressione Step para descobrir 2, depois novamente para riscar 4. Start anima a mesma operação; Pause preserva o progresso e Reset restaura a grade mantendo a velocidade escolhida.

Este exemplo de aprendizado encontra todos os 25 primos de 1 a 100. Começa **pausado**.
O limite é intencionalmente fixo para que a página construa suas 100 células com um loop; a lição se concentra em estado reativo e timing, não em construção dinâmica de grade.

## Experimente

1. Pressione **Step**: 2 torna-se primo. Pressione novamente: 4 torna-se composto.
2. Pressione **Start**. A célula tracejada e a mensagem explicam a operação atual.
3. Altere **Segundos por passo**: um intervalo menor reproduz mais rapidamente.
4. Pressione **Pause**: cores, a posição atual e contadores permanecem onde estão.
5. Use **Step** para avançar uma operação, ou **Start** para retomar.
6. Pressione **Reset**, inclusive durante a execução: a reprodução para, 1 é excluído, e
   todas as outras células retornam ao seu estado inicial. A velocidade escolhida é preservada.

Start e Step são desabilitados durante a reprodução e após a conclusão. Pause é habilitado apenas durante a reprodução. Reset está sempre disponível. Uma legenda, compostos riscados, um contorno de célula atual e a mensagem explicativa complementam as cores.

## Timer → Data Bag → bindings → estado visível

A declaração Python contém todo o mecanismo de agendamento:

```python
main_content.dataFormula(
    ".interval", "running ? delay : 0",
    running="^.running", delay="^.delay", _init=True)
main_content.dataController(func="step", _timing="^.interval")
```

`_timing` está em **segundos**. Um valor positivo agenda chamadas repetidas do controlador; zero as interrompe. Start define `.running` como true; Pause o define como false. A fórmula transforma esses valores e o `.delay` escolhido no intervalo do controlador. Alterar esse intervalo reinicia o temporizador. Os temporizadores do navegador agendam etapas discretas, não quadros em tempo real preciso; uma aba ocupada ou em segundo plano pode atrasá-los.

Tanto o temporizador quanto o botão Step nomeiam **o mesmo `Logic.step(node)` método**.
O algoritmo não precisa saber se uma pessoa ou o temporizador o chamou. O botão Step manual é desabilitado durante a reprodução, mantendo uma única fonte de progresso.

Uma operação do algoritmo escreve uma classificação em Data:

```javascript
node.SET(`.cells.n${multiple}`, 'composite');
```

Cada célula foi criada uma vez, com uma classe vinculada a esse valor:

```python
grid.span(str(number),
          class_=f"^.cells.n{number}:sieve-cell sieve-{{}}")
```

Quando `sieve.cells.n4` torna-se `composite`, a binding produz as classes
`sieve-cell sieve-composite`. CSS fornece a aparência. Outra binding em
`aria_current` contorna o número sendo processado. **Nenhuma consulta DOM, substituição de célula, repintura manual ou loop de animação CSS está envolvido.** A animação aparente é uma sequência de reações visíveis a mudanças no Data Bag.

O framework é proprietário do timer do controlador e o descarta com seu nó Source. O exemplo não cria um `setInterval` ou mecanismo de limpeza independente.

## O algoritmo e seu estado

`reset()` cria um novo Bag de classificações de células. Este é estado do algoritmo derivado, não dados de amostra do servidor, portanto é inicializado pela operação de reinicialização nomeada. O estado é explícito:

| Data | Significado |
| --- | --- |
| `cells.n1` … `cells.n100` | `pending`, `prime`, `composite`, ou `excluded` para 1 |
| `prime` | Primo cujos múltiplos estão sendo visitados; 0 antes do primeiro passo |
| `multiple` | Próximo múltiplo a ser eliminado |
| `current` | Célula destacada na grade; 0 quando nenhuma |
| `count`, `steps` | Primos descobertos e operações do algoritmo concluídas |
| `running`, `done` | Estado de reprodução e conclusão |
| `delay`, `interval` | Velocidade escolhida e intervalo efetivo do timer |
| `message` | Explicação da operação mais recente |

`step()` marca um múltiplo ou encontra o próximo número pendente e o marca como primo. Os múltiplos começam no quadrado do primo: os menores já têm um fator primo menor. Alguns compostos são encontrados novamente por primos posteriores; isso é inofensivo, e o contorno/mensagem ainda mostram a operação. Primos cujos quadrados excedem 100 não requerem mais marcações. A conclusão interrompe o timer automaticamente.

## Leia e reutilize o código

A Python Page separa `controls()`, `grid()` e `explanation()`. A JavaScript Page correspondente declara Source equivalente. A **mesma classe Logic do navegador** serve ambas as versões: `reset`, `start`, `pause`, e `step` são mostradas na fonte JS abaixo. Não há implementação Python oculta do algoritmo e nenhuma chamada de servidor por tick.

Todos os caminhos de Data são relativos ao `sieve` contexto. Os controles e a grade ilustram a mesma composição baseada em contexto que Color Maker. Para instâncias lado a lado, também remova ou parametrize os IDs de botão explícitos do exemplo; a realocação de Data sozinha não torna os IDs HTML fixos únicos.
