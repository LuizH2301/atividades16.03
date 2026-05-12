/* Atividade Prática 20: Boletim Escolar

● Objetivo: Reforçar arrays, números e lógica condicional.
● Tarefa: Criar um programa que solicite ao usuário 4 notas, armazene em um array,
calcule a média e informe se o aluno foi:
● Aprovado (média maior ou igual a 7)
● Recuperação (média entre 5 e 6.9)
● Reprovado (média menor que 5)
● Aprendizado: Arrays, operações matemáticas, condicionais e classificação de
resultados. */


const notas = [];
for (let i = 0; i < 4; i++) {
    const nota = parseFloat(prompt(`Digite a nota ${i + 1}:`));
    notas.push(nota);
}

const media = notas.reduce((acumulador, nota) => acumulador + nota, 0) / notas.length;

if (media >= 7) {
    console.log(`Média: ${media.toFixed(2)} - Aprovado`);
}
else if (media >= 5 && media < 7) {
    console.log(`Média: ${media.toFixed(2)} - Recuperação`);
}
else {
    console.log(`Média: ${media.toFixed(2)} - Reprovado`);
}

