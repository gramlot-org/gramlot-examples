# Estado do formulário

Um formlet organiza campos. `form=True` fornece ao seu escopo Source um ciclo de vida de formulário local. O formulário mais próximo possui a linha de base e os registros; vinculações relativas mantêm o bloco reutilizável.

1. Alterar **Mario** para **Luigi** e sair do campo: **alterado**, amarelo.
2. Digite **Mario** novamente: **ok**, verde. Não há alteração líquida a ser salva.
3. Limpe Nome ou insira valor **-3**: **erro**, vermelho. Os dados atuais contêm esse
   valor digitado mesmo que falhe na validação.
4. Digite **-** como Valor ou **não é uma data** como Data. Source retém o
   texto inacabado; Data retém o último número/data digitado. Salvar permanece indisponível.
5. Digite código **tomar** e sair do campo: Salvar permanece bloqueado durante a
   verificação remota, então o campo mostra a rejeição. Um código disponível o limpa.
6. **Salvar localmente** aceita o snapshot válido atual. **Restaurar** o restaura
   sem recriar controles. Recarregar descarta esse snapshot local.

`this.formState.registers` contém linha de base, alterações, erros, pendências e rascunhos em Bags no Source do formulário. Uma alteração retém seu valor de linha de base, não apenas o último toque de tecla. `formStatus` é um auto-tópico que carrega um resumo derivado. Este exemplo projeta esse resumo em `ui`, fora `record`, então as alterações de UI não são edições de formulário.

Este é um exemplo de ciclo de vida de GUI, não persistência de banco de dados. Desfazer/refazer, armazenadores de formulários aninhados e reconhecimento de salvamento de servidor pertencem a incrementos posteriores.
