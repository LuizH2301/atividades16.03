/* Atividade Prática 19: Caixa Eletrônico Simples
● Objetivo: Trabalhar números, operações matemáticas e condicionais.
● Tarefa: Criar um programa com um saldo inicial de R$ 1000. O usuário deve informar um
valor para saque. O programa deve verificar se há saldo suficiente. Se houver, realizar o
saque e exibir o saldo restante. Caso contrário, exibir "Saldo insuficiente".
● Aprendizado: Operações matemáticas, condicionais e controle de fluxo. */


let saldo = 1000;
const valorSaque = parseFloat(prompt("Digite o valor para saque:"));
if (valorSaque <= saldo) {
    saldo -= valorSaque;
    console.log(`Saque realizado com sucesso. Saldo restante: R$ ${saldo.toFixed(2)}`);
}
else {
    console.log("Saldo insuficiente");
}

