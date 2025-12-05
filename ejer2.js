// Calcular el precio de entradas de cine
// Reglas: Si el cliente tiene menos de 12, entrada = 5000
//Si tiene entre 12 y 18, entrada = 8000
// Si es mayor de 18, entrada = 10000
// Si el cliente es estudiante, hay descuento = 0.8

// requerir prompt para el input

const prompt = require('prompt-sync')();

//solicitar edad
const edad = prompt("Ingrese su edad: ");
let edadNum = parseInt(edad);

// valor de precio
let precio = 0

// solicitar si es estudiante
console.log(`Es estudiante?
    1. Si
    2. No`)
const esEstudiante = prompt();

// validar edad 
if (edadNum < 12){
    precio = 5000;
} else if (edadNum >= 12 && edadNum <= 18){
    precio = 8000;
} else {
    precio = 10000;
}

// validando si es estudiante o no
if (esEstudiante == "1"){
    precio = precio*0.8  //descuento del 20%
} else if (esEstudiante == "2"){
    // precio sigue intacto
} else {
    console.log("No se pudo validar si es estudiante. Ingrese un numero entre 1 y 2. Figura como NO estudiante")
}

console.log(`Valor de la entrada: ${precio}`)

console.log("----------------------")
console.log("Usé if-else y no switch debido a que no es practico usar switch para comparaciones")