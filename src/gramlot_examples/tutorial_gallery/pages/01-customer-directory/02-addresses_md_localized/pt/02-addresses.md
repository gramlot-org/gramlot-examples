# Reutilizar um formulário de endereço

Ada quer parcelas enviadas para **Roma** e faturas enviadas para **Milão**. Preencha essas cidades. Mude a cidade de Envio para **Turim**. Observe os dois previsualizadores: um muda e o outro ainda diz Milão.

Abrir **Código**. O mesmo auxiliar de endereço constrói ambos os editores. Cada chamador fornece ao seu formlet um **datapath**, o ramo onde as ligações relativas começam. O campo de cidade portanto lê e escreve tanto a cidade de envio quanto a cidade de faturamento. O ponto em seu caminho torna aquela localização relativa ao seu próprio formlet.

**Verifique seu entendimento.** Onde você adicionaria um código postal para ambos os endereços? Adicione o campo uma vez no auxiliar. Ambos os formulários o adquirem e cada instância mantém seu próprio valor.
