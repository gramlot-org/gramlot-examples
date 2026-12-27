# Calendários em linha e pop-up

**Experimente:** Escolha um dia no calendário em linha e abra o calendário pop-up. Ambos os calendários e o campo de texto seguem a mesma data.

Escolha um dia ou digite uma data. O calendário em linha, pop-up e campo apenas de texto compartilham o mesmo valor de Data. Saiba quando usar um calendário ao lado da página ou dentro de um campo de data.

**Usos:** a coleção de entrada 0.3, caixa de rótulo e vinculações de Data tipadas. Sem endpoints, lojas ou mecanismo de validação.

<details>
<summary>Mais detalhes</summary>

```python
fields.dateTextBox(value="^date", lbl="With popup")
fields.dateTextBox(value="^date", lbl="Text only", calendar=False)
fields.dateCalendar(value="^date", lbl="Choose a day")
```

`dateTextBox` tem um botão de calendário por padrão (`calendar=True`). `dateCalendar` exibe o mesmo calendário diretamente na página. Todas as três declarações usam o mesmo ponteiro: escolher ou digitar uma data atualiza cada exibição. Data contém uma data civil (`D`), nunca a legenda formatada. **Limpar** escreve nulo; **Hoje** e entrada em linguagem natural usam a data de hoje no local do navegador. O valor de amostra inicial não define o dia de referência. Um aplicativo pode fornecer explicitamente `workdate` quando uma data de trabalho diferente é pretendida.

Use as setas para navegar pelos meses. Na grade de dias, as teclas de seta se movem por dia/semana, Home/End se movem para segunda-feira/domingo, PageUp/PageDown mudam de mês e Enter ou Space selecionam. A navegação sozinha deixa Data inalterada. Alt+Down abre o calendário do campo de texto; Escape o fecha e retorna o foco ao campo. Uma seleção pop-up confirma a data imediatamente. Texto inválido permanece um rascunho até ser corrigido ou cancelado.

O calendário tem semanas com segunda-feira primeiro; legendas de mês/dia seguem a localidade da página (`it-IT` aqui). **Apenas leitura** bloqueia todos os três controles. Use Configurações (⚙) no rodapé da galeria para comparar posições de rótulos. O calendário compartilha o `lbl_position`, `lbl_` e `box_` contrato das outras entradas. Os cards permanecem dentro de 24rem e os campos de texto dentro de 14rem.

**Dados de amostra:** `03-date_calendar_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da IU; vinculações lidam com edições posteriores.

</details>
