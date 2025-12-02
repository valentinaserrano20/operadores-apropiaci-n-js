import libreria from 'prompt-sync';
const operacion = libreria();

let nota1 = parseFloat(operacion("ingrese la primera nota:"));
let nota2 = parseFloat(operacion("ingrese la segunda nota:"));
let nota3 = parseFloat(operacion("ingrese la tercera nota:"));

let promedio = (nota1+nota2+nota3)/3

console.log(`su promedio es ${promedio}`);
