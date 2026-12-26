# Bordas aninhadas e designs de layout

**Experimente isto:** Redimensione uma região externa e, em seguida, uma região dentro do editor. Cada borderContainer possui seu layout independentemente.

Uma aplicação completa e um de seus editores raramente precisam do mesmo layout. A aplicação pode precisar de navegação e um cabeçalho; o editor pode precisar de suas próprias ferramentas e saída. Você pode dar a cada um seu próprio **borderContainer**, colocando o container do editor no centro do container da aplicação.

Pense nisso como quartos dentro de uma casa: alterar a disposição de um quarto não requer reconstruir a casa.

## Experimente

Encontre os campos de cliente e nota e digite algo que você reconhecerá. Agora altere **Design Externo** de Headline para Sidebar. Veja os cantos: Headline oferece ao cabeçalho a largura total, enquanto Sidebar permite que a região lateral corra ao longo da altura. Seu texto permanece no editor.

Em seguida, arraste o separador acima da área de saída interna. Apenas esse layout interno muda. O cabeçalho externo e a navegação ainda pertencem ao container externo.

Fechar **Lateral** usando sua pequena alça, depois abra-a novamente. Este drawer específico tem uma largura fixa: você pode abri-lo e fechá-lo, mas não é um divisor redimensionável. Um drawer e um divisor são duas escolhas independentes.

## Como as peças se encaixam

Cada container organiza seus filhos diretos. Um filho pode ser um contentPane comum contendo campos, ou outro borderContainer contendo mais regiões. O container interno apenas precisa saber sobre seus próprios filhos.

O seletor de design escreve um valor de Data compartilhado. O container externo lê esse valor através de um **binding**, uma conexão que atualiza um atributo quando sua Data muda. Alterar o design reorganiza a tela existente; não cria um novo formulário de cliente.

## Quando isso é útil

Use aninhamento quando uma seção precisa de suas próprias regras de layout. Evite adicionar outro container apenas para adicionar espaçamento: preenchimento é suficiente para isso. A próxima lição combina layouts aninhados com bordas arredondadas e popups.

**Dados de amostra:** `02-nested_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões da interface inicializam o estado da IU; bindings lidam com edições posteriores.
