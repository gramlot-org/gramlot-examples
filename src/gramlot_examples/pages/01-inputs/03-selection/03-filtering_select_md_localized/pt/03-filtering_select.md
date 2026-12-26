# Pesquisar uma lista e selecionar um valor

**Experimente:** Pesquise uma legenda de entrega e selecione-a. O segundo campo segue; a leitura contém seu código em vez da legenda exibida.

Pesquise uma legenda, armazene seu código. Dois campos compartilham a mesma escolha e a mesma lista.

**Usa:** a coleção de entrada 0.3, caixa de rótulos compartilhada, ligações Source e Data. Sem endpoints ou mecanismo de validação.

<details>
<summary>Mais detalhes</summary>

Digitar `Exp`, depois pressione Enter ou clique **Express**. Repositórios de dados `express`, enquanto ambos os campos mostram **Express**. O botão de seta abre todas as escolhas; use Cima/Baixo para mover e Enter para selecionar. Escape restaura a legenda confirmada. Esvaziar e sair do campo escreve null. Uma legenda desconhecida permanece como um rascunho inválido e não sobrescreve Data.

`values="^choices"` lê `code:Caption` pares separados por vírgulas de Data. Atualizar esse valor atualiza as escolhas. `filteringSelect` é um componente; simples `select` permanece como o elemento HTML nativo.

```python
fields.filteringSelect(value="^choice", values="^choices", lbl="Delivery")
```

Habilite o modo somente leitura sem substituir a entrada; variantes de layout de rótulo estão em Configurações (⚙) no rodapé da galeria. Ambos os campos usam o mesmo `lbl_` e `box_` contrato que os controles anteriores, com cartões compactos e larguras de campo limitadas.

**Dados de exemplo:** `03-filtering_select_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da IU; as ligações lidam com edições posteriores.

</details>
