// Solicitar el precio del producto al usuario
let precio = parseFloat(prompt("Ingrese el precio del producto:"));

// Calcular el descuento del 10% del precio del producto
let descuento = precio * 0.10;

// Calcular el precio final del producto después del descuento
let precioFinal = precio - descuento;

// Mostrar el precio final
alert("El precio final con 10% de descuento es: $" + precioFinal.toFixed(2));
