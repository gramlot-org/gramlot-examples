# Mostrar um booleano como um comutador

**Experimente:** Clique no comutador ou focalize-o e pressione Space. A caixa de seleção comum segue o mesmo booleano; compare o comportamento de somente leitura e desabilitado.

Um comutador e uma caixa de seleção compartilham um booleano. Compare sua aparência, legendas e estado de somente leitura.

**Usa:** as coleções de inputs e layout 0.3, labelbox e ligações Source/Data. Sem banco de dados, serviço de salvar formulário ou endpoints.

<details>
<summary>Mais detalhes</summary>

`checkbox(mode="switch")` retém o valor booleano existente, labelbox, validação e edição de caixa de seleção nativa. Sua entrada interna expõe `role="switch"`; Space alterna. `readonly` e `disabled` impedem alterações. O modo padrão permanece `checkbox`. O primeiro comutador usa `switch_color="^switch_color"`, inicialmente roxo. Altere esse valor de Data para mudar a cor da trilha ativa; defina como null para restaurar o tema. O estado desativado e os outros comutadores mantêm suas cores de tema. Caso contrário, as cores seguem o tema e o modo tátil amplia a área de legenda clicável.

</details>
