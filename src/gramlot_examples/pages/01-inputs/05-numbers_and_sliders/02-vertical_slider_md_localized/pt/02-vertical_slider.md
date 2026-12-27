# Controle deslizante vertical

**Experimente:** Mova o controle deslizante vertical de baixo para cima. O controle deslizante horizontal e a leitura numérica seguem o mesmo valor de 0 a 100.

Os controles deslizantes vertical e horizontal compartilham o mesmo nível. O mínimo vertical fica na parte inferior e o máximo na parte superior.

**Usa:** a coleção de entrada 0.3, caixa de rótulo compartilhada, Source, Data e bindings. Sem chamadas de endpoint, armazenamentos ou mecanismo de validação.

<details>
<summary>Mais detalhes</summary>

`verticalSlider` compartilha o contrato numérico e de edição de `horizontalSlider`. O modo de escrita CSS padrão oferece ao intervalo nativo sua orientação vertical; o valor aumenta para cima. Experimente ArrowUp e ArrowDown, depois mova o rótulo. Home/End seguem o comportamento de modo de escrita nativo do navegador: WebKit e Chromium podem selecionar endpoints opostos. O acompanhante horizontal mostra que a orientação não altera o valor de Data.

Todos os controles usam `lbl`, `lbl_position` (TL por padrão; um apontador faz com que siga Data) e o `lbl_`/`box_` prefixos de estilo compartilhados. Desative os controles para comparar seu comportamento comum. As variantes de layout de rótulo estão em Configurações (⚙) no rodapé da galeria.

</details>
