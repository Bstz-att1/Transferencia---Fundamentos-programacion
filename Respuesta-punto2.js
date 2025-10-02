// Solicitar el número de horas trabajadas
let horas = parseInt(prompt("Ingrese el número de horas trabajadas:"));

// Solicitar el valor por hora
let valorHora = parseInt(prompt("Ingrese el valor por hora trabajada:"));

// Calcular el salario semanal
let salario = horas * valorHora;

// Mostrar el resultado
alert("El salario semanal es: " + salario);
