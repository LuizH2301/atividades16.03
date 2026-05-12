/* Atividade Prática 21: Agenda de Contatos
● Objetivo: Praticar objetos dentro de arrays.
● Tarefa: Criar um programa que permita cadastrar 3 contatos, contendo: nome, telefone e
cidade. Após o cadastro, exibir todos os contatos formatados no terminal.
● Aprendizado: Arrays de objetos, entrada de dados, laços de repetição e organização de
informações. */


const contatos = [];
for (let i = 0; i < 3; i++) {
    const nome = prompt(`Digite o nome do contato ${i + 1}:`);
    const telefone = prompt(`Digite o telefone do contato ${i + 1}:`);
    const cidade = prompt(`Digite a cidade do contato ${i + 1}:`);

    const contato = {
        nome,
        telefone,
        cidade
    };

    contatos.push(contato);
}

console.log("Contatos cadastrados:");
contatos.forEach((contato, index) => {
    console.log(`Contato ${index + 1}:`);
    console.log(`Nome: ${contato.nome}`);
    console.log(`Telefone: ${contato.telefone}`);
    console.log(`Cidade: ${contato.cidade}`);
    console.log('---------------------------');
});


