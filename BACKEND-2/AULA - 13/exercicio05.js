const readline = require("readline-sync");
console.log("=== Aprovado ou Reprovado ===");

const nome = readline.question("nome do aluno: ");
const media = readline.questionFloat("media do aluno: ");

if (media >= 70) {
    console.log(`Aluno (a) ${nome} aprovado com media ${media}`);
}else if (media >= 50 && media < 70) {
    console.log(`Aluno (a) ${nome} em recuperacao com media ${media}`);
}else {
    console.log(`Aluno (a) ${nome} reprovado com media ${media}`);
}