# Buscar dados com dataRemote

**Experimente:** Compare o menu ao vivo com Ler valor atual. Alterar a tabela atualiza a exibição vinculada; o instantâneo explícito permanece inalterado até você ler novamente.

Um menu é carregado quando seu caminho Data é lido. Você aprende como `dataRemote` fornece valores sob demanda. O botão de leitura copia o valor que a leitura retorna. Após o cache de cinco segundos expirar, a próxima leitura chama novamente; apenas a expiração não faz chamada.

**Usa:** Vinculação de dados e um resolvedor com suporte de endpoint. Um exemplo em memória, não um serviço de banco de dados.

<details>
<summary>Mais detalhes</summary>

**Objetivo:** Distinguir instalação do resolvedor, primeira leitura, resposta e atualização posterior.

**Antes desta lição:** [c09 · Endpoint](../01-server_calls/01-endpoint.md), [c10 · Chamar ao alterar](../01-server_calls/02-call_on_change.md), [c13 · Remoto em cache](02-cached_remote.md).

## Leia a página

`dataRemote` instala um resolvedor em `.menu`. A instalação sozinha não envia chamada: a chamada acontece quando o caminho é lido, e o `^.menu` o lê no início.

```python
pane.dataRemote(".menu", "load_menu", cacheTime=5, table="^.table")
```

`sync` é verdadeiro por padrão, como no legado. No HTTP a leitura então aguarda: uma solicitação síncrona retorna a resposta, e o valor é armazenado no caminho sem anunciá-lo aos consumidores, porque o leitor já o tem. A página é bloqueada até a resposta chegar, e os navegadores desaprovam a solicitação síncrona na thread principal. Em um Worker sem servidor, ou com `sync=False`uma leitura nunca aguarda: retorna o valor armazenado (nulo antes da primeira chamada), inicia a chamada, e a resposta é escrita no caminho e anunciada aos `^` consumidores. O botão Ler valor atual chama Lógica nomeada: `node.GET('.menu')` lê o caminho e `node.SET('.read_value', ...)` exibe esse instantâneo. Uma resposta posterior atualiza Menu; não muda retroativamente um instantâneo já copiado. Leia `readMenu` na **guia logic.js** da galeria (a classe Logic de `03-data_remote.js`) ao lado da fonte Python.

Python constrói Source no servidor; seu equivalente JavaScript o constrói em Node/Bun ou em um Worker independente. Métodos Endpoint/fragmento executam lá também; vinculações e qualquer Lógica executam no navegador. Um Worker não é um servidor privado.

## Experimente e preveja o resultado

1. Ao abrir, o parágrafo lê e depois mostra “Sopa, Risoto, Peixe“. O instantâneo de leitura fica vazio até você pressionar o botão.
2. Pressione Ler valor atual dentro de cinco segundos do carregamento: o instantâneo mostra o menu armazenado; nenhuma chamada adicional é necessária.
3. Escolher Bebidas: uma vez que o resolvedor antigo já havia chamado, sua substituição chama imediatamente, de forma assíncrona, e Menu torna-se “Água, Limonada, Café“. O snapshot anterior permanece inalterado até outra leitura explícita.

## Mude e verifique você mesmo

Para isolar **instalação da primeira leitura**, remova temporariamente a `result.p("^.menu", id="menu")` declaração em sua cópia editável. Mantenha o botão e a `.read_value` exibição.

**Resposta:** abertura instala o resolvedor, mas não chama `load_menu`. Em HTTP, o primeiro clique no botão chama de forma síncrona e exibe o menu carregado imediatamente. Em um Worker ou com `sync=False`, ele retorna o valor vazio atual e inicia uma chamada, e um segundo clique após a resposta exibe o menu. Nenhuma busca ou espera explícita foi adicionada à página.

## O mesmo exemplo entre estágios

0.2.14's `dataRpc` dispara explicitamente um cálculo de Page e coloca seu resultado em Data. Na versão 0.2.16, uma leitura de um caminho Data declarado pode possuir esse carregamento através de um resolvedor: você não precisa mais criar a coordenação “se ausente ou expirado, chame e armazene“. O método de endpoint permanece o mesmo tipo de método Page.

Esta é uma variação de Data com suporte de servidor, não uma substituição automática para cada RPC. Escolha dataRpc para uma ação/callback de erro comandado, remote para conteúdo de Source e dataRemote para valores orientados por leitura. Os exercícios avançados modificam essa mesma página de menu em vez de introduzir um sistema paralelo de requisição/estado.

## Prática avançada

Comece cada tentativa a partir de um recarregamento e inspecione apenas `load_menu` chamadas em Network em HTTP. Em um ambiente Worker, as chamadas equivalentes são mensagens.

- **Expiração depois leitura (5).** Aguarde a primeira resposta e depois aguarde mais de cinco segundos sem alterar nada. Não espere uma chamada acionada por timer. Pressione Ler valor atual: em HTTP ele chama de forma síncrona e exibe o novo valor; com `sync=False`, ou em um Worker, ele exibe imediatamente o valor antigo e inicia uma atualização. Leia novamente dentro da janela de cache: nenhuma chamada extra é necessária. Com `sync=False`, leia duas vezes enquanto uma resposta intencionalmente atrasada está pendente: apenas uma chamada está em voo.
- **Zero (0).** Na variante sem consumidor automático do exercício anterior, mude `cacheTime=5` para 0. Em HTTP, cada clique chama de forma síncrona e exibe o resultado atualizado. Com `sync=False`, o primeiro clique inicia uma chamada e retorna vazio; após ser concluída, o próximo clique exibe o resultado anterior **e inicia outra chamada**. Gravações com cache zero não emitem um evento Data, portanto um parágrafo Menu permanentemente vinculado não anunciaria a resposta concluída; não confunda isso com falha de transporte.
- **Uma vez (`None`, JS `null`, ou negativo).** Leituras repetidas: uma chamada por resolver instalado. Altere Table após ter chamado: o argumento reativo substitui o resolver, que chama imediatamente; "uma vez" não é para sempre em todas as combinações de parâmetros.
- **Falha.** Altere o valor criado da opção Drinks para uma chave ausente, recarregue, carregue primeiro Dishes e escolha-a. Espere um erro no console enquanto o último menu bem-sucedido permanece. Restaure a opção. Nenhum retorno de erro personalizado é inventado.
- **Condição e tempo de vida.** Em uma cópia editável, adicione uma caixa de seleção habilitada com `value="^.enabled", default=True` e `enabled="^.enabled", _if="enabled"`. Desabilitá-la remove o resolver e retém o último valor; uma chamada já em voo não é cancelada e ainda escreve seu próprio valor. Reabilitar após ter chamado anteriormente faz o resolver de substituição chamar imediatamente. Remover o branch Source proprietário da declaração ou descartar a página aborta a chamada em voo; uma chamada abortada não escreve nada. Essas declarações condicionais usam código embutido e exigem o perfil CSP permitido.

Estes são ensaios avançados separados, não pré-requisitos para a primeira leitura de menu. A sequência de lançamento continua com recursos futuros acordados; a extensão de página completa e a qualificação ambiente-wide são trabalho planejado separado.

## Limites e próximo passo

Em HTTP uma leitura com cache expirado aguarda a resposta atualizada; com `sync=False`, ou em um Worker, uma leitura não é uma promessa para isso. `cacheTime` usa **segundos**, diferentemente dos atrasos do controlador em milissegundos. `None` (JS null) ou um valor negativo significa uma vez por instância de resolver; 0 significa todas as leituras explícitas (com `sync=False`, uma leitura durante uma chamada não inicia outra chamada). Falhas retêm o valor armazenado e nomeiam a declaração: uma leitura síncrona lança o erro ao leitor, uma chamada assíncrona chega ao console.

`dataRemote` aceita `_onCalling` (um resultado `false` não faz nenhuma chamada e uma leitura posterior tenta novamente), mas não copie o `_onResult` ou `_onError` para ele, ou use `_init`, `_onBuilt`, `_onStart` ali. Um ambiente consciente de autenticação ainda é necessário para métodos protegidos. Este menu em memória não é um serviço de banco de dados.

Continue com [sequência de configuração e liberação](https://gramlot.readthedocs.io/en/latest/docs/public/025-try.html). O [guia de conteúdo remoto](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) explica o contrato completo.

**Dados de exemplo:** `03-data_remote_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da interface; as vinculações lidam com edições posteriores.

</details>
