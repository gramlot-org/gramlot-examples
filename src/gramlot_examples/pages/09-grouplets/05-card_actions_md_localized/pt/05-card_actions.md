# Ações do cartão

Gerencie a entrega do pedido SO-1042, doze luzes de oficina para a Oficina North. A visão geral do pedido e da fatura fornece contexto; o cartão de entrega agrupa o contato, janela de tempo e instruções de descarregamento, com um editor de endereço aninhado. O briefing de despacho segue os mesmos Dados conforme você edita.

## Experimente o fluxo de trabalho completo

1. Abra **Ações** em Arranjos de entrega. Escolha **Entrega matinal** e veja
   a janela, instruções e status mudar. **Prepare nota de contato** usa o
   contato/telefone atual e mostra uma nota no briefing; não envia nada.
2. Edite a cidade do endereço. Marque **Revisado** e feche Endereço de entrega.
3. Escolha **Limpar** em Arranjos de entrega, depois **Cancelar**. Cada campo permanece.
4. Escolha Limpar novamente e **Confirme**. O contato, telefone, janela, instruções
   e endereço aninhado ficar vazios, incluindo campos dentro de um cartão fechado.
5. Verifique se referência do pedido, endereço de cobrança, referência de rastreamento, nota de ação
   e estado de fechamento/revisão permanecerão. Até mesmo o campo de referência de pedido editável dentro
   do cartão é retido: sua vinculação aponta para fora do escopo de Dados do cartão.
6. Marque **Pedido faturado — bloquear Limpar**. Limpar é desativado em ambos os menus do cartão;
   outras ações de menu permanecem utilizáveis. Desmarque para habilitá-lo novamente.
7. Digite um endereço novamente, depois use o próprio Limpar do cartão de endereço aninhado: apenas o
   destino é limpo. **Recarregar cartões de envio** preserva os Dados atuais.

## Fonte e propriedade

Python `@source shipping_card` declara o cartão, suas entradas ordinárias `menu()`/`menuline`
e um cartão aninhado. `@source shipping_address` fornece todos os seis campos de endereço. Ambos os métodos estão incluídos em Code, com definições JavaScript correspondentes. O mecanismo remoto existente carrega esses fragmentos; o fechamento não envia RPC.

`delitem="^.canClear"` habilita a entrada Clear integrada. Uma dataFormula deriva esse booleano a partir da caixa de seleção de fatura. Omissão/nulo oculta Clear; falso o desabilita. Entradas de cabeçalho personalizadas são criadas como um único menu popup direto. Menus mais profundos no corpo mantêm seu comportamento ordinário.

Clear usa o diálogo de confirmação compartilhado e escreve nulo apenas através de ponteiros graváveis
`value` dentro da subárvore de Dados resolvida do cartão. Não substitui o Bag ou lê valores de entradas do navegador. Ponteiros externos, `=` ler bindings, ponteiros transformados e dados não-field são retidos. Um bloqueio adquirido durante a confirmação, remoção de card ou uma substituição de corpo remoto cancela a limpeza pendente. Estas são ações locais de rascunho, sem comportamento de salvamento ou exclusão de formulário/banco de dados.
