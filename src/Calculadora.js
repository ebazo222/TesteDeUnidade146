let somar_dois_numeros = function somar_dois_numeros(numeroA, numeroB){

    return numeroA + numeroB
} // Snake Case

let subtrair_dois_numeros = (numeroA, numeroB)=>numeroA - numeroB

let multiplicar_dois_numeros = (numeroA, numeroB)=> numeroA * numeroB

function dividir_dois_numeros(numeroA, numeroB){
if (numeroB == 0) {
    throw new Error("Divisão por zero não permitida");
    
}
return numeroA / numeroB

}

module.exports = {
somar_dois_numeros : somar_dois_numeros,
subtrair_dois_numeros : subtrair_dois_numeros,
multiplicar_dois_numeros : multiplicar_dois_numeros,
dividir_dois_numeros: dividir_dois_numeros
}