# Escolha e vincule uma cor

**Teste isto:** Escolha uma cor e compare os dois seletores com a amostra. Os três leem o mesmo valor de cor.

Escolha uma cor em qualquer um dos seletores. Ambos os controles e a amostra seguem o mesmo valor de Dados.

**Usa:** a coleção de entrada 0.3, caixa de rótulo compartilhada, Source, Data e vinculações. Sem chamadas de endpoint, armazenamentos ou mecanismo de validação.

<details>
<summary>Mais detalhes</summary>

`colorpicker` usa o diálogo de cor nativo do navegador e uma `#rrggbb` sequência de caracteres. O modo ao vivo usa os eventos de entrada que o navegador fornece; caso contrário, o valor é confirmado na alteração. A amostra usa vinculação de estilo Source comum. A aparência do diálogo pode variar entre navegadores.

Todos os controles usam `lbl`, `lbl_position` (TL por padrão; um ponteiro faz com que siga os Dados) e o `lbl_`/`box_` prefixos de estilo compartilhados. Desative os controles para comparar seu comportamento comum. As variantes de layout de rótulo estão em Configurações (⚙) no rodapé da galeria.

</details>
