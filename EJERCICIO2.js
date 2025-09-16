//Ejercicio 2.	Un sistema de registro de usuarios necesita guardar todos los correos electrónicos en minúsculas para evitar duplicados causados por diferencias en mayúsculas y minúsculas. Además, se requiere verificar si el correo pertenece al dominio @gmail.com antes de aceptarlo.

const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Ingrese su correo electronico: ', (correo) => {

  const correoNormalizado = correo.toLowerCase();
  

  const esDominioValido = correoNormalizado.endsWith('@gmail.com');
  
  console.log(`\nCorreo normalizado: ${correoNormalizado}`);
  console.log(`¿Dominio @gmail.com? ${esDominioValido ? 'VALIDO' : 'INVALIDO'}`);
  
  readline.close();
});