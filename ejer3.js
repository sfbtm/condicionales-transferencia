// Programa que pide un numero y muestre
// "numero positivo" si es mayor que 0
// "numero negativo" si es menor que 0
// "cero" si es igual a 0

// requerir prompt para inputs
const prompt = require('prompt-sync')();

// solicitar numero
const num = prompt("Ingrese un numero: ");
// pasar numero a float
const numero = parseFloat(num);

//validacion
if (numero > 0 ){
    console.log("Numero positivo");
} else if (numero < 0){
    console.log("Numero negativo");
} else {
    console.log("Cero");
}

// Validar si es par o impar
if (numero%2 == 0){
    console.log("El numero es par")
} else {
    console.log("El numero es impar")
}