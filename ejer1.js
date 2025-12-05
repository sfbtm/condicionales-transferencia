// Sistema que permite acceso si:
// Nombre de usuario: admin
// Contraseña: 1234

const { use } = require('react');

//requerir prompt-sync para inputs
const prompt = require('prompt-sync')();

// solicitar username y password
const username = prompt("Ingrese el nombre de usuario: ");
const password = prompt("Ingrese la contraseña: ");

// validaciones
if (username == "admin" && password == "1234"){
    console.log("Acceso permitido");
} else {
    console.log("Acceso denegado");
}