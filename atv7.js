const prompt = require("prompt-sync")();


let palavra = prompt('Insira a palavra ')


palavra = palavra.toLowerCase().replace(/\s/g, "")

let invertida = palavra.split("").reverse().join("")


if ( palavra === invertida ){

    console.log("É um palindromo")
}else {

    console.log("Não é um palindromo")
}