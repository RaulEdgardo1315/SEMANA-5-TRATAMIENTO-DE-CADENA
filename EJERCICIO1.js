//Ejercicio 1.	En un formulario web pides al usuario su nombre completo y quieres asegurarte de que no haya espacios al inicio o final, y además quieres mostrar cuántos caracteres tiene el nombre sin contar los espacios.

const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Ingrese su nombre completo: ', (nombre) => {

  const nombreLimpio = nombre.trim();
  
  const caracteresSinEspacios = nombreLimpio.replace(/\s/g, '').length;
  
  console.log(`\nNombre formateado: "${nombreLimpio}"`);
  console.log(`Caracteres (sin espacios): ${caracteresSinEspacios}`);
  console.log(`Longitud total: ${nombreLimpio.length} caracteres`);
  
  readline.close();
});