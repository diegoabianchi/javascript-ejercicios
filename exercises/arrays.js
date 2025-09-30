console.log(" ");
console.log("3. Arrays");
console.log("===========================");

// a. Dado el siguiente array: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio","Julio", 
// "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"] mostrar por consola los meses
//  5 y 11 (utilizar console.log).
var arrayOriginal = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
var array = arrayOriginal.slice();
console.log("a. Meses 5 y 11: ", array[4], " y ", array[10]);

// b. Ordenar el array de meses alfabéticamente y mostrarlo por consola (utilizar sort).
var arrayOrdenado = array.sort();
console.log("b. Array ordenado alfabéticamente: ", arrayOrdenado);

// c. Agregar un elemento al principio y al final del array (utilizar unshift y push).
array.unshift("Inicio");
array.push("Fin");
console.log("c. Array con elementos agregados al principio y al final: ", array);

// d. Quitar un elemento del principio y del final del array (utilizar shift y pop).
array.shift();
array.pop();
console.log("d. Array con elementos quitados del principio y del final: ", array);

// e. Invertir el orden del array (utilizar reverse).
var arrayInvertido = array.reverse();
console.log("e. Array invertido: ", arrayInvertido);

// f. Unir todos los elementos del array en un único string donde cada mes este separado por
// un guión - (utilizar join).
var stringMeses = array.join("-");
console.log("f. String de meses unidos por guiones: ", stringMeses);

// g. Crear una copia del array de meses que contenga desde Mayo hasta Noviembre (utilizar slice).
var copiaArray = arrayOriginal.slice(4, 11);
console.log("g. Copia del array desde Mayo hasta Noviembre: ", copiaArray);
