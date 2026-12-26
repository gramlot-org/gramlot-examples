# Filtros de coluna

Abra o funil ao lado **Cidade**. Inicialmente, Milão tem 2 clientes, Turim 2, Roma 1 e Vazio 1. Todos os valores são permitidos até você alterar a seleção.

## Tente a composição

1. Pressione **Nenhum**, depois marque **Milão** e **Turim**: valores dentro de uma coluna combinam com OU.
2. Abra **Categoria**, selecione apenas **Varejista**: colunas diferentes combinam com E.
3. Reabra Cidade: as contagens agora são Milão 1, Turim 1, Roma 0, Vazio 1. Elas respeitam Categoria mas intencionalmente ignoram a seleção de Cidade. Você pode adicionar outra cidade sem limpar o filtro atual.
4. Escolha **John e Fred** para interseccionar os dois conjuntos de ID também. Procure um nome de cliente para estreitar ainda mais a mesma visualização.
5. Escolha **Todos**: apenas a restrição de conjunto desaparece; a busca e seleções de coluna permanecem.

**Redefina** limpa apenas a coluna aberta. **Nenhum** é um filtro ativo que não corresponde a nenhuma linha, não uma solicitação para limpá-lo. **Todos** seleciona explicitamente os valores listados. Os valores selecionados permanecem no menu mesmo com contagem zero ou se nenhum registro correspondente permanecer no Bag. O funil e a borda do cabeçalho marcam um filtro ativo. Escape fecha o popup e retorna o foco ao seu botão.

## Leia o código

`columnFilters=True` ativa os menus de cabeçalho de grade compartilhados; o exemplo não cria menus, conta linhas ou conecta eventos do navegador. `frameGrid` fornece o controle de busca normal. `setFilter` usa as colunas de caixa de seleção John/Fred externas introduzidas em Conjuntos de Cliente. Suas legendas abreviadas mantêm completos `title` rótulos.

O adjacente `_data.tytx` fornece seis clientes inventados e as strings de associação inicial. As seis linhas já estão no Bag residente. Uma grade com `windowInfo` rejeita `columnFilters=True`: uma janela carregada não pode fornecer valores distintos completos e contagens.

## O que uma contagem significa

Cada contagem se aplica a filtro base E busca E conjuntos E todos os outros filtros de coluna. Ela exclui apenas o filtro da coluna atual. Editar uma linha ou um conjunto recomputa contagens e linhas visíveis, incluindo alterações em registros atualmente ocultos. Filtros nunca reescrevem registros ou apagam associações.

Seleções comparam valores digitados em vez de rótulos formatados. Texto vazio e valores nulos compartilham a opção **Vazio** ; zero e falso são valores ordinários. Números, booleanos e datas mantêm seus tipos. Células agregadas, facetas remotas e mudanças em registros em massa estão fora deste exemplo.

### Procure dentro do popup

O popup usa frameGrid com a mesma searchBox e tema CSS da grade externa. Sua grade Gramlot compartilhada mostra: caixa de seleção, valor e contagem de linhas. A searchBox compartilhada (Valor e lupa) restringe apenas essa grade interna, com texto literal sem distinção de maiúsculas e minúsculas. As seleções ocultas permanecem selecionadas; limpar esta busca restaura a lista, sem alterar a busca da grade principal ou seus critérios. Todos e Nenhum atuam em todos os valores da coluna, incluindo valores ocultos pela busca do popup; Redefinir remove apenas este critério de coluna. Clique em Valor ou Linhas para classificar as opções. O popup reutiliza sua instância de grade quando reabre.

## Datas e períodos

Abrir **Associado**. Inserir **março de 2026** em **De** (**marzo 2026** com localidade italiana): o editor de data compartilhado preenche De com 1º de março e Para com 31 de março. Três clientes permanecem. Você também pode usar o calendário, uma data localizada ou um período relativo como **mês passado** (relativo a hoje). Isso precisa apenas `dtype="D"` na coluna: controles de intervalo são fornecidos pela grade.

Ambos os pontos finais são inclusivos; deixar um vazio significa um fim aberto. Datas vazias não correspondem a um intervalo. Alterar um intervalo válido seleciona todas as datas nesse intervalo; as caixas de seleção individuais então o refinam. Verificar novamente cada data retorna ao intervalo puro, portanto novas datas dentro dele também corresponderão. As contagens ainda excluem o critério Associado inteiro e respeitam todos os outros filtros.

Limpar De também limpa Para e mantém as datas marcadas como uma seleção explícita. **Redefinir** em vez disso remove tanto o intervalo quanto a seleção de data. Texto inválido ou incompleto e pontos finais invertidos deixam o último filtro aceito em vigor e mostram um erro. Para colunas de data e hora, todo o dia do ponto final é incluído, usando a mesma convenção de fuso horário que sua exibição.

O popup reutiliza `dateTextBox(value="^.from", period_to=".to")`: `period_to` é o destino de Dados relativo para o fim de um período aceito. Sem ele, um dateTextBox aceita uma única data. A própria página não possui análise de data ou manipuladores de filtro.

A legenda de busca fica fora da cápsula de entrada. Seu pequeno chevron abre o menu Labelbox compartilhado (`lbl_value`/`lbl_values`), também usado pelos cabeçalhos de grupo; o popup da grade usa a mesma searchBox e CSS.
