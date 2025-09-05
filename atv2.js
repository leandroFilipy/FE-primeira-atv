const prompt = require('prompt-sync')();


let valor1 = Number(prompt('Insira o primeiro valor: '))
let valor2 = Number(prompt('Insira o segundo valor: '))
let valor3 = Number(prompt('Insira o terceiro valor: '))

const media = (valor1 + valor2 + valor3) /3;

if (media > 7) {

    console.log('Você esta aprovado')
}
else if (media > 4 && media < 7) {

    console.log('Você esta reprovado')
}
else if (media <= 4) {

    console.log('Você esta em exame')
}
