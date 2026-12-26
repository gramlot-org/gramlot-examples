# Regiões de quadro e comandos

`framePane` reutiliza `borderContainer` layout e expõe `top`, `bottom`, `left`,
`right`e `center`. O primeiro acesso cria um verdadeiro `contentPane` nó Source; acessos posteriores o retornam. Uma região não utilizada não consome espaço. As regiões aceitam conteúdo ordinário e não criam um menu automaticamente.

| Região | Conteúdos de exemplo |
| --- | --- |
| topo | Duas barras horizontais independentes, empilhadas verticalmente |
| esquerda | Duas barras verticais, em colunas adjacentes |
| direita | Conteúdo explicativo ordinário |
| inferior | Outra barra horizontal |
| centro | O destinatário do documento e um quadro aninhado |

```python
frame = root.framePane(height="520px")
frame.top.menu(presentation="bar").menuline("documenti:save")
editor = frame.center.contentPane(
    frameTarget=True, node_label="editor", selfsubscribe_save="receive")
```

Exatamente um nó de conteúdo central é marcado `frameTarget=True`. Um comando procura seu quadro mais próximo e publica nesse nó. Um destinatário ausente ou duplicado impede o envio com um diagnóstico; não há recuo para um quadro externo.

Clique em Topo, Esquerda ou Inferior e compare o remetente e o destino exibidos. Em seguida, clique em Salvar Interior: apenas o resultado interno muda. O destinatário externo permanece distinto, mesmo contendo o quadro aninhado. Shift+clique altera o modificador capturado.

A mensagem local tem exatamente cinco campos: `sender`, `target`, `command`,
`parameters`e `modifiers`. Remetente e destino são nós Source em tempo real; parâmetros e modificadores são capturados na ativação. Nenhuma pesquisa de DOM ou barramento de mensagens global da página é adicionado pelo exemplo. Barras de título de janelas, arrasto, redimensionamento e modalidade pertencem ao incremento posterior de diálogo/flutuante, não a este contrato de quadro.

## Leia a composição

`main` declara o quadro externo e seu destinatário central. `region_tools` preenche as regiões circundantes; `nested_frame` fornece um destinatário separado para seus comandos internos. Compare o destino relatado após clicar em um comando externo e depois em Salvar Interior.
