// Solicitar el número de minutos al usuario
let minutos = parseInt(prompt("Ingrese el número de minutos:"));

// Calcular las horas y minutos restantes
let horas = Math.floor(minutos / 60);
let minutosRestantes = minutos % 60;

// Mostrar el resultado en el formato "X horas y Y minutos"
alert(`${horas} horas y ${minutosRestantes} minutos`);
