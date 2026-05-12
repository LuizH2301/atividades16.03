/* Atividade Prática 18: Lista de Tarefas
● Objetivo: Praticar arrays, laços de repetição e organização de dados.
● Tarefa: Criar um programa que permita ao usuário digitar 5 tarefas do dia e
armazená-las em um array. Depois disso, exibir todas as tarefas numeradas no terminal.
● Aprendizado: Uso de arrays, método push, laços de repetição e exibição de listas. */


const tarefas = [];
for (let i = 0; i < 5; i++) {
    const tarefa = prompt(`Digite a tarefa ${i + 1}:`);
    tarefas.push(tarefa);
}

console.log("Tarefas do dia:");
tarefas.forEach((tarefa, index) => {
    console.log(`${index + 1}. ${tarefa}`);
});
