// Solicitar al usuario el nombre del producto, su precio y la cantidad comprada.
let producto = prompt("Ingrese el nombre del producto:");
let precio = parseInt(prompt("Ingrese el precio del producto:"));
let cantidad = parseInt(prompt("Ingrese la cantidad comprada:"));

// Calcular el total a pagar
let total = precio * cantidad;

// Mostrar el total a pagar
alert(`El total a pagar por ${cantidad} ${producto} es: ${total}`);