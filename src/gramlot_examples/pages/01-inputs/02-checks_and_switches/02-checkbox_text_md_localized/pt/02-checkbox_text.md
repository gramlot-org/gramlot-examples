# checkBoxText

Selecione vários valores mantendo seus **codes** em Data e exibindo suas
**descriptions**. Três groupBoxes separam Inline, Popup e Hierarchy. Um único parent limita a página a `34rem`, com espaçamento entre grupos; encolhe em telas estreitas. Os grupos organizam os controles sem introduzir um novo caminho Data, portanto os dois controles de cidade ainda compartilham o mesmo valor.

O adjacent `02-checkbox_text_data.tytx` fornece os codes de cidade iniciais e o Bag options vazio; `main` apenas declara controles e o carregamento remoto.

## Inline

O primeiro controle omite `popup`: seu padrão é `False`. Apenas as checkboxes são visíveis, sem campo de texto ou chevron. O compact Columns comboBox oferece 1, 2 ou 3; `columns="^columns"` observa a escolha e `cols="==Number(columns)"` converte seu texto para o inteiro exigido pelo layout. O controle Read only opcional vincula `readonly` em todos os três exemplos.

## Popup e descrições editáveis

O segundo controle usa `popup=True`. Seu chevron integrado abre as mesmas opções. Ambos os controles de cidade vinculam `value="^cities"`, portanto alterar um atualiza imediatamente o outro. O `code` abaixo exibe o valor real de Data.

`MI:Milano` emparelha um code com uma description. Data inicial `MI,TO,CO` portanto lê
`Milano,Torino,Como`. Acrescente `,pa`, escolha Pavia ou continue digitando, e pressione Enter: Data se torna `MI,TO,CO,PV`. Remova uma description para remover seu code. Limpe o texto ou desmarque todas as cidades para null. As verificações são confirmadas imediatamente; o texto é confirmado ao pressionar Enter ou ao sair do campo. Escape descarta uma edição inacabada.

Descrições desconhecidas ou ambíguas permanecem um rascunho em Source, deixam Data inalterado e impedem a aceitação do formulário. A correspondência ignora maiúsculas e minúsculas. Use checkboxes para captions duplicadas ou captions contendo vírgulas. `_dv_displayedValue` no nó de valor mantém as descriptions resolvidas; não é a seleção armazenada.

## Hierarchy

`hierarchical=True` reutiliza a árvore de checkbox do Gramlot no Bag original. Este exemplo é inline; adicione `popup=True` para colocar a mesma árvore no popup. Marque **manual** e expanda-o: seus filhos seguem a marcação, enquanto **fixed** permanece marcado e não pode ser editado. `checkChildren=True` é o padrão.

`dataRemote` carrega o Bag options através do pequeno endpoint. O endpoint constrói a hierarchy e declara o nó desabilitado; nenhum código de verificação de aplicação é necessário. O valor contém caminhos como `manual.guide`. Use `identifier="code"`
para codes explícitos em cada nó e `labelAttribute="caption"` para captions. Os codes em branches não carregados são reconhecidos após o carregamento. Digitar não carrega a hierarchy inteira. Ver **Escolhas hierárquicas** para um exemplo com filhos carregados sob demanda.

## Listas remotas planas

Para escolhas de banco de dados planas, use `dbtable` ou um endpoint `method` em vez de `values`. A lista completa elegível é carregada, incluindo qualquer condição configurada. Consulte o exemplo de caixa de seleção de banco de dados; Bags hierárquicas continuam a usar `dataRemote`.
