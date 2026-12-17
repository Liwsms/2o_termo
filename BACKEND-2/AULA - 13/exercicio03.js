const readline = require("readline-sync");

console.log("=== Compras na cantina ===");

const nome = readline.question("Nome do produto: ");
const preco = readline.questionFloat("Preco do produto: ");
const quantidade = readline.questionInt("Quantidade do produto: ");
const total = preco * quantidade;
console.log(`Total da compra: ${total.toFixed(2)}`);