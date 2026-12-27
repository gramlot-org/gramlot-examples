# Comandos de janela

`dialog` e `floatingPane` vêm da coleção de layouts. `html_dialog` sempre significa HTML nativo e permanece disponível para usos de framework de baixo nível.

```python
window = root.dialog(title="Editor", open="^editor.open",
                     movable=True, resizable=True, collapsible=True,
                     maximizable=True, maximized="^editor.maximized",
                     beforeClose="beforeClose", width="440px", height="360px")
frame = window.frame
frame.top.menu(presentation="bar").menuline("documenti:save")
frame.center.contentPane(frameTarget=True, selfsubscribe_save="save")
frame.bottom.menu(presentation="bar").menuline(caption="Close", action="closeWindow")
```

O frame é um child de Source, com os mesmos cinco auxiliares de região que um framePane autônomo. Os controles de título de janela são chrome separado. Aberto/recolhido e geometria podem vincular a Data; um arrasto/redimensionamento concluído escreve geometria uma vez. Plain `^` vinculações são gravadas novamente; vinculações literais e somente leitura mantêm as regras de componentes padrão.

Dialog bloqueia a interação do documento, mesmo recolhido. Flutuante é não-modal. Movimento/redimensionamento/recolhimento de dialog padrão desligado; flutuante padrão ligado. Ambos começam fechados e permitem fechar. Recolher retém o frame e restaura suas dimensões expandidas. Fechar retém o conteúdo montado e rascunhos; excluir Source descarta a janela.

`beforeClose` é um método Logic nomeado chamado com o Source da janela e `{reason}`. Retorna bool ou Promise<bool>; false veta. X, Escape e Source
`requestClose(reason)` usam este guarda. Definir open vinculado como false explicitamente contorna. Exclusão de Source é desmontagem. Resultados inválidos/erros mantêm a janela aberta com um diagnóstico. Requisições de fechamento pendentes duplicadas são coligidas e conclusão obsoleta após fechamento/descarte é ignorada. Escape e X respeitam closable.

Experimente movimento/redimensionamento de teclado usando o título/alça e setas, restauração de foco, roteamento de Save para cada frame, veto de fechamento, múltiplas janelas e edição em segundo plano. Um modal nativo é local ao seu documento; não bloqueia um iframe contido. Maximizar é opt-in em ambos os componentes (`maximizable=True`); `maximized` padrão false e suporta vinculação bidirecional. □ preenche a viewport do documento, ❐ restaura geometria normal (fixada se a viewport encolheu). Maximizar suspende mover e redimensionar sem alterar suas configurações autorizadas. Recolher é independente: uma janela maximizada recolhida expande de volta ao tamanho da viewport. O dialog permanece na mesma sessão modal através dessas transições; flutuante permanece não-modal. Fechar/reabrir retém estado e conteúdo. Vinculações de geometria continuam a descrever o retângulo normal, não a viewport maximizada. Desabilitar maximizable restaura o tamanho normal. Geometria persistente entre recarregamentos e maturidade estável permanecem fora deste teste.

## Leia a composição

Ambas as janelas chamam `contents` para construir seu frame. Abra cada um e teste os controles de fundo: a modalidade é a diferença deliberada. Em seguida, mova, redimensione, recolha e maximize; fechar e reabrir deve reter os dados da página.

## Rótulos de campo

`lbl` declara o rótulo visível e o associa à entrada através da labelbox compartilhada. Nenhum rótulo HTML separado ou nome ARIA repetido é necessário.
