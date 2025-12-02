import libreria from 'prompt-sync';
const operacion = libreria();

let contador = 100;

contador += 25;
contador -= 10;
contador *= 2;


console.log(`El valor final del contador es: ${contador}`);
