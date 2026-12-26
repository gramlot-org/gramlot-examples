# Procure no diretório de clientes

O diretório agora contém vários clientes. Selecione **Ada**, e então selecione **Lin**. A grade mostra a cidade de entrega. Leia a cidade de cobrança no formulário de detalhes e verifique se mudou de **Milão** para **Oslo**.

O Data Bag inicial contém uma linha por cliente. A grade lê essa coleção e publica os valores da linha selecionada em uma ramificação Data separada. O formulário de detalhes lê dessa ramificação. Ele pode exibir um campo como a cidade de cobrança mesmo quando esse campo não tem coluna na grade.

**Verifique sua compreensão.** Onde você adicionaria um quarto cliente? Adicione uma linha à coleção inicial com os mesmos três campos. As colunas e o formulário podem permanecer como estão. Este detalhe é uma leitura da linha selecionada; editar e salvar um registro de banco de dados envolve uma decisão de aplicação separada.

Para opções nativas de grade, continue em **Base → Grid**. Para clientes armazenados no servidor, continue em **Advanced → DB Record → Customer record**.
