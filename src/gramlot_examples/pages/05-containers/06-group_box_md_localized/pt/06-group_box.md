# groupBox: agrupa campos e copia Data

**Experimente:** Edite o cliente e use o comando de cópia do grupo. Apenas esse caminho de dados é copiado; a nota no outro grupo é excluída. TYTX preserva tipos.

Agrupe dados do cliente sob um cabeçalho. Copie TYTX com seus tipos ou escolha JSON simples no menu de cópia.

**Usos:** as coleções de entradas 0.3 e layout, labelbox e vinculações Source/Data. Sem banco de dados, serviço de salvamento de formulário ou endpoints.

<details>
<summary>Mais detalhes</summary>

`groupBox` fornece um cabeçalho ao redor dos filhos Source inseridos. `lbl_variant="underline"` fornece um cabeçalho mais leve. `copy=True` lê o Bag atual no explícito do grupo `datapath`, incluindo dados aninhados. O texto padrão da área de transferência é TYTX, preservando tipos compatíveis e atributos de nó. A opção JSON do menu usa valores de Bag como um objeto ordinário; omite atributos de nó e pode perder distinções de tipo. Não copia texto renderizado, rascunhos rejeitados ou Data não relacionada. O navegador deve permitir escrita na área de transferência; uma operação negada é reportada ao lado da ação de cópia sem alterar Data.

**Dados de exemplo:** `06-group_box_data.tytx` fornece o Bag inicial em Python e JavaScript. Padrões de interface inicializam o estado da IU; vinculações lidam com edições posteriores.

</details>

## Cabeçalho selecionável

Abra o pequeno chevron ao lado de **Nota interna** e escolha **Nota pública**. `lbl_values` fornece `code:Caption` opções; `lbl_value="^other.kind"` lê e escreve o código em Data. O cabeçalho exibe sua legenda. A nota e seu widget permanecem inalterados: selecionar um cabeçalho não substitui o conteúdo. O mesmo menu Labelbox funciona em componentes HTML e entrada ordinários. Um `lbl` permanece um rótulo fixo.
