const readline = require("readline-sync");
console.log("=== Media Escolar ===");

const nota1 = readline.questionFloat("Nota 1: ");
const nota2 = readline.questionFloat("Nota 2: ");
const nota3 = readline.questionFloat("Nota 3: ");
const nota4 = readline.questionFloat("Nota 4: ");

const media = (nota1 + nota2 + nota3 + nota4) / 4;
console.log(`media: ${media.toFixed(2)}`);