/* Atividade Prática 22: Sistema de Carrinho de Compras
● Objetivo: Integrar arrays, objetos, laços e cálculos.
● Tarefa: Criar um programa que permita cadastrar produtos em um carrinho. Cada produto
deve ter: nome, preço e quantidade. Ao final, o programa deve exibir todos os itens
adicionados e calcular o valor total da compra.
● Aprendizado: Objetos, arrays, laços de repetição, multiplicação de valores e soma
acumulativa. */


const carrinho = [];
for (let i = 0; i < 3; i++) {
    const nome = prompt(`Digite o nome do produto ${i + 1}:`);
    const preco = parseFloat(prompt(`Digite o preço do produto ${i + 1}:`));
    const quantidade = parseInt(prompt(`Digite a quantidade do produto ${i + 1}:`), 10);

    const produto = {
        nome,
        preco,
        quantidade
    };

    carrinho.push(produto);
}

console.log("Itens no carrinho:");
let valorTotal = 0;
carrinho.forEach((produto, index) => {
    const valorProduto = produto.preco * produto.quantidade;
    valorTotal += valorProduto;

    console.log(`Produto ${index + 1}:`);
    console.log(`Nome: ${produto.nome}`);
    console.log(`Preço: R$ ${produto.preco.toFixed(2)}`);
    console.log(`Quantidade: ${produto.quantidade}`);
    console.log(`Valor total do produto: R$ ${valorProduto.toFixed(2)}`);
    console.log('---------------------------');
});

console.log(`Valor total da compra: R$ ${valorTotal.toFixed(2)}`);

