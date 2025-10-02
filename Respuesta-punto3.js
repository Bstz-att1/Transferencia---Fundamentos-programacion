// Solicitar las edades de 4 personas distintas
let edad1 = parseInt(prompt("Ingresa la edad de la persona 1:"));
let edad2 = parseInt(prompt("Ingresa la edad de la persona 2:"));
let edad3 = parseInt(prompt("Ingresa la edad de la persona 3:"));
let edad4 = parseInt(prompt("Ingresa la edad de la persona 4:"));

// Calcular la suma de las edades de las 4 personas
let suma = edad1 + edad2 + edad3 + edad4;

// Calcular el promedio de edad
let promedio = suma / 4;

// Mostrar el promedio de edad en una alerta
alert("El promedio de edad en el grupo es: " + promedio);