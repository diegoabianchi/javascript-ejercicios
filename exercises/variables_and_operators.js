console.log("1. Variables y Operadores");
console.log("===========================");

// Crear dos variables numéricas y utilizar el operador suma para guardar el valor
// de la suma de ambos números en una 3er variable.
var nro1 = 6;
var nro2 = 4;
var nro3 = nro1 + nro2;
console.log("a. Suma de ambos numeros: ", nro3);

// Crear dos variables de tipo String y concatenarlas guardando el resultado en una
// 3er variable.
var nombre = "Diego ";
var apellido = "Bianchi";
var nombApe = nombre + apellido;
console.log("b. Nombre y apellido: ", nombApe);

// Crear dos variables de tipo String y sumar el largo de cada variable (cantidad de letras 
// del string) guardando el resultado de la suma en una 3er variable (utilizar length).
var string1 = "Ejercicios de javascript";
var string2 = "Clase 8";
var cantCaracteres = string1.length + string2.length;
console.log("c. Cantidad de caracteres: ", cantCaracteres);

