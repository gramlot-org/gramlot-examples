# Rótulos e caixas

> **O que você aprende**
>
> Dê a qualquer elemento HTML um rótulo e estilize sua caixa externa, usando o mesmo
> mecanismo Labelbox dos componentes Gramlot.

`input` e `div` são elementos HTML ordinários. Adicionar `lbl` pede a Gramlot que apresente o elemento dentro de uma Labelbox com esse rótulo. O `div` mantém seu parágrafo como um filho: uma Labelbox pode envolver conteúdo, não apenas uma entrada.

`box_width`, `box_padding`, `box_border` e `box_border_radius` estilizam a Labelbox externa. Ambas as caixas têm a mesma largura; `box_max_width="100%"` permite que o Summary cabra em painéis menores. A borda usa a cor do tema atual. Elas são separadas de `color` ou `padding` no próprio elemento. Tente alterar a largura ou preenchimento, ou adicione `lbl_position="L"` para colocar um rótulo à esquerda.

Esta é a mesma Labelbox usada pelos componentes Gramlot, que são apresentados no próximo capítulo. `html_button` seleciona explicitamente o botão HTML nativo; `button`
seleciona o componente mais rico do Gramlot. O botão nativo neste exemplo não tem ação.
