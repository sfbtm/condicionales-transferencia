// cajero automatico que presenta opciones
// 1. consultar saldo, 2. retirar dinero, 3. depositar dinero, 4. salir
// Usar switch que muestre la accion correspondiente

// requerir prompt para el input
const prompt = require('prompt-sync')();

console.log(`Bienvenido a cajero. Elija las opciones del 1 al 4:
    1. Consultar saldo
    2. Retirar dinero
    3. Depositar dinero
    4. Salir`);

//solicitar numero
const num = prompt();
// pasar numero a int
const numero = parseInt(num);

switch (numero) {
    case 1:
        console.log("Consultando saldo...")
        break
    case 2:
        console.log("Retirando dinero...")
        break
    case 3:
        console.log("Depositando dinero...")
        break
    case 4:
        console.log("Saliendo...")
        break
    default:
        console.log("Numero no valido. Reintente")
}

console.log("----------------------------")

console.log("Si el usuario elije un numero que no está entre 1 y 4, el default se activará y le dirá al usuario que el numero no es valido")