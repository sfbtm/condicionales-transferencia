// Un esutidante aprueba una materia si
// La nota final es mayor o igual a 60
// Su assitencia es mayor o igual a 80%
// Si no cumple ambas condiciones, debe mostrar reprobado

const nota = 60;
const asistencia = 0.8;

if (nota >= 60 && asistencia >= 0.8){
    console.log("Estudiante aprobado")
} else {
    console.log("Estudiante reprobado")
}

console.log("-----------------------")
console.log("El operador que permite evaluar las dos notas a las vez, es &&")