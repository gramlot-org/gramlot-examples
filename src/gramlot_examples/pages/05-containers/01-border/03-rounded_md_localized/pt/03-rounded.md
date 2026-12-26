# Bordas arredondadas e popups

**Experimente isto:** Altere o raio do canto e, em seguida, abra um popup de data ou escolha. Compare as bordas do contêiner aninhado e os controles dentro deles.

Cantos arredondados podem fazer um espaço de trabalho parecer mais suave, mas nunca devem ficar no caminho de um calendário, uma lista de escolhas ou uma mensagem de erro útil. Este exemplo permite que você experimente essas coisas juntas.

O layout externo e o layout dentro dele compartilham uma configuração de raio de canto. Você verá ambos responderem a um controle.

## Experimente

Mover **Raio do canto** lentamente de zero até 48. Com zero os cantos são quadrados. Conforme o valor aumenta, observe também os limites internos e o contorno externo. A página está alterando um layout existente, não carregando outra versão dele.

Abra o calendário de compromissos e, em seguida, abra a lista Entrega. Experimente com um raio de canto generoso e com um editor estreito. Um popup precisa permanecer utilizável mesmo quando o campo fica perto de uma borda arredondada.

Digite um nome de uma letra. A mensagem de erro flutua ao lado do campo inválido em vez de empurrar os campos seguintes para baixo. Você pode continuar lendo o formulário sem perder seu lugar.

Por fim, redimensione uma região ou feche uma gaveta e reabra-a. Suas edições ainda devem estar lá.

## Por que um controle deslizante altera os dois layouts

Ambos os contêineres leem o mesmo valor de Dados para seu atributo arredondado. Esta é uma binding: em vez de atribuir um raio uma vez, você diz ao contêiner onde lê-lo. Quando o controle deslizante altera esse valor, ambos os contêineres são atualizados.

O fundo arredondado e o popup têm trabalhos diferentes. O fundo permanece dentro da forma do painel. O calendário e o popup de escolha podem aparecer acima dele, então a borda arredondada não corta as escolhas.

## Seu próximo experimento

Experimente os temas Blueprint e Pillow em Configurações. A apresentação muda, mas o layout e os valores que você inseriu permanecem os mesmos. Depois visite **Gavetas** para explorar como um painel pode sair do seu caminho sem descartar seu trabalho.

**Dados de exemplo:** `03-rounded_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da interface; as bindings tratam edições posteriores.
