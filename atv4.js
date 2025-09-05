const prompt = require('prompt-sync')();

let valor = Number(prompt('Insira o valor: '));

let fatorial = 1; 

for (let i = valor; i >= 1; i--) {
    fatorial *= i; 
}

console.log("O valor é: " + fatorial);
