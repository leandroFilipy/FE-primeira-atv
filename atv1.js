const prompt = require('prompt-sync')();

let valor = Number(prompt('Insira o valor: '))

if(valor > 0) {

    console.log('Maior que zero')

}else if(valor < 0){

    console.log('Menor que zero')

}else if (valor == 0) {

    console.log('Este valor é zero')
}

