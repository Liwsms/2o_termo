const readline = require("readline-sync");
console.log("=== TechLojas  ===");

const valorCompra = readline.questionFloat("Valor da compra: ");
let desconto = 0;

if (valorCompra <= 100) {
    desconto = 0; 
} else if (valorCompra <= 300) {
    desconto = 0.05; 
} else if (valorCompra <= 500) {
    desconto = 0.10; 
} else {
    desconto = 0.15; 
}

const valorDesconto = valorCompra * desconto;
const valorFinal = valorCompra - valorDesconto;

console.log(`Valor da compra: ${valorCompra.toFixed(2)}`);
console.log(`Desconto: ${valorDesconto.toFixed(2)}`);
console.log(`Valor final: ${valorFinal.toFixed(2)}`);