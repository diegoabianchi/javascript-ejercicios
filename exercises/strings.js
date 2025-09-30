console.log(" ");
console.log("2. Strings");
console.log("===========================");

// Crear una variable de tipo string con al menos 10 caracteres y convertir todo el texto 
// en mayúscula (utilizar toUpperCase).
var str1 = "Hola que tal, como andas?";
var str2 = str1.toUpperCase();
console.log("a. Convertir a mayúsculas: ", str2);

// Crear una variable de tipo string con al menos 10 caracteres y generar un nuevo string con
// los primeros 5 caracteres guardando el resultado en una nueva variable (utilizar substring).
var str1 = "Hola que tal, como andas, todo bien?";
var str2 = str1.substring(0,5);
console.log("b. Cinco primeros caracteres: ", str2);

// Crear una variable de tipo string con al menos 10 caracteres y generar un nuevo string con
// los últimos 3 caracteres guardando el resultado en una nueva variable (utilizar substring).
var str1 = "Hola! Como andas, todo bien?";
var str3 = str1.substring(str1.length - 3);
console.log("c. Tres últimos caracteres: ", str3);

// Crear una variable de tipo string con al menos 10 caracteres y generar un nuevo string con 
// la primera letra en mayúscula y las demás en minúscula. Guardar el resultado en una nueva
//  variable (utilizar substring, toUpperCase, toLowerCase y el operador +).
var str1 = "Buenas! Como andas? Todo bien?";
var str2 = str1.substring(0,1).toUpperCase() + str1.substring(1,str1.length).toLowerCase();
console.log("d. Primera letra en mayúscula, el resto en minúscula: ", str2);

// Crear una variable de tipo string con al menos 10 caracteres y algún espacio en blanco. 
// Encontrar la posición del primer espacio en blanco y guardarla en una variable (utilizar indexOf).
var str1 = "Este es un string con al menos un espacio en blanco";
var posEspacio = str1.indexOf(" ");
console.log("e. Posición del primer espacio en blanco: ", posEspacio);

// Crear una variable de tipo string con al menos 2 palabras largas (10 caracteres y algún 
// espacio entre medio). Utilizar los métodos de los ejercicios anteriores para generar un
//  nuevo string que tenga la primera letra de ambas palabras en mayúscula y las demás letras
//  en minúscula (utilizar indexOf, substring, toUpperCase, toLowerCase y el operador +).
var str1 = "estaEsLaPrimeraPalabraLarga estaEsLaSegundaPalabraLarga";
var posEspacio = str1.indexOf(" ");
var palabra1 = str1.substring(0,1).toUpperCase() + str1.substring(1,posEspacio).toLowerCase();
var palabra2 = str1.substring(posEspacio+1,posEspacio+2).toUpperCase() + str1.substring(posEspacio+2,str1.length).toLowerCase();
var resultado = palabra1 + " " + palabra2;
console.log("f. Primera letra de cada palabra en mayúscula: ", resultado);