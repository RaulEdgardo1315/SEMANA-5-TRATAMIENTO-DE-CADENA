// Ejercicio 3. 3.	de un código generado automáticamente solo se requiere mostrar los últimos 4 caracteres

const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Ingrese el codigo generado: ', (codigo) => {

  if (codigo.length >= 4) {
    const ultimos4 = codigo.slice(-4);
    console.log(`\nUltimos 4 caracteres: ${ultimos4}`);
  } else {
    console.log(`\nEl codigo es demasiado corto: ${codigo}`);
  }
  
  readline.close();
});