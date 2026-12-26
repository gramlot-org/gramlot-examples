# Abas

**Experimente:** digite um nome de cliente com uma letra, mude para Notas e retorne. O rascunho inválido permanece no mesmo campo; o valor de Data aceito fica inalterado.

## Mudar de aba, depois fechar

Cada filho declara um `pageName` e um `title`:

```python
tabs = pane.tabContainer(selectedPage="^.page", height="240px")
customer = tabs.contentPane(pageName="customer", title="Customer")
customer.textbox(value="^.name", lbl="Name")
```

Mudar de abas oculta um painel sem descartar seus controles ou edições inacabadas. Fechar um `closable=True` painel remove sua Source e controles. Essas operações são diferentes: nenhuma delas deleta automaticamente o registro de Data.

Escreva algo em **Notas**, mude de aba e retorne. Em seguida, feche Notas. A
**Notas salvas** linha mantém o texto. Recarregue para recriar o painel fechado.

## Opções

A seção **Opções** colapsada controla o espaço de trabalho principal:

- **Página selecionada** altera a `selectedPage`vinculada; cliques em abas também a atualizam.
  `selected` reporta o índice baseado em zero.
- **Apresentação** escolhe abas moldadas ou um sublinhado. **Posição da aba** escolhe
  superior, inferior, esquerda ou direita. **Alinhamento** posiciona rótulos ao longo desse lado.
- **Mensagens não lidas**, **Cor do distintivo** e **ícone Notas** atualizam a aba mesmo quando
  seu painel está oculto.
- **Impedir fechamento de Notas** faz `onClose` recusar fechamento. Desative para fechar.

**Borda aninhada** mostra que uma aba pode conter outro layout: redimensione sua região Tools, colapse sua gaveta ou edite o mesmo nome de cliente aceito.

## Eventos e referência visual

**Inspecionar eventos de contêiner** reporta ocultamento, exibição, seleção, fechamento e encerramento. Controladores registram essas mensagens em Data; a alternância normal de abas não requer controlador de aplicação.

**Compare estilos, posições e alinhamento de abas** contém a referência avançada: 8 cartões para dois estilos em quatro lados, depois 6 para alinhamento horizontal/vertical. Todos permanecem como editores funcionais. Sua seleção é independente, enquanto seus campos compartilham caminhos relativos de Data. As faixas esquerda/direita mantêm seu texto horizontal. Se uma faixa é muito curta, seus rótulos rolam.

## Leia o código

`main` compõe opções, espaço de trabalho, relatório de eventos e referência. Os três painéis do espaço de trabalho têm métodos separados. `variant_card` é reutilizado por dois loops: não há 14 definições de painel copiadas. Você pode começar com `workspace` e seus três métodos de painel; os outros métodos demonstram comportamento opcional.

`02-tabs_data.tytx` fornece valores de amostra. Os `default` atributos de Interface inicializam as opções; bindings lidam com alterações posteriores. Todos os 14 cartões de referência e o espaço de trabalho principal retêm seus recursos originais.
