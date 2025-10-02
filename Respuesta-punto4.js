// Solicitar la cantidad de kilómetros recorridos
let km = parseFloat(prompt("Ingrese la cantidad de kilómetros recorridos:"));

// Solicitar el consumo por kilómetro (litros/km)
let consumo = parseFloat(prompt("Ingrese el consumo por kilómetro (litros/km):"));

// Calcular los litros totales consumidos por el vehículo
let totalLitros = km * consumo;

// Mostrar el consumo total de litros al recorrer la distancia ingresada
alert("Los litros totales consumidos son: " + totalLitros);
