const amigos = parseInt(prompt('¿Cuántos amigos son?'));
const totalTicket = parseFloat(prompt('Total del ticket de la comida: '));
const comida = prompt('¿Cuál fue la comida?');
const resultado = totalTicket / amigos;
const mensaje = 'Hola amigos, el total de la comida... '  + comida + ', es de: $' + totalTicket.toFixed(2) + ' y cada uno debe pagar: $' + resultado.toFixed(2);
alert(mensaje);

console.log(`El total del ticket es: ${totalTicket}`);
console.log(`La comida fue: ${comida}`);
console.log(`La cantidad de amigos es: ${amigos}`);
console.log(mensaje);