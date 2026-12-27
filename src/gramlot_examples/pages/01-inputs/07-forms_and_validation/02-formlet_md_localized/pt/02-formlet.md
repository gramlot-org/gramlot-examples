# Organizar campos com formlet

**Experimente:** Alterne entre uma e duas colunas. Os mesmos campos se movem sem perder seus valores; a nota mantém sua própria substituição de posição de rótulo.

Organize campos em colunas e compartilhe configurações de rótulo. Alterar o layout preserva cada campo e seu rascunho.

**Usa:** as coleções 0.3 inputs e layout, labelbox e vinculações Source/Data. Sem banco de dados, serviço de salvamento de formulário ou endpoints.

<details>
<summary>Mais detalhes</summary>

`formlet` dimensiona automaticamente rótulos à esquerda para o rótulo mais largo em cada coluna renderizada, sem larguras de rótulo fixas. Fornece uma grade e padrões compartilhados. `lbl_*` / `box_*` A própria declaração de um campo vence. Padrões que contêm ponteiros são resolvidos no escopo Data da formlet. Atualizações de layout preservam os mesmos controles, foco e texto não confirmado. `columns` aceita um número inteiro ou uma lista de trilhas CSS; `col_min_width` seleciona uma grade responsiva, conforme demonstrado pelo GroupBox. Use as configurações da galeria para visualizar outras posições de rótulo.

**Dados de amostra:** `02-formlet_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da IU; as vinculações lidam com edições posteriores.

</details>
