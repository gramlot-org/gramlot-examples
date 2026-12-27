# Slots nomeados para uma lista de embalagem

Escolher **Nova linha** e **Caixa de canetas**. Uma nova linha aparece com quantidade 12. Selecione-a para tentar **Duplicar** ou **Eliminar**. Use **Filtrar linhas** para encontrar Blocos, depois limpe o filtro.

Clique duas vezes em **nome do produto** para abrir seu Formulário. Use as setas para visitar outra linha. Limpe Produto e deixe o campo. Clique na luz de status vermelha para ver qual campo precisa de atenção. Digite um produto e salve. A Grade mostra a alteração até você recarregar a lição.

## Para onde vai cada comando?

| Proprietário | Nomes na barra de ferramentas | Resultado |
| --- | --- | --- |
| Página | `heading,*,languageSelector` | `heading_text` fornece o texto para o próprio `slot_heading`. O seletor padrão oferece os idiomas configurados. |
| Grade | `addrow,duprow,delrow,\|,*,searchOn` | O menu predefinido, os comandos de seleção e o filtro atuam na lista de embalagem. Quantidade também suporta edição inline. |
| Formulário Vinculado | `navigation,*,semaphore,\|,formcommands,locker` | Navegue pela coleção, inspecione a validação, edite o registro atual ou bloqueie-o. |

O Builder expande os nomes dos slots quando constrói a página. Uma barra vertical separa grupos e um asterisco ocupa espaço livre. A Grade e o Formulário fornecem os destinos do comando.

`navigation` expande para primeiro, anterior, próximo e último. `formcommands` expande para eliminar, adicionar, reverter e salvar. O armazenamento de memória usa `identifier="nodelabel"` para que duas linhas possam ter o mesmo nome de produto e ainda abrir registros separados.
