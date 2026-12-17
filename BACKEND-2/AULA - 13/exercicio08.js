const readline = require("readline-sync");
console.log("=== Sistema de autenticacao  ===");

const usuario = readline.question("usuario: ");
const senha = readline.question("senha: ", { hideEchoBack: true });

if (usuario === "Admin" && senha === "1234") {
    console.log("Acesso permitido");
} else {
    console.log("Acesso negado");
}