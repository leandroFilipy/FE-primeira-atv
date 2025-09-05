const prompt = require('prompt-sync')();


let valor = 0;

for ( let i = 1; i <= 30; i++) {

    valor += 1;

    if (valor % 3 == 0 && valor % 5 == 0){

        console.log("FizzBuzz")
    
    }else if (valor % 3 == 0 ){

        console.log("Buzz")

    }else if (valor % 5 == 0){

        console.log("Fizz")
    
    }else {

        console.log(valor)
    }
}