// Solicitar la distancia del recorrido en kilómetros
let distancia = parseFloat(prompt("Ingrese la distancia del recorrido (km):"));

// Solicitar la velocidad promedio en km/h
let velocidad = parseFloat(prompt("Ingrese la velocidad promedio (km/h):"));

// Calcular el tiempo estimado del viaje en horas
let tiempo = distancia / velocidad;

// Mostrar el tiempo estimado del viaje
alert("El tiempo estimado del viaje es: " + tiempo + " horas");
