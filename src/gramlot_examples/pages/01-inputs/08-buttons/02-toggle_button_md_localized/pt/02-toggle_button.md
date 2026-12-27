# Alternar botões e estado de seleção

**Experimente:** Alterne Habilitado e compare sua caixa de seleção. Depois tente Somente leitura e Desabilitado: o estado do comando e se você pode editá-lo são preocupações separadas.

Um botão de comando e uma caixa de seleção compartilham um booleano. O LED e aria-pressed seguem Data.

**Usa:** componentes de comando integrados, Source, Data e o mecanismo de ação compartilhado; o exemplo de alternância também usa entradas e layout. Sem endpoints ou banco de dados.

<details>
<summary>Mais detalhes</summary>

`toggleButton(value="^enabled")` escreve um booleano através do adaptador Data compartilhado. O LED e aria-pressed expõem o estado atual; Espaço e Enter ativam o botão interno nativo. O estado muda antes de sua ação opcional; uma confirmação de ação não desfaz a mudança de estado. Somente leitura e desabilitado bloqueiam a alternância do usuário, enquanto Data externo ainda pode alterar o estado.

**Dados de amostra:** `02-toggle_button_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da IU; as associações tratam edições posteriores.

</details>
