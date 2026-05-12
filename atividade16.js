/* Atividade Prática 16: Cadastro de Produtos
● Objetivo: Reforçar o uso de objetos, arrays e entrada de dados.
● Tarefa: Criar um programa que permita cadastrar 3 produtos, solicitando para cada um:
nome, preço e quantidade em estoque. Ao final, exibir todos os produtos cadastrados de
forma organizada no terminal.
● Aprendizado: Criação de objetos, uso de arrays, laços de repetição e exibição formatada
de informações. */

const produtos = [];
for (let i = 0; i < 3; i++) {
    const nome = prompt(`Digite o nome do produto ${i + 1}:`);
    const preco = parseFloat(prompt(`Digite o preço do produto ${i + 1}:`));
    const quantidade = parseInt(prompt(`Digite a quantidade em estoque do produto ${i + 1}:`), 10);

    const produto = {
        nome,
        preco,
        quantidade
    };

    produtos.push(produto);
}

console.log("Produtos cadastrados:");
produtos.forEach((produto, index) => {
    console.log(`Produto ${index + 1}:`);
    console.log(`Nome: ${produto.nome}`);
    console.log(`Preço: R$ ${produto.preco.toFixed(2)}`);
    console.log(`Quantidade em estoque: ${produto.quantidade}`);
    console.log('---------------------------');
});

