const prompt = require('prompt-sync')();


let palavra = prompt('Insira uma palavra: ')


let trocado = palavra.split("").reverse().join("");

console.log(trocado)