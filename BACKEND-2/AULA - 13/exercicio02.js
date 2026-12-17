const entrada = require ('readline-sync')
const numero1 = entrada.questionFloat ("Digite o primeiro numero:")
const numero2 = entrada.questionFloat ("Digite o segundo numero:")

const soma = numero1 + numero2 
const subtracao = numero1 - numero2
const multiplicacao = numero1 * numero2
const divisao = numero1 / numero2
const resto = numero1 % numero2

// if (numero2 !== 0) {
//     const divisao = numero1 / numero2;
//     const resto = numero1 % numero2;
//     console.log(`Divisao: ${divisao.toFixed(2)}`);
//     console.log(`Resto: ${resto}`);
// } else {
//     console.log("Erro: nao e possivel dividir por zero");
// }

 
console.log("==================================================");
console.log(`Soma: ${soma}`);
console.log(`Subtracao: ${subtracao}`);
console.log(`Multiplicacao: ${multiplicacao}`); 

console.log("==================================================");