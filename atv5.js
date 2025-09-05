const prompt = require('prompt-sync')();

let ano = Number(prompt('Insira o ano: '))


if (ano % 4 == 0){

    if(ano % 100 > 0){

        console.log("É um ano bissexto")

        }else if (ano % 100 == 0){

        
            if(ano % 400 == 0){

                console.log("É bissexto")
            }else {
                console.log("Não é bissexto")
            }
        }

    
    }else {
    console.log("Não é um ano bissexto")
    }
