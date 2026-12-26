# Campos de texto multilinha

**Experimente isto:** Edite qualquer nota. Ambos os campos multilinha compartilham o mesmo texto; Opções permite comparar edição ativa com atualizações após sair do campo.

Dois campos multilinha compartilham uma nota. Alterne a edição ativa ou desative os controles mantendo o texto e a seleção.

**Usa:** a coleção de entrada 0.3, labelbox compartilhada, Source, Data e bindings. Sem chamadas de endpoint, armazenamento ou mecanismo de validação.

<details>
<summary>Mais detalhes</summary>

`textBoxArea` envolve uma textarea nativa; `rows` e `cols` definem seu tamanho visível. Com edição ativa desativada, saia do campo para confirmar. Com ela ativada, o segundo campo segue cada edição. Native `textarea` permanece disponível nas lições HTML anteriores.

Todos os controles usam `lbl`, `lbl_position` (TL por padrão; um ponteiro o faz seguir Data) e os prefixos de estilo compartilhados. `lbl_`/`box_` Desative os controles para comparar seu comportamento comum. Variantes de layout de rótulo estão em Configurações (⚙) no rodapé da galeria.

**Dados de amostra:** `02-text_box_area_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; bindings tratam edições posteriores.

</details>
