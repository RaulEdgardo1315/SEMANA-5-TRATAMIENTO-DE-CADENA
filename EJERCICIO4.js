// Ejercicio4.	Un programador quiere saber en qué parte de su mensaje aparece la palabra error.

const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Ingrese el mensaje: ', (mensaje) => {

  const mensajeMinusculas = mensaje.toLowerCase();
  const indiceError = mensajeMinusculas.indexOf('error');
  
  if (indiceError !== -1) {
    console.log(`\nLa palabra "error" aparece en la posicion: ${indiceError}`);
    console.log(`Contexto: ...${mensaje.slice(Math.max(0, indiceError - 10), indiceError + 15)}...`);
  } else {
    console.log('\nLa palabra "error" no fue encontrada en el mensaje');
  }
  
  readline.close();
});