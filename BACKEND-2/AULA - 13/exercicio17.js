const readline = require("readline-sync");
console.log("=== Salvando dados em json ===");
const fs = require("fs");
const produtos = [
    {id: 1, nome: "mouse", preco: 89.90, quantidade: 10},
    {id: 2, nome: "teclado", preco: 150.0, quantidade: 5} 
];

const dadosJson = JSON.stringify(produtos, null, 2);
fs.writeFileSync("produtos.json", dadosJson, "utf-8");
console.log("Produtos salvos em produtos.json");