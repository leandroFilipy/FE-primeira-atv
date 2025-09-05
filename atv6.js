const prompt = require("prompt-sync")();


let celsius = Number(prompt('Insira o valor para conversão: '))


let fare = (celsius * 1.8) + 32;

console.log("O valor em farenheit é: " + fare);