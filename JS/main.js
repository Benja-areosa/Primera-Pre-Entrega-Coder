const amigos = parseInt(prompt('¿Cuántos amigos son?'));
const totalTicket = parseFloat(prompt('Total del ticket de la comida: '));
const comida = prompt('¿Cuál fue la comida?');
const resultado = totalTicket / amigos;

console.log(`El total del ticket es: ${totalTicket}`);
console.log(`La comida fue: ${comida}`);
console.log(`La cantidad de amigos es: ${amigos}`)
console.log('El total de la cuenta es: ' + resultado.toFixed(2));