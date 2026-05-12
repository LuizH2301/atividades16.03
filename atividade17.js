/* Atividade Prática 17: Sistema de Login Simples
● Objetivo: Trabalhar comparações, condicionais e manipulação de strings.
● Tarefa: Criar um script que solicite ao usuário um nome de usuário e uma senha. O
programa deve comparar os dados digitados com valores previamente definidos no código.
Se estiverem corretos, exibir "Login realizado com sucesso". Caso contrário, exibir
"Usuário ou senha incorretos".
● Aprendizado: Uso de if/else, operadores de comparação e variáveis. */


const usuarioPredefinido = "admin";
const senhaPredefinida = "12345";

const usuarioDigitado = prompt("Digite o nome de usuário:");
const senhaDigitada = prompt("Digite a senha:");

if (usuarioDigitado === usuarioPredefinido && senhaDigitada === senhaPredefinida) {
    console.log("Login realizado com sucesso");
}
else {
    console.log("Usuário ou senha incorretos");
}


