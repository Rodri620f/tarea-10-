//ejemplo 1
/*let nombre= "rodrigo";
let edad = 18;
let estatura = 1.73;
let activo = true;
console.log(nombre);
console.log(edad);*/

//ejercicio 1
/*
let nombrePersona = "rodrigo";
let edad = 18;
let carrera = "sistema informatico";
let promedio = 75;
*/
//ejemplo 2;

//let nombre = prompt("ingrese su nombre");
//console.log("bienvenido" + nombre);

//ejercicio 2
/*let nombre = prompt("ingrese su nombre");
console.log("bienvenido"+ nombre);
let cuidad = prompt ("igrese su cuidad actual");
console.log(cuidad);
let edad1 = prompt("ingrese su edad: ");
console.log(edad);*/

//ejemplo 3 
//let edad2 = number(prompt ("ingrese edad: "));
//if (edad >= 18){
//console.log("mayor de ead ")
//}

//ejecicio 3
/*
let edad2 = Number(prompt ("ingrese su edad: "));
let edad3 = Number(prompt ("ingrese edad: "));
if (edad2 == edad3){
    console.log("son iguales");
}
else if (edad2 > edad3){
    console.log("el primero es mayor");
}
else {
    console.log("el segundo es mayor");
}
*/
//ejemplo 4
/*
let nota = Number(prompt("ingrese su nota"));
if (nota >= 61){
    console.log("aprobado");
}
else {
    console.log("Reprobado");
}

//ejercicio 4
let edadPersona = Number(prompt("ingrese edad"));
if(edadPersona >= 18){
    console.log("es mayor de edad");
}
else {
    console.log("es menor de edad");
}
*/
 //ejemplo 5 
 /*
 let nota = Number(prompt("ingresa nota"));
 if(nota >= 90){
    console.log("excelente");
 }
 else if(nota >= 70){
    console.log("bueno");
 }
 else if(nota >= 61){
    console.log("Regular");
 }
 else {
    console.log("Reprobado");
 }

//ejercicio 5

let opcion = Number(prompt("ingrese opción"));
switch(opcion){
    case 1: 
    console.log("Registar");
    break;
    case 2: 
    console.log("MOdificar");
    break;
    default:
    console.log("opcion invalida");
}
*/
let Meses = Number(prompt("ingrese un numero de mes a mostar"));
switch(Meses){
    case 1:
        console.log("enero");
        break;
    case 2:
        console.log("febrero");
        break;
    case 3:
        console.log("marzo");
        break;
    case 4:
        console.log("abril");
        break;
    case 5:
        console.log("mayo");;
        break;
    default:
        console.log("fuera de rango")
}