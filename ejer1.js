// Sistema que permite acceso si:
// Nombre de usuario: admin
// Contraseña: 1234

//requerir prompt-sync para inputs
const prompt = require('prompt-sync')();

// solicitar username y password
const USERNAME = prompt("Ingrese el nombre de usuario: ");
const PASSWORD = prompt("Ingrese la contraseña: ");

// validaciones
if (USERNAME == "admin" && PASSWORD == "1234"){
    console.log("Acceso permitido");
} else {
    console.log("Acceso denegado");
}